/* =========================================================================
   RecPerson AI — data.js
   -------------------------------------------------------------------------
   ACESTA este singurul fișier pe care trebuie să-l atingi ca să adaugi
   proiecte sau servicii noi. Nu trebuie să te atingi de HTML sau CSS.

   Cum adaugi un PROIECT nou:
   1. Copiază un bloc { ... } întreg din lista PROJECTS de mai jos
      (de la { până la },)
   2. Lipește-l imediat după ultimul proiect din listă
   3. Schimbă textele dintre ghilimele " "
   4. Salvează fișierul

   Unde pun IMAGINEA?
   - Pune poza în folderul /images (ex: images/proiect-nou.jpg)
   - Scrie numele fișierului la "image": "images/proiect-nou.jpg"
   - Dacă nu ai încă o poză, lasă "image": null și va apărea automat
     un fundal colorat cu inițiala proiectului — arată bine oricum.

   Unde pun LINKUL către aplicație?
   - La "link": "https://..." — dacă nu ai link încă, lasă "link": null
     și butonul va apărea dezactivat, cu textul "În curând".
   ========================================================================= */

const PROJECTS = [
  {
    name: "Zerkalo AI",
    image: null, // ex: "images/zerkalo.jpg"
    tagline:
      "Aplicație care generează un profil de personalitate pe baza a 10 întrebări.",
    problem:
      "Oamenii vor să se cunoască mai bine, dar testele de personalitate clasice sunt lungi și generice. Zerkalo AI oferă un rezultat rapid, personalizat, cu recomandări concrete.",
    tech: ["AI", "Chestionar dinamic", "Generare profil"],
    link: null, // ex: "https://zerkalo.example.com"
  },
  {
    name: "Business Advisor AI",
    image: null, // ex: "images/business-advisor.jpg"
    tagline:
      "Instrument care analizează o idee de afacere și oferă recomandări.",
    problem:
      "Antreprenorii la început de drum nu știu dacă ideea lor are sens. Utilizatorul introduce numele afacerii, serviciile, diferențierea față de concurență, publicul țintă și bugetul, iar aplicația oferă un rezumat și recomandări.",
    tech: ["AI", "Analiză de business", "Generare recomandări"],
    link: null,
  },
  {
    name: "Machetă website",
    image: null,
    tagline: "Model de website — loc rezervat pentru un proiect viitor.",
    problem:
      "Acesta este un proiect placeholder, pregătit ca exemplu de structură. Șterge-l sau înlocuiește-l când ai un proiect real de adăugat.",
    tech: ["Placeholder"],
    link: null,
  },

  // 👉 Adaugă proiectele tale noi mai jos acestei linii, copiind formatul de mai sus.
];

/* =========================================================================
   Servicii — aceeași logică: copiezi un bloc, schimbi textul, salvezi.
   ========================================================================= */

const SERVICES = [
  {
    title: "Creare aplicații web",
    description:
      "Construiesc aplicații web complete, de la idee la produs funcțional, gândite pentru utilizatori reali.",
  },
  {
    title: "Prototipuri AI",
    description:
      "Transform o idee într-un prototip funcțional bazat pe inteligență artificială, rapid și testabil.",
  },
  {
    title: "Automatizări",
    description:
      "Creez fluxuri și instrumente care elimină muncă repetitivă și economisesc timp.",
  },
  {
    title: "Soluții digitale pentru afaceri",
    description:
      "Ajut afaceri mici și creatori de conținut să-și digitalizeze și eficientizeze activitatea.",
  },

  // 👉 Adaugă serviciile tale noi mai jos acestei linii.
];
