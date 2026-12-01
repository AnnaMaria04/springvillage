"use client";
import Link from "next/link";
import { createContext, useContext } from "react";
export const LegalDialogContext = createContext<((href: string) => void) | null>(null);
export function LegalDocumentLink({href, className, children}: {href:string;className?:string;children:React.ReactNode}) {
  const open = useContext(LegalDialogContext);
  return open ? <button type="button" className={className + " inline text-left underline cursor-pointer"} onClick={() => open(href)}>{children}</button> : <Link href={href} className={className}>{children}</Link>;
}
