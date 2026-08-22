import Image from "next/image";
import { site } from "@/lib/site";

const technologies = [
  {
    title: "Laser Diodo 3 Waves",
    text: "Epilazione progressivamente definitiva su tutti i fototipi, con tre lunghezze d'onda e raffreddamento avanzato.",
    image: "/products/laser3waves.png",
  },
  {
    title: "Laser Diodo 2 Waves",
    text: "808 e 1064 nm per trattamenti potenti, sicuri e adatti ai professionisti dell'estetica e della medicina estetica.",
    image: "/products/Super-Laser-Diodo.jpg",
  },
  {
    title: "Hydraface 6 in 1",
    text: "Pulizia, idratazione e ringiovanimento del viso: vacuum, ultrasuoni e rituale benessere in un'unica tecnologia.",
    image: "/products/IMG_3009-2.jpg",
  },
  {
    title: "V-Shape e body contouring",
    text: "Cellulite, adiposità e rassodamento: trattamenti viso e corpo con più azioni in sinergia.",
    image: "/products/IMG_3597.jpg",
  },
  {
    title: "Radiofrequenza",
    text: "Riscaldamento endogeno capacitivo o resistivo per stimolare circolazione, tono e qualità della pelle.",
    image: "/products/laser-diodo-toobeauty2.jpg",
  },
  {
    title: "Pressoterapia e Lipolaser",
    text: "Drenaggio, dimagrimento localizzato e trattamenti combinati per risultati concreti in cabina.",
    image: "/products/laser-diodo-toobeauty1-1000x500.jpg",
  },
];

const formulas = [
  {
    title: "Vendita",
    text: "Macchinari professionali con formazione, garanzia 2 anni e spedizione inclusa su tutto il territorio nazionale.",
  },
  {
    title: "Noleggio",
    text: "Noleggio vero, gestito da noi: nessun vincolo e nessuna garanzia richiesta. Canoni mensili, capitale libero.",
  },
  {
    title: "Rent to Buy",
    text: "Paghi il canone di noleggio e alla fine del periodo puoi riscattare la tecnologia a condizioni vantaggiose.",
  },
  {
    title: "Prova a costo zero",
    text: "Un mese per provare la tecnologia che preferisci. Scrivici: studiamo insieme la soluzione per il tuo centro.",
  },
];

const reasons = [
  {
    title: "Dal 1992",
    text: "Oltre trent'anni nel mercato delle apparecchiature estetiche e medicali.",
  },
  {
    title: "Qualità certificata",
    text: "Ogni dispositivo passa protocolli rigorosi prima di arrivare in cabina.",
  },
  {
    title: "Formazione inclusa",
    text: "Addestriamo te e il tuo staff. Non vendi solo un macchinario: hai il nostro supporto.",
  },
  {
    title: "Chiavi in mano",
    text: "Consulenza, prodotti idonei e supporto per promuovere i trattamenti ai tuoi clienti.",
  },
];

export function Landing() {
  return (
    <main id="top">
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_right,_rgba(232,148,26,0.16),_transparent_50%),linear-gradient(180deg,#faf8f4_0%,#f3eee6_100%)]"
        />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:py-24">
          <div>
            <p className="text-[11px] font-medium tracking-[0.32em] text-gold-deep uppercase">
              {site.tagline}
            </p>
            <h1 className="font-display mt-5 text-[2.6rem] leading-[1.05] font-medium text-ink sm:text-6xl">
              Tecnologie estetiche
              <br />
              per far crescere
              <br />
              il tuo centro.
            </h1>
            <p className="mt-6 max-w-lg text-base leading-relaxed font-light text-muted sm:text-lg">
              {site.legalName} progetta, produce e distribuisce macchinari
              professionali per estetica avanzata. Vendita, noleggio e Rent to
              Buy, con formazione e assistenza.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={site.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex rounded-full bg-[#25D366] px-6 py-3 text-sm font-medium text-white transition-transform hover:scale-[1.03]"
              >
                Scrivici su WhatsApp
              </a>
              <a
                href="#tecnologie"
                className="inline-flex rounded-full border border-ink/15 px-6 py-3 text-sm font-medium text-ink transition-colors hover:border-gold hover:text-gold-deep"
              >
                Scopri le tecnologie
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-6 rounded-[2rem] bg-gold/10 blur-2xl" />
            <div className="relative overflow-hidden rounded-[1.6rem] border border-line bg-white p-6 shadow-[0_30px_80px_rgba(26,23,20,0.08)] sm:p-10">
              <Image
                src="/products/laser3waves.png"
                alt="Laser a diodo Toobeauty"
                width={720}
                height={720}
                className="mx-auto h-auto w-full max-w-md object-contain"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      <section id="azienda" className="border-t border-line bg-white">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-[11px] font-medium tracking-[0.32em] text-gold-deep uppercase">
              Chi siamo
            </p>
            <h2 className="font-display mt-4 text-4xl leading-tight text-ink sm:text-5xl">
              Se hai un centro estetico, sei nel posto giusto.
            </h2>
            <p className="mt-6 text-[15px] leading-relaxed text-muted">
              Siamo un partner di apparecchi estetici professionali: tutto ciò
              che serve per crescere e offrire trattamenti efficaci. Ogni
              dispositivo supera i nostri protocolli di qualità. I tecnici
              conoscono le macchine e risolvono dubbi e assistenza.
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-muted">
              Non ti limiti ad acquistare un macchinario: ricevi formazione,
              i prodotti più idonei e la consulenza per far conoscere i
              trattamenti ai tuoi clienti.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {reasons.map((item) => (
              <article
                key={item.title}
                className="rounded-2xl border border-line bg-[#faf8f4] p-6"
              >
                <h3 className="font-display text-2xl text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {item.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="tecnologie" className="border-t border-line">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-[11px] font-medium tracking-[0.32em] text-gold-deep uppercase">
              Catalogo
            </p>
            <h2 className="font-display mt-4 text-4xl text-ink sm:text-5xl">
              Tecnologie per viso, corpo ed epilazione.
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-muted">
              Laser a diodo, radiofrequenza, Hydraface, V-Shape, pressoterapia e
              lipolaser: le attrezzature più richieste nell&apos;estetica
              professionale, con assistenza specializzata.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {technologies.map((item) => (
              <article
                key={item.title}
                className="group overflow-hidden rounded-2xl border border-line bg-white"
              >
                <div className="relative aspect-[4/3] bg-[#f3eee6]">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-contain p-6 transition-transform duration-500 group-hover:scale-[1.04]"
                    sizes="(min-width: 1280px) 360px, (min-width: 768px) 45vw, 90vw"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-display text-2xl text-ink">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {item.text}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="formule" className="border-t border-line bg-ink text-[#f7f1e8]">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <p className="text-[11px] font-medium tracking-[0.32em] text-gold uppercase">
            Formule
          </p>
          <h2 className="font-display mt-4 max-w-xl text-4xl sm:text-5xl">
            Compra, noleggia o prova. Senza immobilizzare il capitale.
          </h2>
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {formulas.map((item) => (
              <article
                key={item.title}
                className="rounded-2xl border border-white/10 bg-white/5 p-7"
              >
                <h3 className="font-display text-3xl text-gold">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/70">
                  {item.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="contatti" className="border-t border-line bg-white">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[1fr_0.85fr] lg:items-center">
          <div>
            <p className="text-[11px] font-medium tracking-[0.32em] text-gold-deep uppercase">
              Contatti
            </p>
            <h2 className="font-display mt-4 text-4xl text-ink sm:text-5xl">
              Parliamo del tuo centro.
            </h2>
            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-muted">
              Per informazioni su vendita, noleggio e prova tecnologie, scrivi a{" "}
              <a
                href={`mailto:${site.email}`}
                className="font-medium text-ink underline decoration-line underline-offset-4 hover:text-gold-deep"
              >
                {site.email}
              </a>{" "}
              oppure apri WhatsApp.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={site.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex rounded-full bg-[#25D366] px-6 py-3 text-sm font-medium text-white"
              >
                WhatsApp {site.phoneDisplay}
              </a>
              <a
                href={`mailto:${site.email}`}
                className="inline-flex rounded-full border border-ink/15 px-6 py-3 text-sm font-medium text-ink"
              >
                Invia una email
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-line bg-[#faf8f4] p-8">
            <p className="text-[11px] tracking-[0.22em] text-gold-deep uppercase">
              {site.legalName}
            </p>
            <dl className="mt-6 space-y-5 text-sm leading-relaxed">
              <div>
                <dt className="text-muted">{site.hq.label}</dt>
                <dd className="mt-1 text-ink">
                  {site.hq.address}
                  <br />
                  {site.hq.city}
                </dd>
              </div>
              <div>
                <dt className="text-muted">{site.legal.label}</dt>
                <dd className="mt-1 text-ink">
                  {site.legal.address}
                  <br />
                  {site.legal.city}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>
    </main>
  );
}
