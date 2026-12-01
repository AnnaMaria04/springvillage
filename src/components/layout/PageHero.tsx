import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

type Props = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  image?: string;
};

export function PageHero({ eyebrow, title, subtitle, image }: Props) {
  return (
    <header className="relative bg-pine overflow-hidden">
      {image && (
        <Image
          src={image}
          fill
          alt=""
          aria-hidden="true"
          style={{ objectFit: "cover" }}
          priority
          sizes="100vw"
        />
      )}
      {image && <div className="absolute inset-0 bg-black/50" />}
      {image && <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.45)_0%,transparent_60%)]" />}
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-24 pb-9 sm:pt-28 sm:pb-16 lg:pt-36 lg:pb-20">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-white/50 hover:text-white text-sm mb-5 sm:mb-10 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> На главную
        </Link>
        {eyebrow && (
          <p className="text-white/55 text-xs font-semibold uppercase tracking-[0.25em] mb-3 sm:mb-5">
            {eyebrow}
          </p>
        )}
        <h1
          className="font-display font-bold text-white leading-[1.02] tracking-tight"
          style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)" }}
        >
          {title}
        </h1>
        {subtitle && (
          <p className="text-white/65 text-base sm:text-lg leading-relaxed mt-3 sm:mt-6 max-w-xl">{subtitle}</p>
        )}
      </div>
    </header>
  );
}
