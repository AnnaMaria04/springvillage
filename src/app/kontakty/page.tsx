import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { Contacts } from "@/components/home/Contacts";
import { LOCATION } from "@/content/location";
import { LazyMap } from "@/components/ui/LazyMap";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Контакты — Spring Village, Михалёво",
  description: "Телефон, WhatsApp, Telegram Spring Village. Адрес: пос. Михалёво, Выборгский район, Ленинградская область. Как связаться для бронирования.",
  alternates: { canonical: "/kontakty" },
  openGraph: {
    title: "Контакты — Spring Village, коттедж WILD",
    description: "Телефон, WhatsApp, Telegram. Пос. Михалёво, Выборгский район — 127 км от Петербурга.",
    images: [{ url: "/images/exterior/exterior-night-deck.jpeg", width: 1200, height: 630, alt: "Коттедж WILD — Spring Village" }],
  },
};

export default function KontaktyPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: "Главная", url: "/" }, { name: "Контакты", url: "/kontakty" }])) }} />
      <PageHero
        eyebrow="Связь"
        title="Контакты"
        subtitle="Ответим быстро — обычно в течение часа."
      />
      <Contacts />
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 pb-10 sm:pb-20 lg:pb-28">
        <LazyMap
          src={LOCATION.yandexMapUrl}
          title="Spring Village на карте"
          className="rounded-3xl overflow-hidden border border-border h-[280px] sm:h-[360px] lg:h-[440px]"
        />
      </div>
    </>
  );
}
