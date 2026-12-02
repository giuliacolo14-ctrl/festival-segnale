## Sessione 1
### 1. Completamento dei file dati (`dati/sedi.json` e `dati/eventi.json`)
- **Che cosa ho chiesto:** Partendo dai file JSON parziali dello ZIP (con la sede 1 e gli eventi 1 e 4) e dal codice delle mie pagine `programma.html` e `info.html`, ho chiesto di generare i due file completi con le 3 sedi e i 6 eventi senza rinumerare gli ID esistenti.
- **Che cosa ho usato, modificato o scartato:** Ho usato integralmente i due array JSON proposti, collegando ogni evento alla propria sede tramite `sede_id`.
- **Come ho verificato:** Ho controllato che percorsi delle immagini (`assets/...`), testi alternativi (`immagine_alt`) e indirizzi corrispondessero ai contenuti originali del sito.

### 2. Scheda dati e schema relazionale (`dati/SCHEMA.md`)
- **Che cosa ho chiesto:** Ho chiesto di redigere la scheda tecnica dei dati secondo i 7 punti previsti dalla consegna e di generare il diagramma relazionale `erDiagram` in Mermaid senza aggiungere campi inventati.
- **Che cosa ho usato, modificato o scartato:** Ho salvato il file `dati/SCHEMA.md` completo di tabelle dei campi, chiavi primarie/esterne e diagramma `SEDE ||--o{ EVENTO : ospita`, verificando l'assenza di attributi extra.

### 3. Generazione dinamica del programma (`programma.html` e `programma.js`)
- **Che cosa ho chiesto:** Ho chiesto di eliminare le sei schede HTML scritte a mano in `programma.html` e di scrivere uno script JavaScript (`programma.js`) per caricare i due JSON via `fetch()` e gestire gli stati di caricamento, elenco vuoto, errore di rete e `sede_id` inesistente.
- **Che cosa ho usato, modificato o scartato:** Ho creato `programma.js` e aggiornato `programma.html` mantenendo le classi CSS del sito (`.event-grid`, `.event-card`, `.event-body`). Su suggerimento dell'AI ho tenuto il paragrafo dei messaggi di stato (`#stato-programma`) fuori da `.event-grid` per evitare che le regole `display: grid` lo restringessero in una sola colonna.
- **Come ho verificato:** Ho aperto `programma.html` con Live Preview in VS Code e verificato la comparsa delle 6 schede con i nomi completi delle sedi presi da `sedi.json`.

### 4. Integrazione meteo attuale (`info.html`, `meteo.js` e `style.css`)
- **Che cosa ho chiesto:** Ho chiesto di aggiungere nella pagina `info.html` la sezione *Meteo a Torino adesso* interrogando l'API pubblica Open-Meteo, mostrando temperatura, vento e ora di rilevamento, citando la fonte (CC BY 4.0) e isolando eventuali errori.
- **Che cosa ho usato, modificato o scartato:** Ho creato `meteo.js`, aggiunto la sezione `<aside id="contenuto-meteo">` in `info.html` e inserito la classe `.weather-card` in `style.css` per uniformare il riquadro allo stile delle altre schede.
- **Come ho verificato:** In Live Preview ho verificato la visualizzazione in tempo reale di temperatura, velocità del vento e orario di rilevamento per Torino.

### 5. Prove dei casi limite e problemi risolti
- **Test eseguiti:** Ho testato in Live Preview la modifica del nome di una sede in `sedi.json`, l'array vuoto `[]` in `eventi.json`, la rinomina di `sedi.json`, un `sede_id: 99` inesistente e la modifica errata del parametro `temperatura_2m` nell'URL di Open-Meteo (verificando che l'errore restasse confinato nel riquadro meteo senza bloccare galleria Swiper e mappa). Ho inoltre verificato la resa responsive a larghezza mobile e desktop.
- **Problemi risolti:**
Non ho avuto particolari difficoltà.

## Sessione 2
### 1. Conversione dei dati da JSON a CSV e creazione del Foglio Google (`dati/sedi.csv` e `dati/eventi.csv`)
- **Che cosa ho chiesto:** Partendo dai file `dati/sedi.json` e `dati/eventi.json` della consegna precedente, ho chiesto di generare i corrispondenti file CSV mantenendo i nomi dei campi nella prima riga e i collegamenti tramite `sede_id`.
- **Che cosa ho usato, modificato o scartato:** Ho salvato `dati/sedi.csv` (3 sedi) e `dati/eventi.csv` (6 eventi) nella cartella `dati/` e li ho importati nel Foglio Google «Segnale — Dati Festival» scegliendo *Inserisci nuovi fogli* e disattivando la conversione automatica di numeri e date, pubblicando poi le schede sul web in formato CSV.
- **Come ho verificato e problemi risolti:** Durante la prima importazione i fogli risultavano vuoti perché non avevo ancora salvato i file CSV su disco in VS Code; dopo averli salvati con `Ctrl + S` e reimportati, ho aperto gli indirizzi CSV nel browser verificando intestazioni, date (`2026-06-12`), orari (`10:00`) e campi con virgole.

### 2. Caricamento dinamico del Programma da CSV (`programma.html` e `programma.js`)
- **Che cosa ho chiesto:** Ho chiesto di collegare la libreria Papa Parse via CDN in `programma.html` e di aggiornare `programma.js` per leggere i due indirizzi CSV pubblicati dal Foglio Google al posto dei file JSON locali.
- **Che cosa ho usato, modificato o scartato:** Ho integrato `Papa.parse(..., { header: true, skipEmptyLines: true })` e normalizzato il confronto tra `sede_id` e `id` come stringhe di testo (`String(...).trim()`), mantenendo invariati layout, classi CSS e messaggi di stato.
- **Come ho verificato e problemi risolti:** Al primo test in Live Preview la pagina restava bloccata su *"Caricamento del programma..."* a causa di un ritorno a capo accidentale all'interno della stringa `URL_EVENTI` in `programma.js` e di una duplicazione del `<footer>` in fondo a `programma.html`; ripuliti entrambi i file, tutte e 6 le schede evento sono comparse regolarmente.

### 3. Notizie da Torino nella Home e aggiornamento orario (`index.html`, `notizie.js` e Apps Script)
- **Che cosa ho chiesto:** Ho chiesto come mostrare nella Home le notizie dal feed RSS di ANSA Piemonte tramite Google Fogli (`IMPORTFEED`) e come configurare lo script Apps Script per aggiornarle ogni ora.
- **Che cosa ho usato, modificato o scartato:** Ho creato la scheda `notizie` con intestazioni `titolo`, `link`, `data` e formula `=CHOOSECOLS(IMPORTFEED("https://www.ansa.it/piemonte/notizie/piemonte_rss.xml";"items";FALSO;5);1;2;3)`, pubblicandola in CSV. Ho creato `notizie.js` e aggiornato `index.html` per mostrare fino a 5 notizie con data in italiano, titolo collegato all'articolo originale e citazione della fonte ANSA, configurando infine in Google Apps Script lo script `aggiornaNotizie` con l'attivatore orario `attivaOgniOra`.
- **Come ho verificato:** Dopo aver concesso le autorizzazioni allo script, ho verificato che nella formula di `A2` comparisse il parametro `?v=` aggiornato e che nella Home fossero visibili le 5 notizie correnti con data italiana.

### 4. Aggiornamento documentazione, verifiche dei casi limite e pubblicazione
- **Documentazione aggiornata:** Ho aggiornato `dati/SCHEMA.md` documentando la nuova fonte dati su Foglio Google pubblicato e l'aggiornamento senza commit.
- **Test eseguiti in Live Preview:** Ho verificato il cambio del nome di una sede dal Foglio Google senza commit, l'inserimento di un `sede_id` inesistente (`99` → *"Sede da definire"*), il taglio temporaneo delle righe eventi (*"Nessun evento in programma."*), l'alterazione dell'URL CSV degli eventi (*"Il programma non è disponibile. Riprova più tardi."*) e dell'URL CSV delle notizie (errore confinato al solo riquadro notizie senza bloccare il resto della Home), controllando infine la resa responsive su telefono e computer e il funzionamento sul sito pubblico GitHub Pages.