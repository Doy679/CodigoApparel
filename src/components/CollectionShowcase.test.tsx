import { act, render, screen, within } from "@testing-library/react";
import type { ReactNode } from "react";
import { CULTURE_SHOWCASES } from "../data/site-content";
import CollectionShowcase from "./CollectionShowcase";

// Stand-in for the animation library: a plain div that shows what it was asked to animate.
jest.mock("framer-motion", () => ({
  AnimatePresence: ({ children }: { children?: ReactNode }) => <>{children}</>,
  motion: {
    div: ({
      children,
      className,
      animate,
      viewport,
      "aria-hidden": ariaHidden
    }: {
      children?: ReactNode;
      className?: string;
      animate?: { opacity?: number };
      viewport?: { once?: boolean };
      "aria-hidden"?: boolean | "true" | "false";
    }) => (
      <div
        className={className}
        aria-hidden={ariaHidden}
        data-opacity={animate?.opacity}
        data-reveal-once={viewport ? String(Boolean(viewport.once)) : undefined}
      >
        {children}
      </div>
    )
  }
}));

const twoImageIndex = CULTURE_SHOWCASES.findIndex((item) => item.images.length > 1);
const twoImageItem = CULTURE_SHOWCASES[twoImageIndex];

const cardFor = (title: string) =>
  screen
    .getByRole("heading", { level: 3, name: title })
    .closest("[data-reveal-once]") as HTMLElement;

const layers = (card: HTMLElement) =>
  [...card.querySelectorAll<HTMLElement>("[data-opacity]")].filter((el) => el.querySelector("img"));

beforeEach(() => {
  jest.useFakeTimers();
  window.matchMedia = jest.fn().mockReturnValue({ matches: false }) as unknown as typeof matchMedia;
});

afterEach(() => {
  jest.useRealTimers();
});

describe("CollectionShowcase", () => {
  it("has a card with two pictures to test against", () => {
    expect(twoImageIndex).toBeGreaterThanOrEqual(0);
  });

  it("reveals each card once, so scrolling away and back does not hide it again", () => {
    render(<CollectionShowcase />);
    for (const item of CULTURE_SHOWCASES) {
      expect(cardFor(item.title)).toHaveAttribute("data-reveal-once", "true");
    }
  });

  it("keeps every picture of a card on the page, with exactly one showing", () => {
    render(<CollectionShowcase />);
    const card = cardFor(twoImageItem.title);
    const all = layers(card);
    expect(all).toHaveLength(twoImageItem.images.length);
    expect(all.filter((layer) => layer.dataset.opacity === "1")).toHaveLength(1);
    // Only the picture that is showing is announced.
    expect(within(card).getAllByRole("img")).toHaveLength(1);
    expect(within(card).getByRole("img")).toHaveAttribute("alt", twoImageItem.title);
  });

  it("swaps to the other picture after four seconds without emptying the card", () => {
    render(<CollectionShowcase />);
    const card = cardFor(twoImageItem.title);
    const showing = () => layers(card).findIndex((layer) => layer.dataset.opacity === "1");
    const first = showing();

    act(() => {
      jest.advanceTimersByTime(4000);
    });

    expect(layers(card)).toHaveLength(twoImageItem.images.length);
    expect(showing()).not.toBe(first);
    expect(showing()).toBeGreaterThanOrEqual(0);

    act(() => {
      jest.advanceTimersByTime(4000);
    });
    expect(showing()).toBe(first);
  });

  it("does not swap pictures for visitors who asked for reduced motion", () => {
    window.matchMedia = jest
      .fn()
      .mockReturnValue({ matches: true }) as unknown as typeof matchMedia;
    render(<CollectionShowcase />);
    const card = cardFor(twoImageItem.title);
    const showing = () => layers(card).findIndex((layer) => layer.dataset.opacity === "1");
    const first = showing();
    act(() => {
      jest.advanceTimersByTime(12000);
    });
    expect(showing()).toBe(first);
  });
});
