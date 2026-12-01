"use client";

import { useState, useEffect } from "react";
import { Menu, X, Phone } from "lucide-react";
import { BookingButton } from "@/components/booking/BookingButton";
import { TURBAZA_UID } from "@/content/booking";
import { CONTACT } from "@/content/site";
import { LegalDocumentLink } from "./legal/LegalDocumentLink";

const links = [
  { href: "#about", label: "О турбазе" },
  { href: "#gallery", label: "Фото" },
  { href: "#fishing", label: "Рыбалка" },
  { href: "#prices", label: "Цены" },
  { href: "#contacts", label: "Контакты" },
];
const booking = { uid: TURBAZA_UID };

export function TurbazaShell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [open]);
  return (
    <>
      <header id="turbaza-top" className="sticky top-0 z-50 bg-white border-b border-border">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 h-[68px] flex items-center justify-between gap-4">
          <a href="#turbaza-top" onClick={() => setOpen(false)} className="shrink-0">
            <span className="font-display text-2xl font-bold leading-none block">Spring Village</span>
            <span className="text-[11px] font-semibold tracking-[0.12em] sm:tracking-[0.18em] uppercase text-muted-foreground block mt-1">Турбаза Михалёвское</span>
          </a>
          <nav aria-label="Навигация турбазы" className="hidden lg:flex items-center gap-5 text-sm font-medium">
            {links.map(link => <a key={link.href} href={link.href} className="hover:text-primary">{link.label}</a>)}
          </nav>
          <BookingButton opts={booking} className="hidden lg:inline-flex items-center h-11 px-6 rounded-full bg-pine text-white text-sm font-semibold">Забронировать</BookingButton>
          <button type="button" aria-label={open ? "Закрыть меню" : "Открыть меню"} aria-expanded={open} aria-controls="turbaza-menu" onClick={() => setOpen(!open)} className="lg:hidden p-3 rounded-lg hover:bg-muted">
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
        {open && <nav id="turbaza-menu" aria-label="Навигация турбазы" className="absolute top-full inset-x-0 lg:hidden bg-white border-b border-border shadow-sm px-5 py-2 max-h-[calc(100dvh-68px)] overflow-y-auto overscroll-contain">
          {links.map(link => <a key={link.href} href={link.href} onClick={() => setOpen(false)} className="block py-3 border-b border-border last:border-0 text-sm font-medium">{link.label}</a>)}
        </nav>}
      </header>
      <main id="content" className="flex-1">{children}</main>
      <footer id="contacts" className="scroll-mt-24 bg-pine text-white px-5 sm:px-8 lg:px-12 pt-8 pb-[calc(5rem+env(safe-area-inset-bottom,0px))] lg:py-10">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-start sm:justify-between gap-5">
          <div>
            <p className="font-display text-2xl font-bold">Турбаза Михалёвское</p>
            <p className="text-white/70 text-sm mt-2">пос. Михалёво, Выборгский район</p>
            <a href={`tel:${CONTACT.phoneDial}`} className="block mt-3 text-sm">{CONTACT.phone}</a>
            <a href={`mailto:${CONTACT.email}`} className="block mt-2 text-sm text-white/75">{CONTACT.email}</a>
          </div>
          <div className="flex flex-col gap-2 text-sm text-white/70">
            <LegalDocumentLink href="/privacy">Политика конфиденциальности</LegalDocumentLink>
            <LegalDocumentLink href="/cookies">Файлы cookie</LegalDocumentLink>
            <p className="text-xs text-white/50 mt-2">© {new Date().getFullYear()} Spring Village</p>
          </div>
        </div>
      </footer>
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-pine text-white flex border-t border-white/10" style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}>
        <a href={`tel:${CONTACT.phoneDial}`} className="flex-1 min-w-0 flex items-center justify-center gap-2 min-h-14 text-sm font-medium"><Phone className="w-4 h-4" />Позвонить</a>
        <BookingButton opts={booking} className="flex-1 min-w-0 flex items-center justify-center min-h-14 bg-wood text-white text-sm font-semibold">Забронировать</BookingButton>
      </div>
    </>
  );
}
