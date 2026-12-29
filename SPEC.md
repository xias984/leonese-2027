# Leonese War — Specifica Completa (Gioco 3D WebGL per Browser PC)

Costruisci un gioco 3D WebGL completo, giocabile e pronto per GitHub Pages (`base: './'` in Vite) usando **Vite + TypeScript + Three.js**, pensato per girare su **browser PC** (tastiera WASD + mouse) e su **smartphone** (comandi touch, verticale e orizzontale). Tutta l'interfaccia, i menu, l'HUD e i testi devono essere in **italiano**.

## Concept & Stile
- **Titolo:** Leonese War (la città nel gioco si chiama Leonese)
- **Stile grafico:** Azione 3D in terza persona con look urbano crudo ispirato a **GTA IV** (cielo coperto/tramonto ambrato o notte da blackout, asfalto, cemento, nebbia atmosferica, lampioni, personaggi e veicoli 3D procedurali curati — zero asset esterni rotti).
- **Protagonista:** Leonardo Sacchi, boss della Nova Leone, la gang di Leonese (posizionato nel Mediterraneo). Capelli rasati a macchinetta con ricrescita visibile e attaccatura riconoscibile, barba corta. Controllo in terza persona con telecamera alle spalle, WASD movimento, Shift corsa, Spazio salto, Click sinistro sparo, Click destro mira, F torcia tattica.
- **Tono:** Azione e guerra cinematografica, adrenalinico, con linguaggio scurrile da strada in stile GTA (parolacce e insulti, mai contenuti sessuali né insulti razzisti o discriminatori). **NESSUN sistema di stelle della polizia.**

## Flusso Campagna (Giocabile dall'inizio alla fine)
1. **Menu Principale ("Leonese War"):** Nuova Campagna (lancia la Scena Introduttiva -> Missione 1), Selezione Missione (accesso diretto a tutte e 6 le missioni + Mondo Aperto per test immediato), Guida Comandi.
2. **Scena Introduttiva Cinematografica (prima della Missione 1):**
   - Telecamera 3D lenta sui tetti e sulle strade di Leonese con bande nere da film (2.39:1) e monologo di Leonardo in 4 passaggi temporali esatti (Spazio/Click per avanzare o saltare):
     1. **1996:** Nato nel 1996, fin da bambino il suo sogno era conquistare tutto il pianeta.
     2. **2009 (13 anni):** A 13 anni, nel 2009, i bulli lo hanno preso di mira e gli hanno fatto lasciare perdere tutto.
     3. **2014 (18 anni):** Appena compiuti 18 anni si è rialzato e ha iniziato a conquistare il mondo.
     4. **2027 (31 anni):** Oggi, a 31 anni, è il boss di Leonese e con la sua gang sfida le gang di tutto il mondo.
3. **Missione 1 — Guerra urbana nelle strade di Leonese:** Città di Leonese compatta con poche strade riconoscibili, coperture, Leonardo + la Nova Leone contro gli scagnozzi e i covi degli Zero9.
4. **Missione 2 — Sopravvivenza notturna:** Blackout notturno a Leonese, nebbia fitta, torcia tattica (F), sopravvivenza a ondate crescenti fino all'estrazione.
5. **Missione 3 — Volo in elicottero:** Elicottero 3D pilotabile sopra Leonese (WASD volo, Q/E quota, Mouse mira + Click razzi/mitragliatrice, rotore che gira), distruggere gli obiettivi nemici e atterrare sull'eliporto.
6. **Missione 4 — Il Boss della Piscina:** Arena attorno a una grande piscina con **gli animali più pericolosi del mondo** (modelli 3D procedurali con comportamenti AI distinti: grande squalo bianco che pattuglia l'acqua, coccodrillo marino che attacca dal bordo, cobra reale, pantera nera) più il Boss dell'arena con barra della vita dedicata.
7. **Missione 5 — La Presa Finale (Sblocco Mondo Aperto):** Assalto finale alla roccaforte di Leonese con la banda alleata; sconfitto Ferro, capo degli Zero9, si conquista Leonese e si sblocca il Mondo Aperto.
8. **Missione 6 — Il prezzo della corona:** Zio Tano vuole chiudere la guerra senza altri spari e Leonardo lo accompagna al porto. È un'imboscata degli ultimi fedelissimi di Ferro: difesa della banchina, furgone corazzato, poi il finale filmato (`src/finale.ts`, set in `src/sets.ts`). Zio Tano spinge via Leonardo da un furgone lanciato contro di loro e perde la vita, senza sangue in scena; Leonardo resta ferito alla schiena, va in coma e si risveglia senza poter muovere le gambe. Schermo nero «6 anni dopo», «2033»: Leonardo, boss in sedia a rotelle, brinda a Zio Tano nell'attico del suo grattacielo. Dopo la vittoria il Mondo Aperto riprende dal 2027 e non dipende da questa missione.

## Mondo Aperto, Soldi, Armi e Conquista Mondiale
- **Mondo Aperto di Leonese:** Esplorazione libera a piedi o in elicottero nelle strade di Leonese, con gruppi di scagnozzi rivali da affrontare per guadagnare soldi.
- **Soldi, Potenziamento e Invenzione Armi (tasto `B` o pulsante HUD "Armeria"):**
  - Si guadagnano soldi eliminando nemici, completando missioni e operazioni.
  - Con i soldi si potenziano le armi (danno, cadenza di fuoco, caricatore) e si **inventano armi sperimentali micidiali** (es. Fucile al Plasma, Lanciarazzi Multiplo, Cannone Onda d'Urto) realmente utilizzabili nel gioco 3D.
- **Mappa di Conquista Globale (tasto `M` o pulsante HUD "Mappa Mondo"):**
  - **Leonese** è posizionata nel Mediterraneo come territorio di partenza già conquistato.
  - Include **TUTTI i 6 continenti abitati** (Europa, Africa, Asia, Nord America, Sud America, Oceania) e **TUTTI i ~195 paesi del mondo** organizzati per continente e macro-regione (inclusi Africa occidentale, Europa meridionale, Asia minore, ecc.).
  - Mostra progresso per continente, totale paesi conquistati (`X / 195`), difesa e ricompensa in soldi di ogni paese, e permette di lanciare e vincere la conquista usando le armi potenziate/inventate.
- **NESSUN sistema di stelle per la polizia.**

## Secondo giro: gang, esplorazione, negozi e telefono
- **Gang, non soldati:** Nova Leone contro Zero9 in città; all'estero una gang per continente. Vestiti, auto elettriche e insegne del 2027, nessuna divisa e nessun linguaggio militare.
- **Difficoltà:** Facile (predefinita), Normale, Difficile, Incubo, nel menu principale, in pausa e nelle opzioni del telefono; scelta salvata (`src/rules.ts`). Cambia nemici, precisione, danni, salute, rigenerazione, tempi e danni da caduta.
- **Checkpoint:** i progressi della missione si salvano e dal menu si riprende con "Continua".
- **Esplorazione** (`src/explore.ts`): 20 leoni d'oro, 12 segreti, 5 punti panoramici sui tetti con scale, ricompense; pesca, giro del parco e gatti smarriti come attività pacifiche.
- **Negozi con interni** (`src/shops.ts`): Arsenale 27, Drop/27, Volt Motors, Fresco 24H, Neon Bar, ByteLab.
- **Smartphone** (`src/phone.ts`, tasto `T` o pulsante touch): messaggi, chiamate, contatti, mappa con destinazione, negozi, attività, scoperte, zaino, garage, opzioni.
- **Danni da caduta** proporzionati all'altezza, con animazione e avviso.
- **Prestazioni:** la città si costruisce una volta sola, le risorse si liberano a ogni cambio scena e la qualità scende da sola se il frame rate cala.
- **iPhone/iPad in Safari:** suggerimento chiudibile per aggiungere il gioco alla schermata Home.

- **Fontana della piazza principale:** quando il giocatore è nella piazza principale di un paese da conquistare, dentro la fontana, deve nuotare nell'acqua. L'acqua galleggia: il personaggio è dentro la fontana e non cammina sopra l'acqua.

## Terzo giro: linguaggio, incidenti e co-op
- **Linguaggio:** dialoghi, scenette, telefono e battute delle gang (`src/barks.ts`) volgari in stile GTA, storia invariata.
- **Incidenti** (`src/props.ts`, `src/dents.ts`): lampioni, semafori, cestini, idranti, panchine, casse, fioriere, barriere, cassonetti, muretti e vetrine si piegano, volano o si rompono; carrozzeria deformata, scintille e pezzi. Tutto a numero fisso e riciclato: gli oggetti lontani dai giocatori tornano al loro posto.
- **Co-op per due** (`src/net.ts`, `src/coop.ts`): mondo aperto condiviso con codice di 5 caratteri, QR, lettura con fotocamera e link `?coop=CODICE`. Decide tutto il telefono che ospita; ognuno tiene soldi, salvataggio e difficoltà propri. Le attività le avvia chi ospita; le missioni della campagna restano per uno.
- **Servizi esterni del co-op:** PeerJS Cloud per l'incontro, STUN di Google e Cloudflare. Nessun ripetitore TURN: si può aggiungere in `RELAY` dentro `src/net.ts`.

## Requisiti Tecnici e Build
- Configura Vite con `base: './'` per pubblicazione immediata su GitHub Pages.
- Verifica che `npm install` e `npm run build` completino con 0 errori TypeScript/Vite.