# Schema dei dati — Segnale

## 1. Scopo e fonti dei dati
I dati del festival **Segnale** non vengono più letti dai file JSON locali della repository, ma da un **Foglio Google pubblicato sul web** («Segnale — Dati Festival») articolato in tre schede esposte in formato **CSV** e lette lato client tramite la libreria **Papa Parse**:
- **`eventi`**: gli appuntamenti in programma nella pagina `programma.html`.
- **`sedi`**: i luoghi del festival collegati agli eventi.
- **`notizie`**: le ultime cinque notizie da Torino importate dal feed RSS di ANSA Piemonte e mostrate nella Home (`index.html`).

I file `dati/eventi.json`, `dati/sedi.json`, `dati/eventi.csv` e `dati/sedi.csv` restano nella cartella `dati/` della repository come copia locale di riferimento.

## 2. Entità e campi

### Entità `SEDE` (scheda `sedi`)
| Campo | Tipo nel CSV | Obbligatorio | Descrizione |
| :--- | :--- | :--- | :--- |
| `id` | Testo (identificativo) | Sì (Chiave primaria) | Identificativo univoco della sede (`"1"`, `"2"`, `"3"`). |
| `nome` | Testo | Sì | Nome ufficiale della sede mostrato nelle schede del programma. |
| `indirizzo` | Testo | Sì | Indirizzo fisico completo della sede a Torino. |

### Entità `EVENTO` (scheda `eventi`)
| Campo | Tipo nel CSV | Obbligatorio | Descrizione |
| :--- | :--- | :--- | :--- |
| `id` | Testo (identificativo) | Sì (Chiave primaria) | Identificativo univoco dell'evento (`"1"`–`"6"`). |
| `titolo` | Testo | Sì | Titolo dell'appuntamento. |
| `data` | Testo (`YYYY-MM-DD`) | Sì | Data dell'evento in formato ISO (`2026-06-12`, `2026-06-13`). |
| `orario` | Testo (`HH:MM`) | Sì | Orario di inizio dell'appuntamento (`10:00`, `14:00`, `17:00`). |
| `categoria` | Testo | Sì | Tipologia di appuntamento (`Incontro`, `Laboratorio`, `Mostra`). |
| `descrizione` | Testo | Sì | Testo descrittivo mostrato nella scheda evento. |
| `immagine` | Testo (percorso relativo) | Sì | Percorso dell'illustrazione SVG nella cartella `assets/`. |
| `immagine_alt` | Testo | Sì | Testo alternativo descrittivo per l'accessibilità dell'immagine. |
| `sede_id` | Testo (chiave esterna) | Sì | Riferimento al campo `id` della scheda `sedi`. |

### Entità `NOTIZIA` (scheda `notizie`)
| Campo | Tipo nel CSV | Obbligatorio | Descrizione |
| :--- | :--- | :--- | :--- |
| `titolo` | Testo | Sì | Titolo della notizia estratto dal feed RSS di ANSA Piemonte. |
| `link` | Testo (URL) | Sì | Collegamento diretto all'articolo originale su ANSA.it. |
| `data` | Testo (data RSS) | Sì | Data e ora di pubblicazione convertite in italiano nella pagina Home. |

## 3. Relazioni e vincoli di integrità
- **Relazione `SEDE` $\rightarrow$ `EVENTO` (uno a molti):** una sede ospita più eventi; ogni evento è associato a una sola sede tramite `sede_id`.
- **Confronto testuale:** poiché nel formato CSV tutti i valori vengono letti come stringhe di testo, `programma.js` normalizza e confronta `sede_id` e `id` come stringhe (`String(...).trim()`).
- **Gestione riferimenti mancanti:** se `sede_id` non corrisponde ad alcuna riga in `sedi`, l'evento viene comunque mostrato con l'etichetta *"Sede da definire"*.

## 4. Diagramma relazionale

```mermaid
erDiagram
    SEDE ||--o{ EVENTO : ospita
    SEDE {
        string id PK
        string nome
        string indirizzo
    }
    EVENTO {
        string id PK
        string titolo
        string data
        string orario
        string categoria
        string descrizione
        string immagine
        string immagine_alt
        string sede_id FK
    }
    NOTIZIA {
        string titolo
        string link
        string data
    }