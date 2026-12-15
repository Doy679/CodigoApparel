import { Button } from "@/components/ui/Button";
import { Page } from "@/components/ui/Page";
import SectionHeading from "@/components/ui/SectionHeading";

/** The 404 message. The header and footer come from the page that renders it. */
export default function NotFoundContent() {
  return (
    <Page>
      <div className="flex flex-col items-start gap-8">
        <SectionHeading as="h1" eyebrow="Error 404" title="Page not found" />
        <p className="max-w-md text-sm text-neutral-600 md:text-base">
          This page does not exist or has moved. Pick things up from the store or the homepage.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button href="/store">Go to the store</Button>
          <Button href="/" variant="secondary">
            Back to home
          </Button>
        </div>
      </div>
    </Page>
  );
}
