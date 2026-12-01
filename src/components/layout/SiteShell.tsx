"use client";

import { usePathname } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/global/WhatsAppButton";
import { MobileBookBar } from "@/components/layout/MobileBookBar";
import { PageTransition } from "@/components/layout/PageTransition";
import { TurbazaShell } from "@/components/turbaza/TurbazaShell";
import { LegalDialogProvider, type LegalDocuments } from "@/components/turbaza/legal/LegalDialog";
import { CookieBanner } from "@/components/global/CookieBanner";

export function SiteShell({ children, documents }: { children: React.ReactNode; documents: LegalDocuments }) {
  const pathname = usePathname();
  if (pathname === "/turbaza" || pathname?.startsWith("/turbaza/")) {
    return <LegalDialogProvider documents={documents}><TurbazaShell>{children}</TurbazaShell><CookieBanner /></LegalDialogProvider>;
  }
  return (
    <>
      <Header />
      <main id="content" className="flex-1 min-w-0">
        <PageTransition>{children}</PageTransition>
      </main>
      <Footer />
      <WhatsAppButton />
      <MobileBookBar />
      <CookieBanner />
    </>
  );
}
