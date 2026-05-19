import React, { useState, useEffect, useMemo, useRef } from "react";
import {
  Search, BookOpen, MessageSquare, Volume2, Star, X, Globe,
  ChevronRight, Sparkles, MapPin, MoreVertical, Settings as SettingsIcon,
  Info, ArrowLeft, Play
} from "lucide-react";

const M3 = {
  primary: "#8E4A2E",
  onPrimary: "#FFFFFF",
  primaryContainer: "#FFDBCB",
  onPrimaryContainer: "#33110A",
  secondary: "#76574A",
  secondaryContainer: "#FFDBCB",
  onSecondaryContainer: "#2C160C",
  tertiary: "#6B5D2F",
  tertiaryContainer: "#F5E1A7",
  onTertiaryContainer: "#221B00",
  surface: "#FFF8F6",
  surfaceContainerLow: "#FBEEE8",
  surfaceContainer: "#F5E7E0",
  surfaceContainerHigh: "#EFE1DB",
  onSurface: "#231915",
  onSurfaceVariant: "#53433D",
  outline: "#85746C",
  outlineVariant: "#D8C2B9",
};

// ===================================================================
// DATA
// ===================================================================

const VERB_TENSES = {
  intro: "Spanish verbs change their endings based on who is doing the action and when. Unlike English, the ending alone usually tells you the subject, so pronouns (yo, tú, etc.) are often dropped. Regular verbs follow predictable patterns based on their infinitive ending: -ar, -er, or -ir. The tables below show one example of each.",
  tenses: [
    {
      name: "Present tense",
      when: "For things happening now, habits, and general facts. Like English 'I eat' or 'I am eating'.",
      tables: [
        { verb: "hablar (to speak) · -ar", rows: [
          ["yo", "hablo"], ["tú", "hablas"], ["él/ella/usted", "habla"],
          ["nosotros", "hablamos"], ["vosotros", "habláis"], ["ellos/ustedes", "hablan"]
        ]},
        { verb: "comer (to eat) · -er", rows: [
          ["yo", "como"], ["tú", "comes"], ["él/ella/usted", "come"],
          ["nosotros", "comemos"], ["vosotros", "coméis"], ["ellos/ustedes", "comen"]
        ]},
        { verb: "vivir (to live) · -ir", rows: [
          ["yo", "vivo"], ["tú", "vives"], ["él/ella/usted", "vive"],
          ["nosotros", "vivimos"], ["vosotros", "vivís"], ["ellos/ustedes", "viven"]
        ]},
      ],
      example: "Hablo un poco de español — I speak a little Spanish."
    },
    {
      name: "Preterite (simple past)",
      when: "For completed actions in the past with a clear endpoint. 'I ate', 'I went', 'I bought it yesterday'.",
      tables: [
        { verb: "hablar · -ar", rows: [
          ["yo", "hablé"], ["tú", "hablaste"], ["él/ella/usted", "habló"],
          ["nosotros", "hablamos"], ["vosotros", "hablasteis"], ["ellos/ustedes", "hablaron"]
        ]},
        { verb: "comer · -er", rows: [
          ["yo", "comí"], ["tú", "comiste"], ["él/ella/usted", "comió"],
          ["nosotros", "comimos"], ["vosotros", "comisteis"], ["ellos/ustedes", "comieron"]
        ]},
      ],
      example: "Ayer comí paella — Yesterday I ate paella."
    },
    {
      name: "Imperfect (past description)",
      when: "For ongoing or repeated past actions, descriptions, and background. 'I used to live', 'it was raining', 'when I was young'.",
      tables: [
        { verb: "hablar · -ar", rows: [
          ["yo", "hablaba"], ["tú", "hablabas"], ["él/ella/usted", "hablaba"],
          ["nosotros", "hablábamos"], ["vosotros", "hablabais"], ["ellos/ustedes", "hablaban"]
        ]},
        { verb: "comer · -er (same for -ir)", rows: [
          ["yo", "comía"], ["tú", "comías"], ["él/ella/usted", "comía"],
          ["nosotros", "comíamos"], ["vosotros", "comíais"], ["ellos/ustedes", "comían"]
        ]},
      ],
      example: "Cuando era niño, vivía en Madrid — When I was a child, I lived in Madrid."
    },
    {
      name: "Near future (ir + a + infinitive)",
      when: "By far the easiest way to talk about the future as a traveler. Like English 'going to'. Just conjugate ir (to go) and add 'a' + the verb.",
      tables: [
        { verb: "ir (to go) + a + infinitive", rows: [
          ["yo", "voy a..."], ["tú", "vas a..."], ["él/ella/usted", "va a..."],
          ["nosotros", "vamos a..."], ["vosotros", "vais a..."], ["ellos/ustedes", "van a..."]
        ]},
      ],
      example: "Mañana voy a visitar la Sagrada Família — Tomorrow I'm going to visit the Sagrada Família."
    },
    {
      name: "Common irregular verbs",
      when: "Five irregulars you'll use constantly. Memorize these and you'll get a lot of mileage.",
      tables: [
        { verb: "ser (to be, permanent) · present", rows: [
          ["yo", "soy"], ["tú", "eres"], ["él/ella/usted", "es"],
          ["nosotros", "somos"], ["vosotros", "sois"], ["ellos/ustedes", "son"]
        ]},
        { verb: "estar (to be, temporary) · present", rows: [
          ["yo", "estoy"], ["tú", "estás"], ["él/ella/usted", "está"],
          ["nosotros", "estamos"], ["vosotros", "estáis"], ["ellos/ustedes", "están"]
        ]},
        { verb: "ir (to go) · present", rows: [
          ["yo", "voy"], ["tú", "vas"], ["él/ella/usted", "va"],
          ["nosotros", "vamos"], ["vosotros", "vais"], ["ellos/ustedes", "van"]
        ]},
        { verb: "tener (to have) · present", rows: [
          ["yo", "tengo"], ["tú", "tienes"], ["él/ella/usted", "tiene"],
          ["nosotros", "tenemos"], ["vosotros", "tenéis"], ["ellos/ustedes", "tienen"]
        ]},
        { verb: "hacer (to do/make) · present", rows: [
          ["yo", "hago"], ["tú", "haces"], ["él/ella/usted", "hace"],
          ["nosotros", "hacemos"], ["vosotros", "hacéis"], ["ellos/ustedes", "hacen"]
        ]},
      ],
      example: "Tengo treinta años y soy de Inglaterra — I'm 30 years old and I'm from England."
    },
  ]
};

// Grammar uses structured bullets/text. Each item has title and body (array of paragraphs or bullet groups).
// Special: items with `richType: 'verbs'` render the VERB_TENSES structure.
const GRAMMAR = [
  {
    title: "Grammatical gender",
    body: [
      { type: "p", text: "Spanish nouns are masculine or feminine, regardless of meaning. The article and adjectives must agree." },
      { type: "ul", items: [
        "**Most -o words are masculine**: el libro (the book), el coche (the car)",
        "**Most -a words are feminine**: la silla (the chair), la casa (the house)",
        "**Words ending in -ción are always feminine**: la información, la nación",
        "**Plurals add -s or -es** and everything else becomes plural too: los libros rojos, las casas rojas",
      ]},
      { type: "p", text: "Mistakes like saying 'el mesa' instead of 'la mesa' will still be understood — Spaniards may gently correct you. Watch out for la mano (hand), which is feminine despite ending in -o." }
    ]
  },
  {
    title: "Ser vs. Estar (to be)",
    body: [
      { type: "p", text: "Both verbs mean 'to be', but they're used in different situations." },
      { type: "ul", items: [
        "**Ser** — permanent or defining traits: nationality, profession, identity",
        "**Estar** — temporary states, moods, and physical locations",
      ]},
      { type: "table", header: ["Ser (permanent)", "Estar (temporary)"], rows: [
        ["Soy estadounidense (I'm American)", "Estoy cansado (I'm tired)"],
        ["Es médico (He's a doctor)", "Está en el centro (It's in the centre)"],
        ["Somos amigos (We're friends)", "Estamos en Barcelona (We're in Barcelona)"],
      ]},
      { type: "p", text: "Note: 'encantado' (delighted to meet you) becomes 'encantada' if you're female — adjectives match gender." }
    ]
  },
  {
    title: "Verb tenses",
    richType: "verbs",
  },
  {
    title: "Negation and questions",
    body: [
      { type: "ul", items: [
        "**To negate**, place 'no' directly before the verb: No hablo español · No entiendo",
        "**To make a yes/no question**, just raise your intonation at the end, or add ¿sí? / ¿no? as a tag",
        "**Spanish uses inverted opening punctuation**: ¿…? and ¡…!",
      ]}
    ]
  },
  {
    title: "Tú vs. Usted (Spain note)",
    body: [
      { type: "ul", items: [
        "**Tú** — informal: friends, family, peers, anyone under ~40 in casual settings",
        "**Usted** — formal: strangers, elders, formal business contexts",
        "**Vosotros** — informal plural 'you all' (used in Spain, not Latin America)",
        "**Ustedes** — formal plural in Spain; informal and formal plural in Latin America",
      ]},
      { type: "p", text: "In Spain, tú is used more freely than in much of Latin America — shop assistants and waiters in Barcelona will often address you as tú. When unsure, start with usted and switch to tú if they do." }
    ]
  },
  {
    title: "Pronunciation: vowels",
    body: [
      { type: "p", text: "Spanish vowels are short, crisp, and never drawn out. They sound the same in every word — no surprises like English." },
      { type: "table", header: ["Letter", "Sound", "Example"], rows: [
        ["a", "'ah' as in father", "casa (KAH-sah)"],
        ["e", "between 'ay' in pay and 'e' in pet", "mesa (MEH-sah)"],
        ["i", "'ee' as in see", "sí (SEE)"],
        ["o", "'oh' as in roll", "hola (OH-lah)"],
        ["u", "'oo' as in rule", "uno (OO-noh)"],
      ]}
    ]
  },
  {
    title: "Pronunciation: tricky consonants",
    body: [
      { type: "ul", items: [
        "**ñ** = 'ny' as in canyon (mañana). Mind this: año = year, ano = anus",
        "**h** is silent (hora = OR-ah)",
        "**j** and **g** before e/i = harsh throaty 'h' like Scottish loch (jamón = ha-MOHN)",
        "**r** between vowels is a single tap; **rr** or r at the start is rolled",
        "**ll** = 'y' in most of Spain (llamar = yah-MAR)",
        "**b** and **v** sound identical — soft 'b' between vowels, harder at the start",
      ]}
    ]
  },
  {
    title: "Spain-specific: the 'th' sound",
    body: [
      { type: "p", text: "This is the biggest pronunciation feature of mainland Spain. The letter z, and c before e or i, are pronounced like 'th' in 'thin' — with your tongue between your teeth." },
      { type: "table", header: ["Word", "Spain", "Latin America"], rows: [
        ["Barcelona", "bar-theh-LOH-nah", "bar-seh-LOH-nah"],
        ["gracias", "GRAH-thyahs", "GRAH-syahs"],
        ["cinco", "THEEN-koh", "SEEN-koh"],
        ["plaza", "PLAH-thah", "PLAH-sah"],
      ]},
      { type: "p", text: "Either pronunciation will be understood everywhere, but using 'th' in Spain helps you blend in. Some southern Spanish accents (Andalucía, Canaries) use 's' like Latin America." }
    ]
  },
  {
    title: "Spain vocabulary differences",
    body: [
      { type: "p", text: "Spain uses words that differ from Latin America. Some you'll hear daily in Barcelona:" },
      { type: "table", header: ["English", "Spain", "Latin America"], rows: [
        ["car", "coche", "carro / auto"],
        ["mobile phone", "móvil", "celular"],
        ["juice", "zumo", "jugo"],
        ["potato", "patata", "papa"],
        ["ticket", "billete", "boleto / pasaje"],
        ["computer", "ordenador", "computadora"],
        ["beer (small draft)", "una caña", "—"],
        ["OK", "vale", "está bien"],
      ]},
      { type: "p", text: "Important: 'coger' (to take, as in to take a bus) is fine in Spain but vulgar in much of Latin America." }
    ]
  },
  {
    title: "Catalan in Barcelona",
    body: [
      { type: "p", text: "Barcelona is bilingual: Catalan (català) and Spanish are both official. Street signs, menus, and museum labels are often in Catalan first. Everyone speaks Spanish, so you don't need Catalan — but a few words go a long way." },
      { type: "p", text: "Locals appreciate the effort even more than tourists trying Spanish. See the Catalan category in the Phrases tab for essentials." }
    ]
  },
  {
    title: "Stress and accents",
    body: [
      { type: "ul", items: [
        "**Written accent (café, mañana)** → stress that exact syllable",
        "**No accent + ends in vowel, n, or s** → stress the second-to-last syllable (HA-blo)",
        "**No accent + ends in any other consonant** → stress the last syllable (ha-BLAR)",
      ]},
      { type: "p", text: "Accents also distinguish words that sound the same:" },
      { type: "table", header: ["Accented", "Unaccented"], rows: [
        ["tú (you)", "tu (your)"],
        ["sí (yes)", "si (if)"],
        ["él (he)", "el (the)"],
        ["más (more)", "mas (but)"],
      ]}
    ]
  },
  {
    title: "When in doubt",
    body: [
      { type: "ul", items: [
        "**Speak slowly** and use gestures",
        "**Mix in English nouns** — cognates often work (hospital, taxi, restaurante, hotel)",
        "**Open with 'Lo siento, no hablo bien español'** — it opens doors",
        "**Lead with Spanish, even badly** — opening with English alone is considered rude",
        "**In Barcelona, try 'Hola, bon dia'** as a Catalan greeting before switching to Spanish",
      ]}
    ]
  },
];

const CATEGORIES = [
  { id: "basics", name: "Basics", icon: "👋", phrases: [
    { en: "Hello / Hi", es: "Hola", pron: "OH-lah" },
    { en: "Good morning", es: "Buenos días", pron: "BWEH-nos DEE-ahs" },
    { en: "Good afternoon / evening", es: "Buenas tardes", pron: "BWEH-nahs TAR-dehs" },
    { en: "Good night", es: "Buenas noches", pron: "BWEH-nahs NOH-chehs" },
    { en: "Goodbye", es: "Adiós", pron: "ah-DYOHS" },
    { en: "See you later", es: "Hasta luego", pron: "AHS-tah LWEH-goh" },
    { en: "Have a good day", es: "Que pases un buen día", pron: "keh PAH-sehs oon bwehn DEE-ah" },
    { en: "How are you? (informal)", es: "¿Qué tal?", pron: "keh TAHL" },
    { en: "How are you? (formal)", es: "¿Cómo está usted?", pron: "KOH-moh ehs-TAH oos-TEHD" },
    { en: "Fine, thank you", es: "Muy bien, gracias", pron: "MOO-ee byehn, GRAH-thyahs" },
    { en: "What's your name? (informal)", es: "¿Cómo te llamas?", pron: "KOH-moh teh YAH-mahs" },
    { en: "What's your name? (formal)", es: "¿Cómo se llama usted?", pron: "KOH-moh seh YAH-mah oos-TEHD" },
    { en: "My name is ___", es: "Me llamo ___", pron: "meh YAH-moh" },
    { en: "Nice to meet you", es: "Mucho gusto", pron: "MOO-choh GOOS-toh" },
    { en: "Delighted (male / female)", es: "Encantado / Encantada", pron: "ehn-kahn-TAH-doh / dah" },
    { en: "How old are you?", es: "¿Cuántos años tienes?", pron: "KWAHN-tohs AH-nyohs TYEH-nehs" },
    { en: "I'm ___ years old", es: "Tengo ___ años", pron: "TEHN-goh ___ AH-nyohs" },
    { en: "Please", es: "Por favor", pron: "por fah-BOR" },
    { en: "Thank you", es: "Gracias", pron: "GRAH-thyahs" },
    { en: "Thank you very much", es: "Muchas gracias", pron: "MOO-chas GRAH-thyahs" },
    { en: "You're welcome", es: "De nada", pron: "deh NAH-dah" },
    { en: "Yes", es: "Sí", pron: "SEE" },
    { en: "No", es: "No", pron: "NOH" },
    { en: "Excuse me (getting attention)", es: "Disculpe", pron: "dees-KOOL-peh" },
    { en: "Excuse me (begging pardon)", es: "Perdone", pron: "pehr-DOH-neh" },
    { en: "Excuse me (may I pass?)", es: "Permiso", pron: "pehr-MEE-soh" },
    { en: "I'm sorry", es: "Lo siento", pron: "loh SYEHN-toh" },
    { en: "Do you speak English?", es: "¿Habla usted inglés?", pron: "AH-blah oos-TEHD een-GLEHS" },
    { en: "I speak a little Spanish", es: "Hablo un poco de español", pron: "AH-bloh oon POH-koh deh ehs-pah-NYOL" },
    { en: "I don't speak Spanish well", es: "No hablo bien español", pron: "noh AH-bloh byehn ehs-pah-NYOL" },
    { en: "I understand", es: "Entiendo", pron: "ehn-TYEHN-doh" },
    { en: "I don't understand", es: "No entiendo", pron: "noh ehn-TYEHN-doh" },
    { en: "Could you speak more slowly?", es: "¿Podría hablar más despacio?", pron: "poh-DREE-ah ah-BLAR mahs dehs-PAH-thyoh" },
    { en: "Could you repeat that?", es: "¿Podría repetirlo?", pron: "poh-DREE-ah reh-peh-TEER-loh" },
    { en: "How do you say ___ in Spanish?", es: "¿Cómo se dice ___ en español?", pron: "KOH-moh seh DEE-theh ___ ehn ehs-pah-NYOL" },
    { en: "Where is the toilet?", es: "¿Dónde están los aseos?", pron: "DOHN-deh ehs-TAHN los ah-SEH-ohs" },
    { en: "Sir / Mr.", es: "Señor", pron: "seh-NYOR" },
    { en: "Madam / Mrs.", es: "Señora", pron: "seh-NYOH-rah" },
  ]},
  { id: "problems", name: "Problems", icon: "⚠️", phrases: [
    { en: "Leave me alone", es: "Déjame en paz", pron: "DEH-hah-meh ehn PATH" },
    { en: "Don't touch me!", es: "¡No me toques!", pron: "noh meh TOH-kehs" },
    { en: "I'll call the police", es: "Llamaré a la policía", pron: "yah-mah-REH ah lah poh-lee-THEE-ah" },
    { en: "Police!", es: "¡Policía!", pron: "poh-lee-THEE-ah" },
    { en: "Stop! Thief!", es: "¡Alto, ladrón!", pron: "AHL-toh, lah-DROHN" },
    { en: "I need help", es: "Necesito ayuda", pron: "neh-theh-SEE-toh ah-YOO-dah" },
    { en: "It's an emergency", es: "Es una emergencia", pron: "ehs OO-nah eh-mehr-HEHN-thyah" },
    { en: "I'm lost", es: "Estoy perdido / perdida", pron: "ehs-TOY pehr-DEE-doh / dah" },
    { en: "I lost my bag", es: "Perdí mi bolso", pron: "pehr-DEE mee BOHL-soh" },
    { en: "I lost my wallet", es: "Perdí la cartera", pron: "pehr-DEE lah kar-TEH-rah" },
    { en: "I'm sick", es: "Estoy enfermo / enferma", pron: "ehs-TOY ehn-FEHR-moh / mah" },
    { en: "I've been injured", es: "Estoy herido / herida", pron: "ehs-TOY eh-REE-doh / dah" },
    { en: "I need a doctor", es: "Necesito un médico", pron: "neh-theh-SEE-toh oon MEH-dee-koh" },
    { en: "Can I use your phone?", es: "¿Puedo usar su teléfono?", pron: "PWEH-doh oo-SAR soo teh-LEH-foh-noh" },
    { en: "I need to call the embassy", es: "Necesito llamar a la embajada", pron: "neh-theh-SEE-toh yah-MAR ah lah ehm-bah-HAH-dah" },
  ]},
  { id: "emergencies", name: "Emergencies", icon: "🚨", phrases: [
    { en: "Help!", es: "¡Socorro! / ¡Ayuda!", pron: "soh-KOR-roh / ah-YOO-dah" },
    { en: "Look out!", es: "¡Cuidado!", pron: "kwee-DAH-doh" },
    { en: "Fire!", es: "¡Fuego!", pron: "FWEH-goh" },
    { en: "Go away!", es: "¡Váyase!", pron: "BAH-yah-seh" },
    { en: "Call the police!", es: "¡Llame a la policía!", pron: "YAH-meh ah lah poh-lee-THEE-ah" },
    { en: "Where is the police station?", es: "¿Dónde está la comisaría?", pron: "DOHN-deh ehs-TAH lah koh-mee-sah-REE-ah" },
    { en: "There's been an accident", es: "Ha habido un accidente", pron: "ah ah-BEE-doh oon ahk-thee-DEHN-teh" },
    { en: "Call a doctor!", es: "¡Llame a un médico!", pron: "YAH-meh ah oon MEH-dee-koh" },
    { en: "Call an ambulance!", es: "¡Llame a una ambulancia!", pron: "YAH-meh ah OO-nah ahm-boo-LAHN-thyah" },
    { en: "I need medical attention", es: "Necesito atención médica", pron: "neh-theh-SEE-toh ah-tehn-THYOHN MEH-dee-kah" },
    { en: "I feel unwell", es: "Me siento mal", pron: "meh SYEHN-toh mahl" },
    { en: "It hurts here", es: "Me duele aquí", pron: "meh DWEH-leh ah-KEE" },
    { en: "I'm allergic to ___", es: "Soy alérgico / alérgica a ___", pron: "soy ah-LEHR-hee-koh / kah ah" },
    { en: "Where is the pharmacy?", es: "¿Dónde está la farmacia?", pron: "DOHN-deh ehs-TAH lah far-MAH-thyah" },
    { en: "Where is the hospital?", es: "¿Dónde está el hospital?", pron: "DOHN-deh ehs-TAH ehl ohs-pee-TAHL" },
    { en: "I lost my passport", es: "Perdí mi pasaporte", pron: "pehr-DEE mee pah-sah-POR-teh" },
    { en: "I've been robbed", es: "Me han robado", pron: "meh ahn roh-BAH-doh" },
    { en: "Emergency number (Spain)", es: "112", pron: "uno uno dos" },
  ]},
  { id: "numbers", name: "Numbers", icon: "🔢", phrases: [
    { en: "0", es: "cero", pron: "THEH-roh" },
    { en: "1", es: "uno", pron: "OO-noh" },
    { en: "2", es: "dos", pron: "dohs" },
    { en: "3", es: "tres", pron: "trehs" },
    { en: "4", es: "cuatro", pron: "KWAH-troh" },
    { en: "5", es: "cinco", pron: "THEEN-koh" },
    { en: "6", es: "seis", pron: "says" },
    { en: "7", es: "siete", pron: "SYEH-teh" },
    { en: "8", es: "ocho", pron: "OH-choh" },
    { en: "9", es: "nueve", pron: "NWEH-beh" },
    { en: "10", es: "diez", pron: "dyehth" },
    { en: "11", es: "once", pron: "OHN-theh" },
    { en: "12", es: "doce", pron: "DOH-theh" },
    { en: "13", es: "trece", pron: "TREH-theh" },
    { en: "14", es: "catorce", pron: "kah-TOR-theh" },
    { en: "15", es: "quince", pron: "KEEN-theh" },
    { en: "16", es: "dieciséis", pron: "dyeh-thee-SAYS" },
    { en: "17", es: "diecisiete", pron: "dyeh-thee-SYEH-teh" },
    { en: "18", es: "dieciocho", pron: "dyeh-thee-OH-choh" },
    { en: "19", es: "diecinueve", pron: "dyeh-thee-NWEH-beh" },
    { en: "20", es: "veinte", pron: "BAYN-teh" },
    { en: "21", es: "veintiuno", pron: "bayn-tee-OO-noh" },
    { en: "30", es: "treinta", pron: "TRAYN-tah" },
    { en: "40", es: "cuarenta", pron: "kwah-REHN-tah" },
    { en: "50", es: "cincuenta", pron: "theen-KWEHN-tah" },
    { en: "60", es: "sesenta", pron: "seh-SEHN-tah" },
    { en: "70", es: "setenta", pron: "seh-TEHN-tah" },
    { en: "80", es: "ochenta", pron: "oh-CHEHN-tah" },
    { en: "90", es: "noventa", pron: "noh-BEHN-tah" },
    { en: "100", es: "cien", pron: "thyehn" },
    { en: "200", es: "doscientos", pron: "dohs-THYEHN-tohs" },
    { en: "500", es: "quinientos", pron: "kee-NYEHN-tohs" },
    { en: "1000", es: "mil", pron: "meel" },
    { en: "half", es: "medio", pron: "MEH-dyoh" },
    { en: "less", es: "menos", pron: "MEH-nohs" },
    { en: "more", es: "más", pron: "mahs" },
  ]},
  { id: "time", name: "Time & Date", icon: "🕐", phrases: [
    { en: "What time is it?", es: "¿Qué hora es?", pron: "keh OH-rah ehs" },
    { en: "It's one o'clock", es: "Es la una", pron: "ehs lah OO-nah" },
    { en: "It's two o'clock", es: "Son las dos", pron: "son lahs dohs" },
    { en: "quarter past", es: "y cuarto", pron: "ee KWAR-toh" },
    { en: "half past", es: "y media", pron: "ee MEH-dyah" },
    { en: "quarter to", es: "menos cuarto", pron: "MEH-nos KWAR-toh" },
    { en: "noon", es: "mediodía", pron: "meh-dyoh-DEE-ah" },
    { en: "midnight", es: "medianoche", pron: "meh-dyah-NOH-cheh" },
    { en: "now", es: "ahora", pron: "ah-OH-rah" },
    { en: "later", es: "después", pron: "dehs-PWEHS" },
    { en: "before", es: "antes", pron: "AHN-tehs" },
    { en: "morning", es: "la mañana", pron: "lah mah-NYAH-nah" },
    { en: "afternoon", es: "la tarde", pron: "lah TAR-deh" },
    { en: "night", es: "la noche", pron: "lah NOH-cheh" },
    { en: "today", es: "hoy", pron: "oy" },
    { en: "yesterday", es: "ayer", pron: "ah-YEHR" },
    { en: "tomorrow", es: "mañana", pron: "mah-NYAH-nah" },
    { en: "this week", es: "esta semana", pron: "EHS-tah seh-MAH-nah" },
    { en: "last week", es: "la semana pasada", pron: "lah seh-MAH-nah pah-SAH-dah" },
    { en: "next week", es: "la semana que viene", pron: "lah seh-MAH-nah keh BYEH-neh" },
    { en: "Monday", es: "lunes", pron: "LOO-nehs" },
    { en: "Tuesday", es: "martes", pron: "MAR-tehs" },
    { en: "Wednesday", es: "miércoles", pron: "MYEHR-koh-lehs" },
    { en: "Thursday", es: "jueves", pron: "HWEH-behs" },
    { en: "Friday", es: "viernes", pron: "BYEHR-nehs" },
    { en: "Saturday", es: "sábado", pron: "SAH-bah-doh" },
    { en: "Sunday", es: "domingo", pron: "doh-MEEN-goh" },
    { en: "January", es: "enero", pron: "eh-NEH-roh" },
    { en: "February", es: "febrero", pron: "feh-BREH-roh" },
    { en: "March", es: "marzo", pron: "MAR-thoh" },
    { en: "April", es: "abril", pron: "ah-BREEL" },
    { en: "May", es: "mayo", pron: "MAH-yoh" },
    { en: "June", es: "junio", pron: "HOO-nyoh" },
    { en: "July", es: "julio", pron: "HOO-lyoh" },
    { en: "August", es: "agosto", pron: "ah-GOHS-toh" },
    { en: "September", es: "septiembre", pron: "sehp-TYEHM-breh" },
    { en: "October", es: "octubre", pron: "ohk-TOO-breh" },
    { en: "November", es: "noviembre", pron: "noh-BYEHM-breh" },
    { en: "December", es: "diciembre", pron: "dee-THYEHM-breh" },
    { en: "spring", es: "primavera", pron: "pree-mah-BEH-rah" },
    { en: "summer", es: "verano", pron: "beh-RAH-noh" },
    { en: "autumn", es: "otoño", pron: "oh-TOH-nyoh" },
    { en: "winter", es: "invierno", pron: "een-BYEHR-noh" },
  ]},
  { id: "colors", name: "Colors", icon: "🎨", phrases: [
    { en: "black", es: "negro", pron: "NEH-groh" },
    { en: "white", es: "blanco", pron: "BLAHN-koh" },
    { en: "gray", es: "gris", pron: "grees" },
    { en: "red", es: "rojo", pron: "ROH-hoh" },
    { en: "blue", es: "azul", pron: "ah-THOOL" },
    { en: "yellow", es: "amarillo", pron: "ah-mah-REE-yoh" },
    { en: "green", es: "verde", pron: "BEHR-deh" },
    { en: "orange", es: "naranja", pron: "nah-RAHN-hah" },
    { en: "purple", es: "morado", pron: "moh-RAH-doh" },
    { en: "pink", es: "rosa", pron: "ROH-sah" },
    { en: "brown", es: "marrón", pron: "mar-ROHN" },
  ]},
  { id: "transport", name: "Transportation", icon: "🚌", phrases: [
    { en: "car", es: "coche", pron: "KOH-cheh" },
    { en: "taxi", es: "taxi", pron: "TAHK-see" },
    { en: "bus", es: "autobús", pron: "ow-toh-BOOS" },
    { en: "train", es: "tren", pron: "trehn" },
    { en: "metro / underground", es: "metro", pron: "MEH-troh" },
    { en: "bicycle", es: "bicicleta", pron: "bee-thee-KLEH-tah" },
    { en: "plane", es: "avión", pron: "ah-BYOHN" },
    { en: "How much is a ticket to ___?", es: "¿Cuánto cuesta un billete a ___?", pron: "KWAHN-toh KWEHS-tah oon bee-YEH-teh ah" },
    { en: "One ticket to ___, please", es: "Un billete a ___, por favor", pron: "oon bee-YEH-teh ah ___ por fah-BOR" },
    { en: "one-way ticket", es: "billete de ida", pron: "bee-YEH-teh deh EE-dah" },
    { en: "round-trip ticket", es: "billete de ida y vuelta", pron: "bee-YEH-teh deh EE-dah ee BWEHL-tah" },
    { en: "Where does this bus go?", es: "¿Adónde va este autobús?", pron: "ah-DOHN-deh bah EHS-teh ow-toh-BOOS" },
    { en: "Where is the train to ___?", es: "¿Dónde está el tren a ___?", pron: "DOHN-deh ehs-TAH ehl trehn ah" },
    { en: "When does the train to ___ leave?", es: "¿Cuándo sale el tren a ___?", pron: "KWAHN-doh SAH-leh ehl trehn ah" },
    { en: "Does this train stop in ___?", es: "¿Para este tren en ___?", pron: "PAH-rah EHS-teh trehn ehn" },
    { en: "Take me to ___, please", es: "Lléveme a ___, por favor", pron: "YEH-beh-meh ah ___ por fah-BOR" },
    { en: "Stop here, please", es: "Pare aquí, por favor", pron: "PAH-reh ah-KEE por fah-BOR" },
    { en: "How do I get to the airport?", es: "¿Cómo llego al aeropuerto?", pron: "KOH-moh YEH-goh ahl ah-eh-roh-PWEHR-toh" },
    { en: "Train station", es: "estación de tren", pron: "ehs-tah-THYOHN deh trehn" },
    { en: "Bus station", es: "estación de autobuses", pron: "ehs-tah-THYOHN deh ow-toh-BOO-sehs" },
    { en: "Downtown / centre", es: "el centro", pron: "ehl THEHN-troh" },
  ]},
  { id: "directions", name: "Directions", icon: "🧭", phrases: [
    { en: "How do I get to ___?", es: "¿Cómo llego a ___?", pron: "KOH-moh YEH-goh ah" },
    { en: "Where is ___?", es: "¿Dónde está ___?", pron: "DOHN-deh ehs-TAH" },
    { en: "Can you show me on the map?", es: "¿Puede enseñármelo en el mapa?", pron: "PWEH-deh ehn-seh-NYAR-meh-loh ehn ehl MAH-pah" },
    { en: "street", es: "calle", pron: "KAH-yeh" },
    { en: "Turn left", es: "Gire a la izquierda", pron: "HEE-reh ah lah eeth-KYEHR-dah" },
    { en: "Turn right", es: "Gire a la derecha", pron: "HEE-reh ah lah deh-REH-chah" },
    { en: "left", es: "izquierda", pron: "eeth-KYEHR-dah" },
    { en: "right", es: "derecha", pron: "deh-REH-chah" },
    { en: "straight ahead", es: "todo recto", pron: "TOH-doh REHK-toh" },
    { en: "past the ___", es: "pasado el / la ___", pron: "pah-SAH-doh ehl / lah" },
    { en: "before the ___", es: "antes de ___", pron: "AHN-tehs deh" },
    { en: "intersection", es: "cruce", pron: "KROO-theh" },
    { en: "north", es: "norte", pron: "NOR-teh" },
    { en: "south", es: "sur", pron: "soor" },
    { en: "east", es: "este", pron: "EHS-teh" },
    { en: "west", es: "oeste", pron: "oh-EHS-teh" },
    { en: "uphill", es: "hacia arriba", pron: "AH-thyah ar-REE-bah" },
    { en: "downhill", es: "hacia abajo", pron: "AH-thyah ah-BAH-hoh" },
    { en: "Is it far?", es: "¿Está lejos?", pron: "ehs-TAH LEH-hohs" },
    { en: "Is it near?", es: "¿Está cerca?", pron: "ehs-TAH THEHR-kah" },
  ]},
  { id: "lodging", name: "Lodging", icon: "🏨", phrases: [
    { en: "Do you have rooms available?", es: "¿Hay habitaciones libres?", pron: "eye ah-bee-tah-THYOH-nehs LEE-brehs" },
    { en: "How much for one person?", es: "¿Cuánto cuesta para una persona?", pron: "KWAHN-toh KWEHS-tah PAH-rah OO-nah pehr-SOH-nah" },
    { en: "How much for two people?", es: "¿Cuánto cuesta para dos personas?", pron: "KWAHN-toh KWEHS-tah PAH-rah dohs pehr-SOH-nahs" },
    { en: "Does it come with a bathroom?", es: "¿Viene con baño?", pron: "BYEH-neh kohn BAH-nyoh" },
    { en: "Does it come with Wi-Fi?", es: "¿Viene con wifi?", pron: "BYEH-neh kohn WEE-fee" },
    { en: "Does it have a TV?", es: "¿Tiene televisor?", pron: "TYEH-neh teh-leh-bee-SOR" },
    { en: "A double bed", es: "Una cama de matrimonio", pron: "OO-nah KAH-mah deh mah-tree-MOH-nyoh" },
    { en: "A single bed", es: "Una cama individual", pron: "OO-nah KAH-mah een-dee-bee-DWAHL" },
    { en: "May I see the room first?", es: "¿Puedo ver la habitación primero?", pron: "PWEH-doh behr lah ah-bee-tah-THYOHN pree-MEH-roh" },
    { en: "Do you have anything quieter?", es: "¿Tiene algo más tranquilo?", pron: "TYEH-neh AHL-goh mahs trahn-KEE-loh" },
    { en: "Anything cheaper?", es: "¿Algo más barato?", pron: "AHL-goh mahs bah-RAH-toh" },
    { en: "Anything bigger?", es: "¿Algo más grande?", pron: "AHL-goh mahs GRAHN-deh" },
    { en: "OK, I'll take it", es: "Vale, la tomaré", pron: "BAH-leh, lah toh-mah-REH" },
    { en: "I'll stay ___ nights", es: "Me quedaré ___ noches", pron: "meh keh-dah-REH ___ NOH-chehs" },
    { en: "Is breakfast included?", es: "¿El desayuno está incluido?", pron: "ehl deh-sah-YOO-noh ehs-TAH een-kloo-EE-doh" },
    { en: "What time is breakfast?", es: "¿A qué hora es el desayuno?", pron: "ah keh OH-rah ehs ehl deh-sah-YOO-noh" },
    { en: "Please clean my room", es: "Por favor, limpie mi habitación", pron: "por fah-BOR, LEEM-pyeh mee ah-bee-tah-THYOHN" },
    { en: "Can you wake me at ___?", es: "¿Puede despertarme a las ___?", pron: "PWEH-deh dehs-pehr-TAR-meh ah lahs" },
    { en: "I want to check out", es: "Quiero dejar el hotel", pron: "KYEH-roh deh-HAR ehl oh-TEHL" },
    { en: "Do you have a safe?", es: "¿Hay caja fuerte?", pron: "eye KAH-hah FWEHR-teh" },
  ]},
  { id: "money", name: "Money", icon: "💵", phrases: [
    { en: "How much does it cost?", es: "¿Cuánto cuesta?", pron: "KWAHN-toh KWEHS-tah" },
    { en: "Do you accept euros?", es: "¿Aceptan euros?", pron: "ah-THEHP-tahn eh-OO-rohs" },
    { en: "Do you accept credit cards?", es: "¿Aceptan tarjeta de crédito?", pron: "ah-THEHP-tahn tar-HEH-tah deh KREH-dee-toh" },
    { en: "Can you change money?", es: "¿Me puede cambiar dinero?", pron: "meh PWEH-deh kahm-BYAR dee-NEH-roh" },
    { en: "Where can I change money?", es: "¿Dónde puedo cambiar dinero?", pron: "DOHN-deh PWEH-doh kahm-BYAR dee-NEH-roh" },
    { en: "What is the exchange rate?", es: "¿A cuánto está el cambio?", pron: "ah KWAHN-toh ehs-TAH ehl KAHM-byoh" },
    { en: "Where is an ATM?", es: "¿Dónde hay un cajero automático?", pron: "DOHN-deh eye oon kah-HEH-roh ow-toh-MAH-tee-koh" },
    { en: "I need small change", es: "Necesito cambio pequeño", pron: "neh-theh-SEE-toh KAHM-byoh peh-KEH-nyoh" },
    { en: "I need big bills", es: "Necesito billetes grandes", pron: "neh-theh-SEE-toh bee-YEH-tehs GRAHN-dehs" },
    { en: "I need coins", es: "Necesito monedas", pron: "neh-theh-SEE-toh moh-NEH-dahs" },
  ]},
  { id: "eating", name: "Eating", icon: "🍽️", phrases: [
    { en: "A table for one, please", es: "Una mesa para uno, por favor", pron: "OO-nah MEH-sah PAH-rah OO-noh, por fah-BOR" },
    { en: "A table for two, please", es: "Una mesa para dos, por favor", pron: "OO-nah MEH-sah PAH-rah dohs, por fah-BOR" },
    { en: "Can I see the menu?", es: "¿Puedo mirar la carta?", pron: "PWEH-doh mee-RAR lah KAR-tah" },
    { en: "Is there a house specialty?", es: "¿Hay alguna especialidad de la casa?", pron: "eye ahl-GOO-nah ehs-peh-thyah-lee-DAHD deh lah KAH-sah" },
    { en: "Is there a local specialty?", es: "¿Hay alguna especialidad de la zona?", pron: "eye ahl-GOO-nah ehs-peh-thyah-lee-DAHD deh lah THOH-nah" },
    { en: "I'm vegetarian", es: "Soy vegetariano / vegetariana", pron: "soy beh-heh-tah-RYAH-noh / nah" },
    { en: "I don't eat pork", es: "No como cerdo", pron: "noh KOH-moh THEHR-doh" },
    { en: "I don't eat beef", es: "No como carne de vaca", pron: "noh KOH-moh KAR-neh deh BAH-kah" },
    { en: "I'm allergic to nuts", es: "Soy alérgico a los frutos secos", pron: "soy ah-LEHR-hee-koh ah los FROO-tos SEH-kos" },
    { en: "I want ___", es: "Quiero ___", pron: "KYEH-roh" },
    { en: "breakfast", es: "desayuno", pron: "deh-sah-YOO-noh" },
    { en: "lunch", es: "comida", pron: "koh-MEE-dah" },
    { en: "dinner", es: "cena", pron: "THEH-nah" },
    { en: "chicken", es: "pollo", pron: "POH-yoh" },
    { en: "beef", es: "ternera", pron: "tehr-NEH-rah" },
    { en: "fish", es: "pescado", pron: "pehs-KAH-doh" },
    { en: "ham (Spanish cured)", es: "jamón ibérico / serrano", pron: "hah-MOHN ee-BEH-ree-koh / ser-RAH-noh" },
    { en: "cheese", es: "queso", pron: "KEH-soh" },
    { en: "eggs", es: "huevos", pron: "WEH-bohs" },
    { en: "Spanish omelette", es: "tortilla española", pron: "tor-TEE-yah ehs-pah-NYOH-lah" },
    { en: "salad", es: "ensalada", pron: "ehn-sah-LAH-dah" },
    { en: "fresh vegetables", es: "verduras frescas", pron: "behr-DOO-rahs FREHS-kahs" },
    { en: "fresh fruit", es: "fruta fresca", pron: "FROO-tah FREHS-kah" },
    { en: "bread", es: "pan", pron: "pahn" },
    { en: "rice", es: "arroz", pron: "ar-ROHTH" },
    { en: "paella", es: "paella", pron: "pah-EH-yah" },
    { en: "water", es: "agua", pron: "AH-gwah" },
    { en: "still water", es: "agua sin gas", pron: "AH-gwah seen gahs" },
    { en: "sparkling water", es: "agua con gas", pron: "AH-gwah kohn gahs" },
    { en: "coffee", es: "café", pron: "kah-FEH" },
    { en: "coffee with milk", es: "café con leche", pron: "kah-FEH kohn LEH-cheh" },
    { en: "tea", es: "té", pron: "teh" },
    { en: "juice", es: "zumo", pron: "THOO-moh" },
    { en: "orange juice", es: "zumo de naranja", pron: "THOO-moh deh nah-RAHN-hah" },
    { en: "milk", es: "leche", pron: "LEH-cheh" },
    { en: "beer", es: "cerveza", pron: "thehr-BEH-thah" },
    { en: "small draft beer", es: "una caña", pron: "OO-nah KAH-nyah" },
    { en: "red wine", es: "vino tinto", pron: "BEE-noh TEEN-toh" },
    { en: "white wine", es: "vino blanco", pron: "BEE-noh BLAHN-koh" },
    { en: "salt", es: "sal", pron: "sahl" },
    { en: "pepper", es: "pimienta", pron: "pee-MYEHN-tah" },
    { en: "butter", es: "mantequilla", pron: "mahn-teh-KEE-yah" },
    { en: "Excuse me, waiter!", es: "¡Camarero!", pron: "kah-mah-REH-roh" },
    { en: "It was delicious", es: "Estaba delicioso / muy bueno", pron: "ehs-TAH-bah deh-lee-THYOH-soh / MOO-ee BWEH-noh" },
    { en: "The check, please", es: "La cuenta, por favor", pron: "lah KWEHN-tah, por fah-BOR" },
    { en: "Do you have bar snacks?", es: "¿Tiene algo para picar?", pron: "TYEH-neh AHL-goh PAH-rah pee-KAR" },
    { en: "Cheers!", es: "¡Salud!", pron: "sah-LOOD" },
  ]},
  { id: "shopping", name: "Shopping", icon: "🛍️", phrases: [
    { en: "Do you have this in my size?", es: "¿Tiene esto de mi talla?", pron: "TYEH-neh EHS-toh deh mee TAH-yah" },
    { en: "How much is this?", es: "¿Cuánto cuesta?", pron: "KWAHN-toh KWEHS-tah" },
    { en: "That's too expensive", es: "Es demasiado caro", pron: "ehs deh-mah-SYAH-doh KAH-roh" },
    { en: "Would you take ___?", es: "¿Tomaría ___?", pron: "toh-mah-REE-ah" },
    { en: "expensive", es: "caro", pron: "KAH-roh" },
    { en: "cheap", es: "barato", pron: "bah-RAH-toh" },
    { en: "I can't afford it", es: "Es muy caro para mí", pron: "ehs MOO-ee KAH-roh PAH-rah mee" },
    { en: "I don't want it", es: "No lo quiero", pron: "noh loh KYEH-roh" },
    { en: "I'm not interested", es: "No me interesa", pron: "noh meh een-teh-REH-sah" },
    { en: "OK, I'll take it", es: "Vale, me lo llevo", pron: "BAH-leh, meh loh YEH-boh" },
    { en: "Can I have a bag?", es: "¿Tiene una bolsa?", pron: "TYEH-neh OO-nah BOHL-sah" },
    { en: "I'm just looking", es: "Sólo estoy mirando", pron: "SOH-loh ehs-TOY mee-RAHN-doh" },
    { en: "I need batteries", es: "Necesito pilas", pron: "neh-theh-SEE-toh PEE-lahs" },
    { en: "I need cold medicine", es: "Necesito medicamento para el resfriado", pron: "neh-theh-SEE-toh meh-dee-kah-MEHN-toh PAH-rah ehl rehs-FRYAH-doh" },
    { en: "I need pain reliever", es: "Necesito analgésico", pron: "neh-theh-SEE-toh ah-nahl-HEH-see-koh" },
    { en: "I need sunblock", es: "Necesito crema solar", pron: "neh-theh-SEE-toh KREH-mah soh-LAR" },
    { en: "shampoo", es: "champú", pron: "chahm-POO" },
    { en: "soap", es: "jabón", pron: "hah-BOHN" },
    { en: "toothbrush", es: "cepillo de dientes", pron: "theh-PEE-yoh deh DYEHN-tehs" },
    { en: "toothpaste", es: "pasta de dientes", pron: "PAHS-tah deh DYEHN-tehs" },
    { en: "umbrella", es: "paraguas", pron: "pah-RAH-gwahs" },
    { en: "postcard", es: "postal", pron: "pohs-TAHL" },
    { en: "stamps", es: "sellos", pron: "SEH-yohs" },
  ]},
  { id: "authority", name: "Authority", icon: "⚖️", phrases: [
    { en: "I haven't done anything wrong", es: "No he hecho nada malo", pron: "noh eh EH-choh NAH-dah MAH-loh" },
    { en: "It was a misunderstanding", es: "Fue un malentendido", pron: "fweh oon mahl-ehn-tehn-DEE-doh" },
    { en: "Where are you taking me?", es: "¿Adónde me lleva?", pron: "ah-DOHN-deh meh YEH-bah" },
    { en: "Am I under arrest?", es: "¿Estoy arrestado / arrestada?", pron: "ehs-TOY ar-rehs-TAH-doh / dah" },
    { en: "I am a US citizen", es: "Soy ciudadano estadounidense", pron: "soy thyoo-dah-DAH-noh ehs-tah-doh-oo-nee-DEHN-seh" },
    { en: "I am a British citizen", es: "Soy ciudadano británico", pron: "soy thyoo-dah-DAH-noh bree-TAH-nee-koh" },
    { en: "I want to talk to the embassy", es: "Quiero hablar con la embajada", pron: "KYEH-roh ah-BLAR kohn lah ehm-bah-HAH-dah" },
    { en: "I want a lawyer", es: "Quiero hablar con un abogado", pron: "KYEH-roh ah-BLAR kohn oon ah-boh-GAH-doh" },
    { en: "Can I pay a fine now?", es: "¿Puedo pagar la multa ahora?", pron: "PWEH-doh pah-GAR lah MOOL-tah ah-OH-rah" },
  ]},
  { id: "catalan", name: "Catalan (Barcelona)", icon: "🎗️", phrases: [
    { en: "Hello", es: "Hola", pron: "OH-lah (same as Spanish)" },
    { en: "Good morning", es: "Bon dia", pron: "bohn DEE-uh" },
    { en: "Good afternoon", es: "Bona tarda", pron: "BOH-nuh TAR-duh" },
    { en: "Good evening / night", es: "Bona nit", pron: "BOH-nuh NEET" },
    { en: "Goodbye", es: "Adéu", pron: "ah-DEH-oo" },
    { en: "See you later", es: "Fins després", pron: "feens dehs-PREHS" },
    { en: "Please", es: "Si us plau", pron: "see-oos-PLOW" },
    { en: "Thank you", es: "Gràcies", pron: "GRAH-syuhs" },
    { en: "Thanks a lot", es: "Moltes gràcies", pron: "MOHL-tuhs GRAH-syuhs" },
    { en: "You're welcome", es: "De res", pron: "deh REHS" },
    { en: "Yes", es: "Sí", pron: "SEE" },
    { en: "No", es: "No", pron: "noh" },
    { en: "Excuse me", es: "Perdoni", pron: "pehr-DOH-nee" },
    { en: "I'm sorry", es: "Ho sento", pron: "oh SEHN-too" },
    { en: "Do you speak English?", es: "Parla anglès?", pron: "PAR-luh ahn-GLEHS" },
    { en: "I don't speak Catalan", es: "No parlo català", pron: "noh PAR-loo kuh-tuh-LAH" },
    { en: "The check, please", es: "El compte, si us plau", pron: "ehl KOHM-tuh, see-oos-PLOW" },
    { en: "Cheers!", es: "Salut!", pron: "sah-LOOT" },
  ]},
];

// ===================================================================
// HOOKS
// ===================================================================

const STORAGE_KEYS = {
  favorites: "sp.favorites",
  settings: "sp.settings",
};

function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {}
  }, [key, value]);

  return [value, setValue];
}

function useFavorites() {
  const [favorites, setFavorites] = useLocalStorage(STORAGE_KEYS.favorites, []);

  const toggle = (phrase) => {
    const k = `${phrase.en}|${phrase.es}`;
    setFavorites((curr) => {
      const exists = curr.some((f) => `${f.en}|${f.es}` === k);
      return exists ? curr.filter((f) => `${f.en}|${f.es}` !== k) : [...curr, phrase];
    });
  };

  const isFav = (phrase) =>
    favorites.some((f) => `${f.en}|${f.es}` === `${phrase.en}|${phrase.es}`);

  return { favorites, toggle, isFav };
}

function useVoices() {
  const [voices, setVoices] = useState([]);
  useEffect(() => {
    const load = () => {
      if (typeof window !== "undefined" && window.speechSynthesis) {
        const all = window.speechSynthesis.getVoices();
        // Filter to Spanish and Catalan voices
        setVoices(all.filter((v) => /^(es|ca)/i.test(v.lang)));
      }
    };
    load();
    if (typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.onvoiceschanged = load;
    }
  }, []);
  return voices;
}

// ===================================================================
// HELPERS
// ===================================================================

function speak(text, settings, voices, isCatalan = false) {
  if (!settings.ttsEnabled) return;
  if (typeof window === "undefined" || !window.speechSynthesis) return;

  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = isCatalan ? "ca-ES" : "es-ES";
  utter.rate = settings.rate || 0.9;

  // Try to find preferred voice
  if (settings.voiceURI) {
    const v = voices.find((x) => x.voiceURI === settings.voiceURI);
    if (v && (isCatalan ? v.lang.startsWith("ca") : v.lang.startsWith("es"))) {
      utter.voice = v;
    }
  }

  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utter);
}

// Render text with **bold** markdown
function renderInline(text) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((p, i) =>
    p.startsWith("**") && p.endsWith("**") ? (
      <strong key={i} style={{ color: M3.onSurface, fontWeight: 600 }}>
        {p.slice(2, -2)}
      </strong>
    ) : (
      <span key={i}>{p}</span>
    )
  );
}

// ===================================================================
// COMPONENTS
// ===================================================================

function PhraseCard({ phrase, isFav, onToggleFav, isCatalan, settings, voices }) {
  return (
    <div style={{ background: M3.surfaceContainerLow, borderRadius: 28, padding: "16px 18px", display: "flex", flexDirection: "column", gap: 8, border: `1px solid ${M3.outlineVariant}` }}>
      <div style={{ fontSize: 15, color: M3.onSurface, fontWeight: 500, opacity: 0.85 }}>
        {phrase.en}
      </div>
      <div style={{ fontSize: 20, color: M3.onSurface, fontWeight: 500, lineHeight: 1.3 }}>
        {phrase.es}
      </div>
      {phrase.pron && (
        <div style={{ fontSize: 13, color: M3.primary, fontStyle: "italic", fontFamily: "ui-monospace, Menlo, monospace" }}>
          {phrase.pron}
        </div>
      )}
      <div style={{ display: "flex", gap: 8, marginTop: 4 }}>
        {settings.ttsEnabled && (
          <button onClick={() => speak(phrase.es, settings, voices, isCatalan)} style={{ background: M3.primaryContainer, color: M3.onPrimaryContainer, border: "none", borderRadius: 100, padding: "8px 16px", display: "flex", alignItems: "center", gap: 6, fontSize: 13, fontWeight: 500, cursor: "pointer" }}>
            <Volume2 size={16} /> Speak
          </button>
        )}
        <button onClick={() => onToggleFav(phrase)} style={{ background: isFav ? M3.tertiaryContainer : "transparent", color: isFav ? M3.onTertiaryContainer : M3.onSurfaceVariant, border: `1px solid ${M3.outlineVariant}`, borderRadius: 100, padding: "8px 12px", display: "flex", alignItems: "center", gap: 6, fontSize: 13, fontWeight: 500, cursor: "pointer" }}>
          <Star size={16} fill={isFav ? M3.onTertiaryContainer : "none"} />
        </button>
      </div>
    </div>
  );
}

function CategoryChip({ cat, active, onClick }) {
  return (
    <button onClick={onClick} style={{ background: active ? M3.secondaryContainer : M3.surfaceContainer, color: active ? M3.onSecondaryContainer : M3.onSurface, border: active ? "none" : `1px solid ${M3.outlineVariant}`, borderRadius: 100, padding: "10px 16px", fontSize: 14, fontWeight: 500, cursor: "pointer", display: "flex", alignItems: "center", gap: 6, whiteSpace: "nowrap", transition: "all 0.2s" }}>
      <span style={{ fontSize: 16 }}>{cat.icon}</span>
      {cat.name}
    </button>
  );
}

function VerbTensesContent() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20, marginTop: 12 }}>
      <div style={{ fontSize: 15, lineHeight: 1.55, color: M3.onSurfaceVariant }}>
        {VERB_TENSES.intro}
      </div>
      {VERB_TENSES.tenses.map((t, i) => (
        <div key={i} style={{ display: "flex", flexDirection: "column", gap: 8, paddingTop: 16, borderTop: `1px solid ${M3.outlineVariant}` }}>
          <div style={{ fontSize: 16, fontWeight: 600, color: M3.primary }}>{t.name}</div>
          <div style={{ fontSize: 14, lineHeight: 1.5, color: M3.onSurfaceVariant, fontStyle: "italic" }}>
            {t.when}
          </div>
          {t.tables.map((tab, j) => (
            <div key={j} style={{ marginTop: 6 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: M3.onSurface, marginBottom: 4 }}>
                {tab.verb}
              </div>
              <div style={{ background: M3.surface, borderRadius: 16, overflow: "hidden", border: `1px solid ${M3.outlineVariant}` }}>
                {tab.rows.map((r, k) => (
                  <div key={k} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", padding: "6px 12px", fontSize: 13, borderBottom: k < tab.rows.length - 1 ? `1px solid ${M3.outlineVariant}` : "none" }}>
                    <div style={{ color: M3.onSurfaceVariant }}>{r[0]}</div>
                    <div style={{ color: M3.onSurface, fontWeight: 500 }}>{r[1]}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
          {t.example && (
            <div style={{ fontSize: 14, fontStyle: "italic", padding: "8px 12px", background: M3.tertiaryContainer, color: M3.onTertiaryContainer, borderRadius: 12, marginTop: 4 }}>
              {t.example}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

function GrammarBody({ body }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 12 }}>
      {body.map((block, i) => {
        if (block.type === "p") {
          return (
            <div key={i} style={{ fontSize: 15, lineHeight: 1.55, color: M3.onSurfaceVariant }}>
              {renderInline(block.text)}
            </div>
          );
        }
        if (block.type === "ul") {
          return (
            <ul key={i} style={{ margin: 0, paddingLeft: 20, display: "flex", flexDirection: "column", gap: 6 }}>
              {block.items.map((item, j) => (
                <li key={j} style={{ fontSize: 15, lineHeight: 1.55, color: M3.onSurfaceVariant }}>
                  {renderInline(item)}
                </li>
              ))}
            </ul>
          );
        }
        if (block.type === "table") {
          return (
            <div key={i} style={{ background: M3.surface, borderRadius: 16, overflow: "hidden", border: `1px solid ${M3.outlineVariant}` }}>
              <div style={{ display: "grid", gridTemplateColumns: `repeat(${block.header.length}, 1fr)`, padding: "8px 12px", fontSize: 12, fontWeight: 600, color: M3.primary, background: M3.surfaceContainerLow, borderBottom: `1px solid ${M3.outlineVariant}`, textTransform: "uppercase", letterSpacing: 0.5 }}>
                {block.header.map((h, k) => <div key={k}>{h}</div>)}
              </div>
              {block.rows.map((row, j) => (
                <div key={j} style={{ display: "grid", gridTemplateColumns: `repeat(${row.length}, 1fr)`, padding: "8px 12px", fontSize: 13, borderBottom: j < block.rows.length - 1 ? `1px solid ${M3.outlineVariant}` : "none", color: M3.onSurface }}>
                  {row.map((c, k) => <div key={k}>{c}</div>)}
                </div>
              ))}
            </div>
          );
        }
        return null;
      })}
    </div>
  );
}

function GrammarCard({ item, expanded, onToggle }) {
  return (
    <div onClick={onToggle} style={{ background: M3.surfaceContainer, borderRadius: 28, padding: "18px 20px", cursor: "pointer", border: `1px solid ${M3.outlineVariant}` }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ fontSize: 16, fontWeight: 600, color: M3.onSurface }}>{item.title}</div>
        <ChevronRight size={20} style={{ color: M3.onSurfaceVariant, transform: expanded ? "rotate(90deg)" : "rotate(0deg)", transition: "transform 0.2s", flexShrink: 0 }} />
      </div>
      {expanded && (
        item.richType === "verbs" ? <VerbTensesContent /> : <GrammarBody body={item.body} />
      )}
    </div>
  );
}

function OverflowMenu({ open, onClose, onSelect }) {
  if (!open) return null;
  return (
    <>
      <div onClick={onClose} style={{ position: "fixed", inset: 0, zIndex: 50 }} />
      <div style={{ position: "absolute", top: 56, right: 12, background: M3.surfaceContainerHigh, borderRadius: 16, boxShadow: "0 6px 24px rgba(0,0,0,0.18)", padding: 6, zIndex: 51, minWidth: 180 }}>
        {[
          { id: "settings", icon: SettingsIcon, label: "Settings" },
          { id: "about", icon: Info, label: "About" },
        ].map(({ id, icon: Icon, label }) => (
          <button key={id} onClick={() => { onSelect(id); onClose(); }} style={{ display: "flex", alignItems: "center", gap: 12, width: "100%", padding: "10px 12px", background: "transparent", border: "none", borderRadius: 12, cursor: "pointer", color: M3.onSurface, fontSize: 14, fontWeight: 500 }}>
            <Icon size={18} color={M3.onSurfaceVariant} /> {label}
          </button>
        ))}
      </div>
    </>
  );
}

function SettingsScreen({ settings, setSettings, voices, onBack }) {
  const updateSetting = (key, value) => setSettings((s) => ({ ...s, [key]: value }));

  return (
    <div>
      <div style={{ padding: "16px 16px 8px", display: "flex", alignItems: "center", gap: 12 }}>
        <button onClick={onBack} style={{ background: "transparent", border: "none", cursor: "pointer", padding: 8, display: "flex" }}>
          <ArrowLeft size={24} color={M3.onSurface} />
        </button>
        <div style={{ fontSize: 22, fontWeight: 500, color: M3.onSurface }}>Settings</div>
      </div>

      <div style={{ padding: "0 16px", display: "flex", flexDirection: "column", gap: 12 }}>

        {/* TTS Engine toggle */}
        <div style={{ background: M3.surfaceContainer, borderRadius: 24, padding: "16px 18px", border: `1px solid ${M3.outlineVariant}` }}>
          <div style={{ fontSize: 16, fontWeight: 600, color: M3.onSurface, marginBottom: 4 }}>Voice (Text-to-Speech)</div>
          <div style={{ fontSize: 13, color: M3.onSurfaceVariant, marginBottom: 12, lineHeight: 1.5 }}>
            Uses your device's built-in Spanish voices. Quality varies by device. Free, offline, no API key needed.
          </div>
          <label style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
            <span style={{ fontSize: 15, color: M3.onSurface }}>Enable Speak button</span>
            <input
              type="checkbox"
              checked={settings.ttsEnabled}
              onChange={(e) => updateSetting("ttsEnabled", e.target.checked)}
              style={{ width: 20, height: 20, accentColor: M3.primary }}
            />
          </label>
        </div>

        {/* Voice picker */}
        {settings.ttsEnabled && (
          <div style={{ background: M3.surfaceContainer, borderRadius: 24, padding: "16px 18px", border: `1px solid ${M3.outlineVariant}` }}>
            <div style={{ fontSize: 16, fontWeight: 600, color: M3.onSurface, marginBottom: 4 }}>Voice</div>
            <div style={{ fontSize: 13, color: M3.onSurfaceVariant, marginBottom: 12 }}>
              {voices.length === 0 ? "No Spanish voices detected on your device." : `${voices.length} voice${voices.length === 1 ? "" : "s"} available`}
            </div>
            <select
              value={settings.voiceURI || ""}
              onChange={(e) => updateSetting("voiceURI", e.target.value)}
              style={{ width: "100%", padding: "10px 12px", background: M3.surface, color: M3.onSurface, border: `1px solid ${M3.outlineVariant}`, borderRadius: 12, fontSize: 14, fontFamily: "inherit" }}
            >
              <option value="">System default</option>
              {voices.map((v) => (
                <option key={v.voiceURI} value={v.voiceURI}>{v.name} ({v.lang})</option>
              ))}
            </select>
          </div>
        )}

        {/* Speech rate */}
        {settings.ttsEnabled && (
          <div style={{ background: M3.surfaceContainer, borderRadius: 24, padding: "16px 18px", border: `1px solid ${M3.outlineVariant}` }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
              <div style={{ fontSize: 16, fontWeight: 600, color: M3.onSurface }}>Speech rate</div>
              <div style={{ fontSize: 14, color: M3.primary, fontWeight: 600 }}>{settings.rate.toFixed(2)}×</div>
            </div>
            <input
              type="range"
              min="0.6"
              max="1.2"
              step="0.05"
              value={settings.rate}
              onChange={(e) => updateSetting("rate", parseFloat(e.target.value))}
              style={{ width: "100%", accentColor: M3.primary }}
            />
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: M3.onSurfaceVariant, marginTop: 4 }}>
              <span>Slower</span><span>Normal</span><span>Faster</span>
            </div>
          </div>
        )}

        {/* Test voice */}
        {settings.ttsEnabled && (
          <button
            onClick={() => speak("Hola, ¿qué tal? Una caña, por favor.", settings, voices)}
            style={{ background: M3.primary, color: M3.onPrimary, border: "none", borderRadius: 100, padding: "14px 24px", fontSize: 15, fontWeight: 500, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}
          >
            <Play size={18} /> Test voice
          </button>
        )}
      </div>
    </div>
  );
}

function AboutScreen({ onBack }) {
  return (
    <div>
      <div style={{ padding: "16px 16px 8px", display: "flex", alignItems: "center", gap: 12 }}>
        <button onClick={onBack} style={{ background: "transparent", border: "none", cursor: "pointer", padding: 8, display: "flex" }}>
          <ArrowLeft size={24} color={M3.onSurface} />
        </button>
        <div style={{ fontSize: 22, fontWeight: 500, color: M3.onSurface }}>About</div>
      </div>

      <div style={{ padding: "0 16px 32px", display: "flex", flexDirection: "column", gap: 12 }}>
        <div style={{ background: M3.surfaceContainer, borderRadius: 24, padding: "20px", border: `1px solid ${M3.outlineVariant}`, textAlign: "center" }}>
          <div style={{ width: 72, height: 72, background: M3.primary, borderRadius: 22, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 12px", color: M3.primaryContainer, fontSize: 36, fontWeight: 600, letterSpacing: -2 }}>Sp</div>
          <div style={{ fontSize: 20, fontWeight: 600, color: M3.onSurface }}>Spanish Phrasebook</div>
          <div style={{ fontSize: 13, color: M3.onSurfaceVariant, marginTop: 4 }}>Version 1.0 · Localized for Barcelona, Spain</div>
        </div>

        <div style={{ background: M3.surfaceContainer, borderRadius: 24, padding: "18px 20px", border: `1px solid ${M3.outlineVariant}` }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: M3.primary, textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 8 }}>What this is</div>
          <div style={{ fontSize: 14, lineHeight: 1.6, color: M3.onSurfaceVariant }}>
            A free, open-source Spanish phrasebook designed for travelers in mainland Spain. Pronunciation uses Castilian forms (the "th" sound for z and soft c), and Spain-specific vocabulary throughout. Includes a Catalan section for Barcelona.
          </div>
        </div>

        <div style={{ background: M3.surfaceContainer, borderRadius: 24, padding: "18px 20px", border: `1px solid ${M3.outlineVariant}` }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: M3.primary, textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 8 }}>Content source</div>
          <div style={{ fontSize: 14, lineHeight: 1.6, color: M3.onSurfaceVariant }}>
            Phrases and grammar adapted from the{" "}
            <a href="https://en.wikivoyage.org/wiki/Spanish_phrasebook" style={{ color: M3.primary, fontWeight: 600 }} target="_blank" rel="noopener noreferrer">Wikivoyage Spanish phrasebook</a>
            , licensed under{" "}
            <a href="https://creativecommons.org/licenses/by-sa/4.0/" style={{ color: M3.primary, fontWeight: 600 }} target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>
            . This app's content remains under the same license.
          </div>
        </div>

        <div style={{ background: M3.surfaceContainer, borderRadius: 24, padding: "18px 20px", border: `1px solid ${M3.outlineVariant}` }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: M3.primary, textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 8 }}>Speech</div>
          <div style={{ fontSize: 14, lineHeight: 1.6, color: M3.onSurfaceVariant }}>
            Voice playback uses the Web Speech API — your device's built-in Spanish text-to-speech engine (Google's on Android, Apple's on iOS). Free, offline-capable, no account required.
          </div>
        </div>

        <div style={{ background: M3.surfaceContainer, borderRadius: 24, padding: "18px 20px", border: `1px solid ${M3.outlineVariant}` }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: M3.primary, textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 8 }}>Source code</div>
          <div style={{ fontSize: 14, lineHeight: 1.6, color: M3.onSurfaceVariant }}>
            Code is MIT-licensed and available on{" "}
            <a href="https://github.com/logi-web/spphrasebook" style={{ color: M3.primary, fontWeight: 600 }} target="_blank" rel="noopener noreferrer">GitHub</a>
            . Built as a Progressive Web App — install to your home screen via your browser menu for offline use.
          </div>
        </div>

        <div style={{ fontSize: 12, color: M3.onSurfaceVariant, textAlign: "center", padding: "12px 0" }}>
          Made for personal travel use · No tracking · No ads · No accounts
        </div>
      </div>
    </div>
  );
}

// ===================================================================
// MAIN APP
// ===================================================================

export default function App() {
  const [tab, setTab] = useState("phrases"); // phrases | grammar | favorites
  const [screen, setScreen] = useState("main"); // main | settings | about
  const [activeCat, setActiveCat] = useState("basics");
  const [query, setQuery] = useState("");
  const [expandedGrammar, setExpandedGrammar] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const { favorites, toggle, isFav } = useFavorites();
  const voices = useVoices();
  const [settings, setSettings] = useLocalStorage(STORAGE_KEYS.settings, {
    ttsEnabled: true,
    voiceURI: "",
    rate: 0.9,
  });

  // Reset query when tab changes
  useEffect(() => {
    setQuery("");
  }, [tab]);

  // Filter logic: scoped to current tab
  const phraseResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (tab !== "phrases") return [];
    if (!q) {
      const cat = CATEGORIES.find((c) => c.id === activeCat);
      return cat ? cat.phrases.map((p) => ({ ...p, _catId: cat.id })) : [];
    }
    const results = [];
    CATEGORIES.forEach((cat) => {
      cat.phrases.forEach((p) => {
        if (p.en.toLowerCase().includes(q) || p.es.toLowerCase().includes(q) || (p.pron && p.pron.toLowerCase().includes(q))) {
          results.push({ ...p, _catId: cat.id });
        }
      });
    });
    return results;
  }, [query, activeCat, tab]);

  const grammarResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (tab !== "grammar") return GRAMMAR;
    if (!q) return GRAMMAR;
    return GRAMMAR.filter((g) => {
      if (g.title.toLowerCase().includes(q)) return true;
      if (g.richType === "verbs") {
        return VERB_TENSES.intro.toLowerCase().includes(q) ||
          VERB_TENSES.tenses.some((t) =>
            t.name.toLowerCase().includes(q) ||
            t.when.toLowerCase().includes(q) ||
            (t.example && t.example.toLowerCase().includes(q))
          );
      }
      if (!g.body) return false;
      return g.body.some((b) => {
        if (b.type === "p") return b.text.toLowerCase().includes(q);
        if (b.type === "ul") return b.items.some((it) => it.toLowerCase().includes(q));
        if (b.type === "table") return b.rows.some((r) => r.some((c) => c.toLowerCase().includes(q)));
        return false;
      });
    });
  }, [query, tab]);

  const favoriteResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (tab !== "favorites") return [];
    if (!q) return favorites;
    return favorites.filter((p) =>
      p.en.toLowerCase().includes(q) || p.es.toLowerCase().includes(q) || (p.pron && p.pron.toLowerCase().includes(q))
    );
  }, [query, tab, favorites]);

  // Render settings or about as full-screen replacements
  if (screen === "settings") {
    return (
      <div style={{ minHeight: "100vh", background: M3.surface, color: M3.onSurface }}>
        <SettingsScreen settings={settings} setSettings={setSettings} voices={voices} onBack={() => setScreen("main")} />
      </div>
    );
  }
  if (screen === "about") {
    return (
      <div style={{ minHeight: "100vh", background: M3.surface, color: M3.onSurface }}>
        <AboutScreen onBack={() => setScreen("main")} />
      </div>
    );
  }

  const searchPlaceholder =
    tab === "phrases" ? "Search phrases…" :
    tab === "grammar" ? "Search grammar…" :
    "Search saved phrases…";

  return (
    <div style={{ minHeight: "100vh", background: M3.surface, color: M3.onSurface, paddingBottom: 96, position: "relative" }}>

      {/* App bar */}
      <div style={{ padding: "20px 16px 8px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 44, height: 44, background: M3.primary, color: M3.primaryContainer, borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, fontWeight: 600, letterSpacing: -1 }}>
            Sp
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 11, color: M3.onSurfaceVariant, letterSpacing: 1.2, textTransform: "uppercase", fontWeight: 600 }}>From Wikivoyage</div>
            <div style={{ fontSize: 22, fontWeight: 500, lineHeight: 1.1 }}>Spanish Phrasebook</div>
          </div>
          <button onClick={() => setMenuOpen((o) => !o)} style={{ background: "transparent", border: "none", cursor: "pointer", padding: 8, display: "flex", borderRadius: 100 }}>
            <MoreVertical size={22} color={M3.onSurface} />
          </button>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 8, fontSize: 12, color: M3.onSurfaceVariant }}>
          <MapPin size={14} />
          Barcelona, Spain · Castilian pronunciation
        </div>
      </div>

      <OverflowMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        onSelect={(id) => setScreen(id)}
      />

      {/* Search */}
      <div style={{ padding: "12px 16px" }}>
        <div style={{ background: M3.surfaceContainerHigh, borderRadius: 28, padding: "0 16px", display: "flex", alignItems: "center", gap: 12, height: 56 }}>
          <Search size={20} color={M3.onSurfaceVariant} />
          <input type="text" placeholder={searchPlaceholder} value={query} onChange={(e) => setQuery(e.target.value)} style={{ flex: 1, border: "none", background: "transparent", outline: "none", fontSize: 16, color: M3.onSurface, minWidth: 0 }} />
          {query && (
            <button onClick={() => setQuery("")} style={{ background: "transparent", border: "none", cursor: "pointer", color: M3.onSurfaceVariant, display: "flex" }}>
              <X size={20} />
            </button>
          )}
        </div>
      </div>

      <div style={{ padding: "0 16px" }}>
        {tab === "phrases" && (
          <>
            {!query && (
              <div style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 12, marginBottom: 8, scrollbarWidth: "none", WebkitOverflowScrolling: "touch" }}>
                {CATEGORIES.map((cat) => (
                  <CategoryChip key={cat.id} cat={cat} active={activeCat === cat.id} onClick={() => setActiveCat(cat.id)} />
                ))}
              </div>
            )}
            {query && (
              <div style={{ fontSize: 13, color: M3.onSurfaceVariant, padding: "4px 4px 12px" }}>
                {phraseResults.length} result{phraseResults.length === 1 ? "" : "s"}
              </div>
            )}
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {phraseResults.map((p, i) => (
                <PhraseCard key={`${p.en}-${p.es}-${i}`} phrase={p} isFav={isFav(p)} onToggleFav={toggle} isCatalan={p._catId === "catalan"} settings={settings} voices={voices} />
              ))}
              {phraseResults.length === 0 && (
                <div style={{ padding: "48px 20px", textAlign: "center", color: M3.onSurfaceVariant }}>No phrases match "{query}"</div>
              )}
            </div>
          </>
        )}

        {tab === "grammar" && (
          <>
            {!query && (
              <div style={{ background: M3.tertiaryContainer, color: M3.onTertiaryContainer, borderRadius: 24, padding: 16, marginBottom: 16, display: "flex", gap: 12, alignItems: "flex-start" }}>
                <Sparkles size={20} style={{ flexShrink: 0, marginTop: 2 }} />
                <div style={{ fontSize: 14, lineHeight: 1.5 }}>Tap a topic to expand. Spanish pronunciation is highly regular — learn the rules once and most words follow them.</div>
              </div>
            )}
            {query && (
              <div style={{ fontSize: 13, color: M3.onSurfaceVariant, padding: "4px 4px 12px" }}>
                {grammarResults.length} result{grammarResults.length === 1 ? "" : "s"}
              </div>
            )}
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {grammarResults.map((g) => (
                <GrammarCard
                  key={g.title}
                  item={g}
                  expanded={expandedGrammar === g.title}
                  onToggle={() => setExpandedGrammar(expandedGrammar === g.title ? null : g.title)}
                />
              ))}
              {grammarResults.length === 0 && (
                <div style={{ padding: "48px 20px", textAlign: "center", color: M3.onSurfaceVariant }}>No grammar topics match "{query}"</div>
              )}
            </div>
          </>
        )}

        {tab === "favorites" && (
          <>
            <div style={{ fontSize: 13, color: M3.onSurfaceVariant, padding: "4px 4px 12px" }}>
              {favoriteResults.length} {query ? "match" : "saved phrase"}{favoriteResults.length === 1 ? "" : query ? "es" : "s"}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {favoriteResults.map((p, i) => (
                <PhraseCard key={`${p.en}-${p.es}-${i}`} phrase={p} isFav={true} onToggleFav={toggle} settings={settings} voices={voices} />
              ))}
              {favoriteResults.length === 0 && (
                <div style={{ padding: "48px 20px", textAlign: "center", color: M3.onSurfaceVariant }}>
                  {query ? `No saved phrases match "${query}"` : "Star phrases to save them here."}
                </div>
              )}
            </div>
          </>
        )}
      </div>

      {/* Bottom navigation */}
      <div style={{ position: "fixed", bottom: 0, left: 0, right: 0, background: M3.surfaceContainer, borderTop: `1px solid ${M3.outlineVariant}`, display: "flex", padding: "8px 0 12px", justifyContent: "space-around", paddingBottom: "max(12px, env(safe-area-inset-bottom))" }}>
        {[
          { id: "phrases", icon: MessageSquare, label: "Phrases" },
          { id: "grammar", icon: BookOpen, label: "Grammar" },
          { id: "favorites", icon: Star, label: "Saved" },
        ].map(({ id, icon: Icon, label }) => {
          const active = tab === id;
          return (
            <button key={id} onClick={() => setTab(id)} style={{ background: "transparent", border: "none", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 4, padding: "4px 12px", color: active ? M3.onSurface : M3.onSurfaceVariant }}>
              <div style={{ background: active ? M3.secondaryContainer : "transparent", borderRadius: 100, padding: "4px 20px", display: "flex", alignItems: "center", justifyContent: "center", transition: "background 0.2s" }}>
                <Icon size={22} fill={active && id === "favorites" ? M3.onSecondaryContainer : "none"} />
              </div>
              <div style={{ fontSize: 11, fontWeight: active ? 600 : 500 }}>{label}</div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
