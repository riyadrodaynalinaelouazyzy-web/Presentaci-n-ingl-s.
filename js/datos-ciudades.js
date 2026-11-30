/* ==========================================================================
   DATOS DE LA PRESENTACIÓN · City Life Challenge
   ÚNICO archivo a editar cuando llegue el Word definitivo.
   No hace falta tocar index.html, estilos.css ni app.js.
   Todo el texto visible está en inglés (nivel 2.º Bachillerato / PAU).
   ========================================================================== */
const DATA = {

  /* ---------- PORTADA ---------- */
  project: {
    title: "City Life Challenge: Oxford vs. Wellington",
    intro: "Lucía, a 17-year-old Spanish student, is going abroad for three months for the first time. She has a limited budget, no car, and loves museums, nature and meeting people. Which city suits her better?"
  },

  /* ---------- CIUDADES ----------
     lonlat = [longitud, latitud] -> posición del libro en el mapa.
     basics = datos básicos; cats = las 7 categorías [icono, título, puntos]. */
  cities: {
    oxford: {
      name: "Oxford", country: "United Kingdom", color: "#6c8cff", lonlat: [-1.26, 51.75],
      tagline: "The City of Dreaming Spires",
      basics: [
        ["Location", "South East England, ~90 km northwest of London, on the River Thames"],
        ["Population", "~162,000 (over 35,000 students)"],
        ["Climate", "Mild summers (18–22 °C), cool damp winters (3–8 °C)"],
        ["Language", "British English"],
        ["Identity", "Historic university city, cycling hub, museums"]
      ],
      cats: [
        ["💶", "Cost of living", ["Shared room / homestay: €750–950 a month", "Food: ~€280 a month", "Total budget: €1,200–1,400 a month"]],
        ["🏥", "Public services", ["John Radcliffe Hospital", "Bodleian & county libraries", "Strong pastoral support, low violent crime"]],
        ["🚌", "Transport", ["Very walkable, extensive bike lanes", "Student bus pass: €55–65 a month", "Direct 1-hour train to London"]],
        ["🎭", "Leisure", ["Free world-class museums (Ashmolean, Pitt Rivers)", "Punting on the River Cherwell", "Historic bookshops, student theatre"]],
        ["🌳", "Sustainability", ["Zero Emission Zone in the centre", "Port Meadow and University Parks", "Strong cycling culture, recycling schemes"]],
        ["🤝", "Culture & social life", ["Deep academic traditions, afternoon tea", "International student societies", "~2.5-hour flight from Spain eases homesickness"]],
        ["🎓", "Education", ["Globally prestigious atmosphere", "Accredited language schools, sixth-form colleges", "Debates, workshops, youth clubs"]]
      ]
    },
    wellington: {
      name: "Wellington", country: "New Zealand", color: "#2fd9b5", lonlat: [174.78, -41.29],
      tagline: "The Creative Capital by the Sea",
      basics: [
        ["Location", "Southwestern tip of the North Island, beside Cook Strait"],
        ["Population", "~215,000 (~430,000 in the metro area)"],
        ["Climate", "Mild all year (10–21 °C), famously windy"],
        ["Language", "English, Te Reo Māori, NZ Sign Language"],
        ["Identity", "Film and arts hub (“Wellywood”), eco-conscious capital"]
      ],
      cats: [
        ["💶", "Cost of living", ["Shared room / homestay: €620–800 a month", "Food: ~€260 a month", "Total budget: €1,000–1,200 a month"]],
        ["🏥", "Public services", ["Wellington Regional Hospital", "Te Awe & National Library", "High safety ratings, welcoming student services"]],
        ["🚌", "Transport", ["Compact, walkable city centre", "Buses, trains and the historic Cable Car", "Snapper student card: €45–55 a month"]],
        ["🎭", "Leisure", ["Free entry to Te Papa, the national museum", "Cuba Street live music and street culture", "Botanic Garden and coastal trails"]],
        ["🌳", "Sustainability", ["Zealandia ecosanctuary", "4,000+ hectares of green belt", "High share of renewable energy"]],
        ["🤝", "Culture & social life", ["Laid-back Kiwi hospitality (“manaakitanga”)", "Rich Māori heritage, vibrant café culture", "Main barrier: 24+ hours' flight from Spain"]],
        ["🎓", "Education", ["Victoria University of Wellington", "Hands-on creative learning, outdoor education", "Close-knit international buddy schemes"]]
      ]
    }
  },

  /* ---------- COMPARATIVA (Slide 2) ----------
     win: "o" = Oxford, "w" = Wellington, "=" = empate
     meaning: qué significa para Lucía (pasivas, causativas, conectores) */
  compare: [
    { cat: "Cost of living", o: "€1,200–1,400 a month", w: "€1,000–1,200 a month", win: "w",
      meaning: "Whereas Oxford is expensive, Wellington can save Lucía about €200 a month." },
    { cat: "Public services", o: "Excellent pastoral support", w: "High safety, friendly services", win: "o",
      meaning: "Both cities are well served, but Oxford is slightly better equipped for new students." },
    { cat: "Transport", o: "Bikes + €55–65 pass", w: "Walkable + €45–55 pass", win: "=",
      meaning: "Both cities are well served by reliable buses, so Lucía won't need a car. Snapper cards can be topped up online." },
    { cat: "Leisure", o: "Free museums, punting", w: "Free Te Papa, live music", win: "o",
      meaning: "Oxford has more museums, although Wellington's street culture is livelier." },
    { cat: "Sustainability", o: "Zero Emission Zone", w: "Zealandia, green belt", win: "w",
      meaning: "Wellington's identity has been shaped by nature, which fits Lucía's love of the outdoors." },
    { cat: "Culture & social life", o: "Academic, close to Spain", w: "Warm Kiwi welcome", win: "w",
      meaning: "Even though Wellington is far away, its friendly community helps her make friends quickly." },
    { cat: "Education", o: "Prestigious colleges", w: "Creative, hands-on", win: "o",
      meaning: "Oxford is more renowned; however, Wellington offers closer buddy schemes." }
  ],

  /* ---------- CONCLUSIÓN (Slide 3) ----------
     Puntuaciones 1–5. Los totales se calculan solos: (score/5) × peso. */
  criteria: [
    { name: "Cost of living & accommodation", weight: 30, o: 2.5, w: 3.5 },
    { name: "Public transport & walkability", weight: 25, o: 4.5, w: 4.5 },
    { name: "Culture, museums & leisure",     weight: 20, o: 5.0, w: 4.5 },
    { name: "Social integration & diversity", weight: 15, o: 4.0, w: 4.5 },
    { name: "Services, safety & adaptation",  weight: 10, o: 4.5, w: 4.0 }
  ],
  conclusion: {
    verdict: "Wellington is the better choice for Lucía.",
    reason: "Taking everything into consideration, Wellington is better suited to Lucía's budget. Although Oxford offers world-renowned colleges, Wellington provides a more affordable lifestyle, free national museums and a warm, welcoming culture.",
    drawback: "Main drawback: the distance. It is a 24+ hour flight from Spain, so Lucía may feel homesick. Oxford remains a strong alternative if proximity to Spain matters most.",
    practical: "Practical tip: get a Snapper card as soon as you arrive, and have it topped up online to enjoy the student discount.",
    intercultural: "Intercultural tip: learn a few Māori greetings, such as “kia ora”. Respect for local culture is highly valued."
  }
};
