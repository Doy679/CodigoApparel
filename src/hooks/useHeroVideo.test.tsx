import { act, fireEvent, render, screen } from "@testing-library/react";
import { useRef } from "react";
import { useHeroVideo } from "./useHeroVideo";

function Harness() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const { status, isMuted, play, toggleMuted } = useHeroVideo(videoRef);
  return (
    <div>
      <video ref={videoRef} data-testid="video" />
      <output data-testid="status">{status}</output>
      <output data-testid="muted">{String(isMuted)}</output>
      <button onClick={play}>play</button>
      <button onClick={toggleMuted}>sound</button>
    </div>
  );
}

type ObserverCallback = (entries: { isIntersecting: boolean }[]) => void;

let playMock: jest.SpyInstance;
let pauseMock: jest.SpyInstance;
let observerCallback: ObserverCallback | null;
let visibility: DocumentVisibilityState;

const setEnv = ({ reducedMotion = false, saveData = false } = {}) => {
  window.matchMedia = jest.fn().mockImplementation((query: string) => ({
    matches: reducedMotion && query.includes("prefers-reduced-motion"),
    media: query,
    addEventListener: jest.fn(),
    removeEventListener: jest.fn()
  }));
  Object.defineProperty(navigator, "connection", {
    configurable: true,
    value: { saveData, effectiveType: "4g" }
  });
};

const setVisibility = (next: DocumentVisibilityState) => {
  visibility = next;
  act(() => {
    document.dispatchEvent(new Event("visibilitychange"));
  });
};

const setInView = (isIntersecting: boolean) => {
  act(() => {
    observerCallback?.([{ isIntersecting }]);
  });
};

const rejection = (name: string) => Object.assign(new Error(name), { name });

// Lets the play() promise settle and React apply the resulting state.
const settle = () => act(async () => {});

beforeEach(() => {
  visibility = "visible";
  observerCallback = null;
  Object.defineProperty(document, "visibilityState", {
    configurable: true,
    get: () => visibility
  });
  (window as unknown as { IntersectionObserver: unknown }).IntersectionObserver = jest
    .fn()
    .mockImplementation((callback: ObserverCallback) => {
      observerCallback = callback;
      return { observe: jest.fn(), disconnect: jest.fn(), unobserve: jest.fn() };
    });
  playMock = jest.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue(undefined);
  pauseMock = jest.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => {});
  setEnv();
});

afterEach(() => {
  jest.restoreAllMocks();
});

describe("useHeroVideo", () => {
  it("mutes the video, calls play() on mount and reports playing once it starts", async () => {
    render(<Harness />);
    const video = screen.getByTestId("video") as HTMLVideoElement;

    expect(video.muted).toBe(true);
    expect(video.defaultMuted).toBe(true);
    expect(playMock).toHaveBeenCalledTimes(1);

    await settle();
    expect(screen.getByTestId("status")).toHaveTextContent("playing");
  });

  it("keeps the poster and offers a play button when autoplay is refused", async () => {
    playMock.mockRejectedValue(rejection("NotAllowedError"));
    render(<Harness />);

    await settle();
    expect(screen.getByTestId("status")).toHaveTextContent("blocked");
  });

  it("does not treat an interrupted play() as blocked", async () => {
    playMock.mockRejectedValue(rejection("AbortError"));
    render(<Harness />);

    await settle();
    expect(screen.getByTestId("status")).toHaveTextContent("poster");
  });

  it("shows only the poster, with no play button, when no source can be played", async () => {
    playMock.mockRejectedValue(rejection("NotSupportedError"));
    render(<Harness />);

    await settle();
    expect(screen.getByTestId("status")).toHaveTextContent("poster");
  });

  it("never plays when the visitor prefers reduced motion", async () => {
    setEnv({ reducedMotion: true });
    render(<Harness />);

    await settle();
    expect(playMock).not.toHaveBeenCalled();
    expect(pauseMock).toHaveBeenCalled();
    expect(screen.getByTestId("status")).toHaveTextContent("poster");
  });

  it("waits for a tap when data saver is on, then plays", async () => {
    setEnv({ saveData: true });
    render(<Harness />);

    await settle();
    expect(playMock).not.toHaveBeenCalled();
    expect(screen.getByTestId("status")).toHaveTextContent("blocked");

    fireEvent.click(screen.getByText("play"));
    await settle();
    expect(playMock).toHaveBeenCalledTimes(1);
    expect(screen.getByTestId("status")).toHaveTextContent("playing");
  });

  it("pauses when the tab is hidden and plays again when it returns", async () => {
    render(<Harness />);
    await settle();
    expect(playMock).toHaveBeenCalledTimes(1);

    setVisibility("hidden");
    expect(pauseMock).toHaveBeenCalledTimes(1);

    setVisibility("visible");
    await settle();
    expect(playMock).toHaveBeenCalledTimes(2);
  });

  it("goes back to the poster and play button when the browser refuses to resume", async () => {
    render(<Harness />);
    await settle();
    expect(screen.getByTestId("status")).toHaveTextContent("playing");

    setVisibility("hidden");
    playMock.mockRejectedValue(rejection("NotAllowedError"));
    setVisibility("visible");
    await settle();
    expect(screen.getByTestId("status")).toHaveTextContent("blocked");
  });

  it("pauses when scrolled out of view and plays again when back in view", async () => {
    render(<Harness />);
    await settle();

    setInView(false);
    expect(pauseMock).toHaveBeenCalledTimes(1);

    setInView(true);
    await settle();
    expect(playMock).toHaveBeenCalledTimes(2);
  });

  it("does not resume a video the visitor never started when data saver is on", async () => {
    setEnv({ saveData: true });
    render(<Harness />);
    await settle();

    setVisibility("hidden");
    setVisibility("visible");
    setInView(false);
    setInView(true);
    await settle();
    expect(playMock).not.toHaveBeenCalled();
  });

  it("reports playing when the browser already started the video before hydration", async () => {
    jest.spyOn(HTMLMediaElement.prototype, "paused", "get").mockReturnValue(false);
    jest.spyOn(HTMLMediaElement.prototype, "currentTime", "get").mockReturnValue(1.5);
    playMock.mockReturnValue(new Promise(() => {}));
    render(<Harness />);

    await settle();
    expect(screen.getByTestId("status")).toHaveTextContent("playing");
  });

  it("reports playing when the playing event fires", async () => {
    playMock.mockReturnValue(new Promise(() => {}));
    render(<Harness />);
    await settle();
    expect(screen.getByTestId("status")).toHaveTextContent("poster");

    fireEvent.playing(screen.getByTestId("video"));
    expect(screen.getByTestId("status")).toHaveTextContent("playing");
  });

  it("falls back to the poster when the video errors", async () => {
    render(<Harness />);
    await settle();
    expect(screen.getByTestId("status")).toHaveTextContent("playing");

    fireEvent.error(screen.getByTestId("video"));
    expect(screen.getByTestId("status")).toHaveTextContent("poster");
  });

  it("still plays in a browser without IntersectionObserver or navigator.connection", async () => {
    (window as unknown as { IntersectionObserver: unknown }).IntersectionObserver = undefined;
    Object.defineProperty(navigator, "connection", { configurable: true, value: undefined });
    render(<Harness />);

    await settle();
    expect(playMock).toHaveBeenCalledTimes(1);
    expect(screen.getByTestId("status")).toHaveTextContent("playing");
  });

  it("toggles sound", async () => {
    render(<Harness />);
    await settle();
    const video = screen.getByTestId("video") as HTMLVideoElement;
    expect(screen.getByTestId("muted")).toHaveTextContent("true");

    fireEvent.click(screen.getByText("sound"));
    expect(video.muted).toBe(false);
    expect(screen.getByTestId("muted")).toHaveTextContent("false");

    fireEvent.click(screen.getByText("sound"));
    expect(video.muted).toBe(true);
  });
});
