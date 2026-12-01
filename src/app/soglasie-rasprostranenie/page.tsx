import type { Metadata } from "next";
import DocumentContent from "@/components/turbaza/legal/soglasie-rasprostranenie";
import { LegalLayout } from "@/components/legal/LegalLayout";

export const metadata: Metadata = {
  title: "Согласие на распространение персональных данных",
  description:
    "Условия публикации фотографий и отзывов гостей на сайте и в соцсетях Spring Village: что публикуется, на каких условиях и как отозвать согласие.",
  alternates: { canonical: "/soglasie-rasprostranenie" },
};


export default function SoglasieRasprostraneniePage() {
  return (
    <LegalLayout
      title="Согласие на распространение персональных данных"
      subtitle="Публикация фотографий и отзывов гостей — ст. 10.1 Федерального закона № 152-ФЗ"
      href="/soglasie-rasprostranenie"
    >
      <DocumentContent />
    </LegalLayout>
  );
}
