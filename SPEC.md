# LEONESE 2027 — Specifica Completa (Gioco 3D WebGL per Browser PC)

Costruisci un gioco 3D WebGL completo, giocabile e pronto per GitHub Pages (`base: './'` in Vite) usando **Vite + TypeScript + Three.js**, pensato per girare su **browser PC** (tastiera WASD + mouse) e su **smartphone** (comandi touch, verticale e orizzontale). Tutta l'interfaccia, i menu, l'HUD e i testi devono essere in **italiano**.

## Concept & Stile
- **Titolo:** LEONESE 2027
- **Stile grafico:** Azione 3D in terza persona con look urbano crudo ispirato a **GTA IV** (cielo coperto/tramonto ambrato o notte da blackout, asfalto, cemento, nebbia atmosferica, lampioni, personaggi e veicoli 3D procedurali curati — zero asset esterni rotti).
- **Protagonista:** Leonardo, boss di una banda di soldati del paese di Leonese (posizionato nel Mediterraneo al posto della Corsica). Controllo in terza persona con telecamera alle spalle, WASD movimento, Shift corsa, Spazio salto, Click sinistro sparo, Click destro mira, F torcia tattica.
- **Tono:** Azione e guerra cinematografica, adrenalinico ma adatto a un ragazzo di 12 anni. **NESSUN sistema di stelle della polizia.**

## Flusso Campagna (Giocabile dall'inizio alla fine)
1. **Menu Principale ("LEONESE 2027"):** Nuova Campagna (lancia la Scena Introduttiva -> Missione 1), Selezione Missione (accesso diretto a tutte e 5 le missioni + Mondo Aperto per test immediato), Guida Comandi.
2. **Scena Introduttiva Cinematografica (prima della Missione 1):**
   - Telecamera 3D lenta sui tetti e sulle strade di Leonese con bande nere da film (2.39:1) e monologo di Leonardo in 4 passaggi temporali esatti (Spazio/Click per avanzare o saltare):
     1. **1996:** Nato nel 1996, fin da bambino il suo sogno era conquistare tutto il pianeta.
     2. **2013 (13 anni):** A 13 anni, nel 2013, i bulli lo hanno preso di mira e gli hanno fatto lasciare perdere tutto.
     3. **18 anni:** Appena compiuti 18 anni si è rialzato e ha iniziato a conquistare il mondo.
     4. **2027 (26 anni):** Oggi, a 26 anni, è il boss di Leonese (al posto della Corsica) e con la sua banda di soldati organizza la guerra del mondo.
3. **Missione 1 — Guerra urbana nelle strade di Leonese:** Città di Leonese compatta con poche strade riconoscibili, coperture, Leonardo + soldati alleati della banda contro ondate/avamposti nemici.
4. **Missione 2 — Sopravvivenza notturna:** Blackout notturno a Leonese, nebbia fitta, torcia tattica (F), sopravvivenza a ondate crescenti fino all'estrazione.
5. **Missione 3 — Volo in elicottero:** Elicottero 3D pilotabile sopra Leonese (WASD volo, Q/E quota, Mouse mira + Click razzi/mitragliatrice, rotore che gira), distruggere gli obiettivi nemici e atterrare sull'eliporto.
6. **Missione 4 — Il Boss della Piscina:** Arena attorno a una grande piscina con **gli animali più pericolosi del mondo** (modelli 3D procedurali con comportamenti AI distinti: grande squalo bianco che pattuglia l'acqua, coccodrillo marino che attacca dal bordo, cobra reale, pantera nera) più il Boss dell'arena con barra della vita dedicata.
7. **Missione 5 — La Presa Finale (Sblocco Mondo Aperto):** Assalto finale alla roccaforte di Leonese con la banda alleata; sconfitto il comandante si conquista Leonese e si sblocca il Mondo Aperto.

## Mondo Aperto, Soldi, Armi e Conquista Mondiale
- **Mondo Aperto di Leonese:** Esplorazione libera a piedi o in elicottero nelle strade di Leonese, con pattuglie nemiche da affrontare per guadagnare soldi.
- **Soldi, Potenziamento e Invenzione Armi (tasto `B` o pulsante HUD "Armeria"):**
  - Si guadagnano soldi eliminando nemici, completando missioni e operazioni.
  - Con i soldi si potenziano le armi (danno, cadenza di fuoco, caricatore) e si **inventano armi sperimentali micidiali** (es. Fucile al Plasma, Lanciarazzi Multiplo, Cannone Onda d'Urto) realmente utilizzabili nel gioco 3D.
- **Mappa di Conquista Globale (tasto `M` o pulsante HUD "Mappa Mondo"):**
  - **Leonese** è posizionata **al posto della Corsica** nel Mediterraneo come territorio di partenza già conquistato.
  - Include **TUTTI i 6 continenti abitati** (Europa, Africa, Asia, Nord America, Sud America, Oceania) e **TUTTI i ~195 paesi del mondo** organizzati per continente e macro-regione (inclusi Africa occidentale, Europa meridionale, Asia minore, ecc.).
  - Mostra progresso per continente, totale paesi conquistati (`X / 195`), difesa e ricompensa in soldi di ogni paese, e permette di lanciare e vincere la conquista usando le armi potenziate/inventate.
- **NESSUN sistema di stelle per la polizia.**

## Requisiti Tecnici e Build
- Configura Vite con `base: './'` per pubblicazione immediata su GitHub Pages.
- Verifica che `npm install` e `npm run build` completino con 0 errori TypeScript/Vite.