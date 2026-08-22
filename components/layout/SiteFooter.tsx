import Image from "next/image";
import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-[#11100e] text-[#f4efe6]">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Image
            src="/logo-toobeauty.png"
            alt="Toobeauty"
            width={200}
            height={48}
            className="h-10 w-auto brightness-0 invert"
          />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/65">
            {site.legalName}. Tecnologie per l&apos;estetica avanzata: vendita,
            noleggio e Rent to Buy per centri estetici, medici e fisioterapici.
          </p>
        </div>

        <div>
          <p className="text-[11px] tracking-[0.22em] text-gold uppercase">
            {site.hq.label}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-white/75">
            {site.hq.address}
            <br />
            {site.hq.city}
          </p>
        </div>

        <div>
          <p className="text-[11px] tracking-[0.22em] text-gold uppercase">
            Contatti
          </p>
          <p className="mt-3 text-sm leading-relaxed text-white/75">
            <a href={`mailto:${site.email}`} className="hover:text-white">
              {site.email}
            </a>
            <br />
            <a href={`tel:${site.phoneTel}`} className="hover:text-white">
              {site.phoneDisplay}
            </a>
            <br />
            <a href={`tel:${site.phoneAltTel}`} className="hover:text-white">
              {site.phoneAltDisplay}
            </a>
          </p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-5 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>
            © {new Date().getFullYear()} {site.legalName}
          </p>
          <p>
            {site.legal.label}: {site.legal.address}, {site.legal.city}
          </p>
        </div>
      </div>
    </footer>
  );
}
