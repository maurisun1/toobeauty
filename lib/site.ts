export const site = {
  name: "Toobeauty",
  legalName: "Toobeauty by B2Beauty srl",
  tagline: "Beauty Technology & Innovation",
  email: "info@toobeauty.it",
  phoneDisplay: "351 601 2071",
  phoneTel: "+393516012071",
  phoneAltDisplay: "351 9962778",
  phoneAltTel: "+393519962778",
  whatsappUrl:
    "https://wa.me/393516012071?text=" +
    encodeURIComponent(
      "Ciao, sono interessato/a alle vostre tecnologie per l'estetica avanzata. Potete darmi maggiori informazioni su noleggio e vendita?",
    ),
  hq: {
    label: "Sede operativa",
    address: "Via Monsignor Zeno Piccinelli, 4/n",
    city: "Palazzolo sull'Oglio (BS)",
  },
  legal: {
    label: "Sede legale",
    address: "Via Leonardo Da Vinci, 26",
    city: "Rivolta d'Adda",
  },
} as const;
