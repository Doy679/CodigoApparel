import type { Metadata } from "next";
import NotFoundContent from "@/components/NotFoundContent";
import ShopChrome from "@/components/ShopChrome";

export const metadata: Metadata = {
  title: "Page not found | Codigo Street & Culture"
};

// The root 404 renders outside the (shop) group, so it brings the header and footer itself.
export default function NotFound() {
  return (
    <ShopChrome>
      <NotFoundContent />
    </ShopChrome>
  );
}
