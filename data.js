// Dati prodotti per profilo: viaggiatore, studente, sportivo, cuoco, musicista
// Ogni prodotto: id, nome, prezzo (stringa fascia), motivo, emoji, categoria (profilo)

window.PROFILES = [
  { id: "viaggiatore", label: "Chi viaggia sempre", emoji: "✈️", desc: "Sempre in giro, valigia pronta, smartphone in mano." },
  { id: "studente", label: "Chi studia", emoji: "📚", desc: "Libri, appunti, esami e caffè." },
  { id: "sportivo", label: "Chi fa sport", emoji: "🏃", desc: "Palestra, corsa, allenamento ogni giorno." },
  { id: "cuoco", label: "Chi cucina", emoji: "🍳", desc: "Fornelli, ricette e convivialità." },
  { id: "musicista", label: "Chi ama la musica", emoji: "🎵", desc: "Ascolto, strumenti e concerti." }
];

window.PRODUCTS = [
  // Viaggiatore
  { id:"v1", profile:"viaggiatore", name:"Trolley cabina 55 cm", price:"80-120 €", reason:"Entra in cabina, ruote silenziose, guscio rigido antiurto.", emoji:"🧳" },
  { id:"v2", profile:"viaggiatore", name:"Power bank 20000 mAh", price:"25-40 €", reason:"Carica telefono e tablet più volte durante il viaggio.", emoji:"🔋" },
  { id:"v3", profile:"viaggiatore", name:"Cuscino collo memory", price:"15-25 €", reason:"Riposo comodo in aereo e treno, si arrotola.", emoji:"💤" },
  { id:"v4", profile:"viaggiatore", name:"Adattatore universale", price:"20-35 €", reason:"Funziona in oltre 150 paesi, più porte USB.", emoji:"🔌" },
  { id:"v5", profile:"viaggiatore", name:"Cubi organizer valigia (set)", price:"12-20 €", reason:"Ordine e spazio ottimizzato nella valigia.", emoji:"📦" },
  { id:"v6", profile:"viaggiatore", name:"Borraccia termica 500 ml", price:"18-30 €", reason:"Mantiene bevande calde 12 h o fredde 24 h.", emoji:"🧊" },
  { id:"v7", profile:"viaggiatore", name:"Zaino antifurto", price:"40-70 €", reason:"Tasche nascoste, porta USB, cerniere bloccabili.", emoji:"🎒" },
  { id:"v8", profile:"viaggiatore", name:"Etichette bagaglio (set)", price:"8-15 €", reason:"Riconosci la valigia subito al ritiro.", emoji:"🏷️" },

  // Studente
  { id:"s1", profile:"studente", name:"Quaderno A4 copertina rigida", price:"5-10 €", reason:"Carta di qualità, resistente tutto l'anno.", emoji:"📓" },
  { id:"s2", profile:"studente", name:"Set penne colorate (12 pz)", price:"10-20 €", reason:"Colori diversi per appunti e schemi.", emoji:"🖊️" },
  { id:"s3", profile:"studente", name:"Lampada da scrivania LED", price:"25-45 €", reason:"Luce regolabile, non affatica gli occhi.", emoji:"💡" },
  { id:"s4", profile:"studente", name:"Cuffie con microfono", price:"30-60 €", reason:"Lezioni online, studio e musica.", emoji:"🎧" },
  { id:"s5", profile:"studente", name:"Agenda/planner settimanale", price:"12-25 €", reason:"Organizza compiti, verifiche e scadenze.", emoji:"📅" },
  { id:"s6", profile:"studente", name:"Zaino scuola ergonomico", price:"35-60 €", reason:"Schienale imbottito, molte tasche.", emoji:"🎒" },
  { id:"s7", profile:"studente", name:"Calcolatrice scientifica", price:"15-30 €", reason:"Per matematica, fisica e chimica.", emoji:"🧮" },
  { id:"s8", profile:"studente", name:"Porta PC/tablet imbottito", price:"20-40 €", reason:"Protegge il dispositivo negli spostamenti.", emoji:"💻" },

  // Sportivo
  { id:"p1", profile:"sportivo", name:"Borraccia sport 750 ml", price:"10-25 €", reason:"Acciaio inox, senza BPA, facile da pulire.", emoji:"💧" },
  { id:"p2", profile:"sportivo", name:"Borsa palestra", price:"25-45 €", reason:"Scomparto scarpe separato, fondo impermeabile.", emoji:"🏋️" },
  { id:"p3", profile:"sportivo", name:"Elastici resistenza (set)", price:"12-25 €", reason:"Allenamento a casa o in viaggio, 5 livelli.", emoji:"💪" },
  { id:"p4", profile:"sportivo", name:"Smartwatch fitness", price:"60-150 €", reason:"Conta passi, battito, notifiche, GPS.", emoji:"⌚" },
  { id:"p5", profile:"sportivo", name:"Scarpe running", price:"60-120 €", reason:"Ammortizzazione e traspirabilità.", emoji:"👟" },
  { id:"p6", profile:"sportivo", name:"Tappetino yoga", price:"15-35 €", reason:"Antiscivolo, spesso, facile da arrotolare.", emoji:"🧘" },
  { id:"p7", profile:"sportivo", name:"Guanti palestra", price:"12-25 €", reason:"Presa sicura, protegge le mani.", emoji:"🥊" },
  { id:"p8", profile:"sportivo", name:"Asciugamano microfibra", price:"10-20 €", reason:"Si asciuga in fretta, compatto.", emoji:"🧺" },

  // Cuoco
  { id:"c1", profile:"cuoco", name:"Set coltelli (3 pz)", price:"30-80 €", reason:"Acciaio inox, affilatura duratura.", emoji:"🔪" },
  { id:"c2", profile:"cuoco", name:"Tagliere in legno", price:"15-35 €", reason:"Grande, non rovina le lame.", emoji:"🪵" },
  { id:"c3", profile:"cuoco", name:"Grembiule cotone", price:"12-25 €", reason:"Tasca frontale, lavabile in lavatrice.", emoji:"👨‍🍳" },
  { id:"c4", profile:"cuoco", name:"Termometro da cucina", price:"10-20 €", reason:"Cottura perfetta di carne e dolci.", emoji:"🌡️" },
  { id:"c5", profile:"cuoco", name:"Frullatore", price:"40-90 €", reason:"Smoothie e zuppe in pochi secondi.", emoji:"🥤" },
  { id:"c6", profile:"cuoco", name:"Bilancia digitale", price:"12-25 €", reason:"Precisione al grammo.", emoji:"⚖️" },
  { id:"c7", profile:"cuoco", name:"Set pentole antiaderenti", price:"50-120 €", reason:"Lavabili in lavastoviglie, fondo spesso.", emoji:"🍳" },
  { id:"c8", profile:"cuoco", name:"Guanti da forno", price:"8-18 €", reason:"Protezione dal calore fino a 230 °C.", emoji:"🧤" },

  // Musicista
  { id:"m1", profile:"musicista", name:"Cuffie over-ear", price:"50-120 €", reason:"Suono ricco, cancellazione rumore.", emoji:"🎧" },
  { id:"m2", profile:"musicista", name:"Giradischi", price:"70-150 €", reason:"Ascolto vinili con stile.", emoji:"💿" },
  { id:"m3", profile:"musicista", name:"Speaker Bluetooth", price:"30-80 €", reason:"Suono potente, portatile, batteria lunga.", emoji:"🔊" },
  { id:"m4", profile:"musicista", name:"Accordatore", price:"8-20 €", reason:"Per chitarra e altri strumenti.", emoji:"🎸" },
  { id:"m5", profile:"musicista", name:"Metronomo", price:"10-25 €", reason:"Tempo preciso per esercizi.", emoji:"⏱️" },
  { id:"m6", profile:"musicista", name:"Supporto per spartiti", price:"15-35 €", reason:"Stabile e regolabile in altezza.", emoji:"🎼" },
  { id:"m7", profile:"musicista", name:"Abbonamento streaming musica", price:"10-15 €/mese", reason:"Musica illimitata, offline.", emoji:"📱" },
  { id:"m8", profile:"musicista", name:"Biglietti concerto", price:"30-80 €", reason:"Esperienza dal vivo indimenticabile.", emoji:"🎤" }
];
