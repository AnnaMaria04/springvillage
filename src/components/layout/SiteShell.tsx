"use client";

import { usePathname } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/global/WhatsAppButton";
import { MobileBookBar } from "@/components/layout/MobileBookBar";
import { PageTransition } from "@/components/layout/PageTransition";
import { TurbazaShell } from "@/components/turbaza/TurbazaShell";

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname === "/turbaza" || pathname?.startsWith("/turbaza/")) {
    return <TurbazaShell>{children}</TurbazaShell>;
  }
  return (
    <>
      <Header />
      <main id="content" className="flex-1 pb-[58px] md:pb-0">
        <PageTransition>{children}</PageTransition>
      </main>
      <Footer />
      <WhatsAppButton />
      <MobileBookBar />
    </>
  );
}
