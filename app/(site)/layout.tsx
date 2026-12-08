import type { ReactNode } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import TranslateNav from "@/components/TranslateNav";

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <TranslateNav />
      <Header />
      <main id="main">{children}</main>
      <Footer />
    </>
  );
}
