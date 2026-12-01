import type { Metadata } from "next";
import { Car, Train, MapPin, Clock, Wind, Phone } from "lucide-react";
import { CONTACT } from "@/lib/data";
import { LOCATION } from "@/content/location";
import { LazyMap } from "@/components/ui/LazyMap";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Как добраться до Spring Village — из Петербурга 127 км",
  description: "Маршрут на машине и электричке из Санкт-Петербурга до коттеджа Spring Village в пос. Михалёво, Выборгский район. Площадка для вертолёта, координаты и карта.",
  alternates: { canonical: "/doroga" },
};

export default function DorogaPage() {
  return (
    <div className="min-h-screen bg-background">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: "Главная", url: "/" }, { name: "Как добраться", url: "/doroga" }])) }} />
      <div className="bg-pine pt-24 sm:pt-28 pb-9 sm:pb-14 px-5 sm:px-6 sm:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-white/50 mb-3">Навигация</p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-white mb-2">
            Как добраться
          </h1>
          <p className="text-white/60 text-lg">{CONTACT.addressFull}</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12 py-9 sm:py-16 space-y-8 sm:space-y-12">
        {/* Interactive map (deferred until scrolled near) */}
        <LazyMap
          src={LOCATION.yandexMapUrl}
          title="Spring Village на Михалёвском озере"
          className="relative rounded-3xl overflow-hidden border border-border shadow-sm h-[280px] sm:h-[400px]"
        />

        {/* Coords + address */}
        <div className="bg-muted rounded-2xl p-6 border border-border">
          <div className="flex items-start gap-3">
            <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
            <div>
              <div className="font-semibold text-foreground mb-1">{CONTACT.addressFull}</div>
              <div className="text-sm text-muted-foreground font-mono">
                {CONTACT.coords.lat}, {CONTACT.coords.lng}
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                Скопируйте координаты в Яндекс.Навигатор или Google Maps для точного маршрута.
              </p>
            </div>
          </div>
        </div>

        {/* By car — Route 1 (primary) */}
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <Car className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h2 className="font-display text-2xl font-bold text-foreground">На автомобиле</h2>
              <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
                <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> ~2 часа</span>
                <span>· 127 км от СПб</span>
              </div>
            </div>
          </div>

          {/* Route 1 */}
          <div className="mb-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary mb-4 mt-6">
              Основной маршрут — трасса «Сортавала»
            </p>
            <div className="space-y-4">
              {[
                { step: "01", text: "По трассе A-121 «Сортавала» в сторону Приозерска." },
                { step: "02", text: "Поворот за посёлком Сапёрный — следовать на Михалёво. Дорога отличная на всём протяжении." },
                { step: "03", text: "Координаты для навигатора: 60.983791, 29.422227. Парковка у коттеджа." },
              ].map((s) => (
                <div key={s.step} className="flex gap-4">
                  <div className="font-display text-2xl font-bold text-primary/20 w-10 shrink-0 leading-none pt-1">{s.step}</div>
                  <p className="text-foreground leading-relaxed">{s.text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Route 2 */}
          <div className="border-t border-border pt-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground mb-4">
              Запасной маршрут — через «Скандинавию»
            </p>
            <div className="space-y-4">
              {[
                { step: "01", text: "По трассе A-181 «Скандинавия» → съезд на Каменногорск." },
                { step: "02", text: "Далее на Михалёво. Маршрут немного длиннее, местами грунтовка — на обычной легковой проедете." },
              ].map((s) => (
                <div key={s.step} className="flex gap-4">
                  <div className="font-display text-2xl font-bold text-muted-foreground/20 w-10 shrink-0 leading-none pt-1">{s.step}</div>
                  <p className="text-foreground leading-relaxed">{s.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* By train */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-lake/10 flex items-center justify-center">
              <Train className="w-5 h-5 text-lake" />
            </div>
            <div>
              <h2 className="font-display text-2xl font-bold text-foreground">На электричке</h2>
              <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
                <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> ~2.5–3 часа</span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            {[
              { step: "01", text: "Электричка с Финляндского вокзала до Выборга — около 2 часов." },
              { step: "02", text: "Из Выборга — такси ~30 мин. Трансфер организуем по запросу." },
            ].map((s) => (
              <div key={s.step} className="flex gap-4">
                <div className="font-display text-2xl font-bold text-lake/30 w-10 shrink-0 leading-none pt-1">{s.step}</div>
                <p className="text-foreground leading-relaxed">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
        {/* By helicopter */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-wood/10 flex items-center justify-center">
              <Wind className="w-5 h-5 text-wood" />
            </div>
            <div>
              <h2 className="font-display text-2xl font-bold text-foreground">На вертолёте</h2>
              <p className="text-sm text-muted-foreground">Поможем с посадкой на территории</p>
            </div>
          </div>

          <div className="space-y-4">
            {[
              { step: "01", text: "На территории есть площадка для вертолёта — поможем с организацией посадки." },
              { step: "02", text: "Позвоните заранее: согласуем площадку, время прилёта и встречу гостей." },
              { step: "03", text: "Сами перелёты мы не выполняем — если нужны контакты операторов, подскажем." },
            ].map((s) => (
              <div key={s.step} className="flex gap-4">
                <div className="font-display text-2xl font-bold text-wood/30 w-10 shrink-0 leading-none pt-1">{s.step}</div>
                <p className="text-foreground leading-relaxed">{s.text}</p>
              </div>
            ))}
          </div>

          <a
            href={`tel:${CONTACT.phoneDial}`}
            className="mt-6 inline-flex items-center gap-2.5 h-12 px-6 rounded-full bg-wood text-white text-sm font-semibold hover:bg-wood/90 transition-colors"
          >
            <Phone className="w-4 h-4 shrink-0" />
            Обсудить посадку · {CONTACT.phone}
          </a>
        </div>
      </div>
    </div>
  );
}
