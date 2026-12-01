import type { Metadata } from "next";
import DocumentContent from "@/components/turbaza/legal/cookies";
import { LegalLayout } from "@/components/legal/LegalLayout";

export const metadata: Metadata = {
  title: "Файлы cookie и аналитика",
  description:
    "Какие файлы cookie использует сайт Spring Village, какие сервисы аналитики подключены и как отказаться от их использования.",
  alternates: { canonical: "/cookies" },
};


export default function CookiesPage() {
  return (
    <LegalLayout
      title="Файлы cookie и аналитика"
      subtitle="Что сайт сохраняет в вашем браузере и как от этого отказаться"
      href="/cookies"
    >
      <DocumentContent />
    </LegalLayout>
  );
}
