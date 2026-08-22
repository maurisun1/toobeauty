import Image from "next/image";
import { site } from "@/lib/site";

const links = [
  { href: "#azienda", label: "Azienda" },
  { href: "#tecnologie", label: "Tecnologie" },
  { href: "#formule", label: "Formule" },
  { href: "#contatti", label: "Contatti" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-[#faf8f4]/90 backdrop-blur-md">
      <div className="mx-auto flex h-[4.5rem] max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
        <a href="#top" className="shrink-0" aria-label="Toobeauty home">
          <Image
            src="/logo-toobeauty.png"
            alt="Toobeauty — Beauty Technology & Innovation"
            width={240}
            height={58}
            className="h-11 w-auto sm:h-12"
            priority
          />
        </a>

        <nav className="hidden items-center gap-8 text-[13px] font-medium tracking-[0.14em] text-ink/80 uppercase md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-gold-deep"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href={site.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center rounded-full bg-ink px-4 py-2 text-[12px] font-medium tracking-[0.12em] text-white uppercase transition-colors hover:bg-gold-deep sm:px-5"
        >
          Contattaci
        </a>
      </div>
    </header>
  );
}
