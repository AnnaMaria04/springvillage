import type { Metadata } from "next";
import DocumentContent from "@/components/turbaza/legal/soglasie";
import { LegalLayout } from "@/components/legal/LegalLayout";

export const metadata: Metadata = {
  title: "Согласие на обработку персональных данных",
  description:
    "Текст согласия на обработку персональных данных, которое пользователь даёт при отправке формы на сайте Spring Village, и порядок его отзыва.",
  alternates: { canonical: "/soglasie" },
};


export default function SoglasiePage() {
  return (
    <LegalLayout
      title="Согласие на обработку персональных данных"
      subtitle="Текст согласия, которое вы даёте, отмечая галочку в форме на сайте"
      href="/soglasie"
    >
      <DocumentContent />
    </LegalLayout>
  );
}
