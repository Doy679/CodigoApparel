import type { ReactNode } from "react";
import ChatSupport from "@/components/ChatSupport";
import ClientLayout from "@/components/ClientLayout";
import Footer from "@/components/Footer";
import Header from "@/components/Header";

/** The header, footer and chat bubble that wrap every customer-facing page, the 404 included. */
export default function ShopChrome({ children }: { children: ReactNode }) {
  return (
    <ClientLayout>
      <Header />
      {children}
      <Footer />
      <ChatSupport />
    </ClientLayout>
  );
}
