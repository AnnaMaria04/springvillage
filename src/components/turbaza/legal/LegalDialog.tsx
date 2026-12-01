"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { LegalDialogContext } from "./LegalDocumentLink";
import { X } from "lucide-react";
export type LegalDocuments = Record<string, { title: string; content: React.ReactNode }>;
export function LegalDialogProvider({children, documents}: {children: React.ReactNode; documents: LegalDocuments}) {
  const [current,setCurrent] = useState<string|null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement|null>(null);
  const content = useRef<HTMLDivElement>(null);
  const open = useCallback((href:string) => {
    if (!documents[href]) return;
    if (!dialog.current?.open) opener.current = document.activeElement as HTMLElement;
    setCurrent(href);
  },[documents]);
  const close = useCallback(() => {
    dialog.current?.close();
    setCurrent(null);
    opener.current?.focus();
  },[]);
  useEffect(() => {
    if (!current) return;
    const el=dialog.current;
    if (!el?.open) el?.showModal();
    content.current?.scrollTo(0,0);
    const prior=document.body.style.overflow;
    document.body.style.overflow="hidden";
    return () => {document.body.style.overflow=prior;};
  },[current]);
  return <LegalDialogContext.Provider value={open}>
    {children}
    <dialog ref={dialog} aria-labelledby="turbaza-legal-title" onCancel={(e)=>{e.preventDefault();close();}} onClick={(e)=>{if(e.target===dialog.current)close();}} className="fixed inset-0 m-auto p-0 w-[calc(100%-24px)] max-w-3xl max-h-[90dvh] rounded-2xl bg-cream text-foreground shadow-2xl backdrop:bg-black/65">
      {current && documents[current] && <div className="flex flex-col max-h-[90dvh]">
        <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-3 border-b border-border shrink-0">
          <h2 id="turbaza-legal-title" className="font-display text-xl sm:text-2xl font-bold">{documents[current].title}</h2>
          <button type="button" onClick={close} aria-label="Закрыть документ" className="shrink-0 w-11 h-11 rounded-full flex items-center justify-center hover:bg-muted"><X className="w-5 h-5"/></button>
        </div>
        <div ref={content} className="overflow-y-auto overscroll-contain px-4 sm:px-6 py-5 space-y-7">{documents[current].content}</div>
        <div className="border-t border-border p-3 shrink-0"><button type="button" onClick={close} className="w-full min-h-11 rounded-full bg-pine text-white text-sm font-semibold">Вернуться к турбазе</button></div>
      </div>}
    </dialog>
  </LegalDialogContext.Provider>;
}
