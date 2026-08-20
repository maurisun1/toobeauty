const EMAIL = "info@toobeauty.it";
const WHATSAPP_URL = "https://wa.me/393516012071";

function WhatsAppIcon() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className="h-5 w-5 fill-current"
    >
      <path d="M12.04 2C6.5 2 2.01 6.49 2 12.02c0 1.77.46 3.5 1.34 5.02L2 22l5.09-1.33A10.02 10.02 0 0 0 12.04 22C17.56 22 22 17.51 22 12.02 22 6.5 17.55 2 12.04 2Zm0 18.2a8.18 8.18 0 0 1-4.17-1.14l-.3-.18-3.02.79.81-2.94-.2-.3A8.17 8.17 0 0 1 3.84 12c0-4.52 3.68-8.2 8.2-8.2 4.52 0 8.2 3.68 8.2 8.2 0 4.51-3.7 8.2-8.2 8.2Zm4.5-6.14c-.25-.12-1.46-.72-1.69-.8-.22-.09-.39-.12-.55.12-.16.25-.63.8-.77.97-.14.16-.29.18-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.14-.25-.02-.39.11-.51.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.16.04-.31-.02-.43-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47c-.16 0-.43.06-.66.31-.22.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.12.16 1.75 2.67 4.24 3.74.59.26 1.06.41 1.42.52.6.19 1.14.16 1.57.1.48-.07 1.46-.6 1.67-1.17.21-.58.21-1.07.14-1.17-.06-.11-.22-.18-.47-.3Z" />
    </svg>
  );
}

export function MaintenancePage() {
  return (
    <main className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden px-6 py-16">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(196,154,136,0.18),_transparent_55%),radial-gradient(ellipse_at_bottom,_rgba(44,36,32,0.06),_transparent_50%)]"
      />

      <div className="relative flex w-full max-w-xl flex-col items-center text-center">
        <p className="mb-8 text-[11px] font-medium tracking-[0.38em] text-[#A67C6D] uppercase">
          Sito in manutenzione
        </p>

        <div className="mb-10 flex items-center gap-4">
          <span className="h-px w-10 bg-[#D4C0B4]" />
          <h1 className="font-display text-[2.75rem] leading-none font-medium tracking-[0.04em] text-[#2A241F] sm:text-6xl">
            Toobeauty
          </h1>
          <span className="h-px w-10 bg-[#D4C0B4]" />
        </div>

        <h2 className="font-display max-w-md text-2xl leading-snug font-normal text-[#3D342E] sm:text-[1.75rem]">
          Stiamo preparando qualcosa di bello.
        </h2>

        <p className="mt-5 max-w-sm text-sm leading-relaxed font-light tracking-wide text-[#6B5E54] sm:text-[0.95rem]">
          Il sito è temporaneamente offline. Torneremo a breve con una nuova
          esperienza.
        </p>

        <p className="mt-8 text-sm font-light tracking-wide text-[#6B5E54]">
          Per informazioni scrivere a{" "}
          <a
            href={`mailto:${EMAIL}`}
            className="font-normal text-[#2A241F] underline decoration-[#D4C0B4] underline-offset-4 transition-colors hover:text-[#A67C6D]"
          >
            {EMAIL}
          </a>
        </p>

        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Scrivi su WhatsApp al 351 601 2071"
          className="mt-6 inline-flex items-center justify-center gap-2.5 rounded-full bg-[#25D366] px-6 py-3 text-sm font-medium tracking-wide text-white shadow-[0_8px_24px_rgba(37,211,102,0.28)] transition-transform hover:scale-[1.03] hover:bg-[#20bd5a] active:scale-[0.98]"
        >
          <WhatsAppIcon />
          Scrivici su WhatsApp
        </a>
      </div>
    </main>
  );
}
