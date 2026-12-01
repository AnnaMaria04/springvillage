import type { Metadata } from "next";
import DocumentContent from "@/components/turbaza/legal/privacy";
import { LegalLayout } from "@/components/legal/LegalLayout";

export const metadata: Metadata = {
  title: "Политика обработки персональных данных",
  description:
    "Политика обработки персональных данных Spring Village: какие данные собираются, цели и сроки обработки, права субъекта, порядок отзыва согласия.",
  alternates: { canonical: "/privacy" },
};


export default function PrivacyPage() {
  return (
    <LegalLayout
      title="Политика обработки персональных данных"
      subtitle="В соответствии с Федеральным законом от 27.07.2006 № 152-ФЗ «О персональных данных»"
      href="/privacy"
    >
      <DocumentContent />
    </LegalLayout>
  );
}
