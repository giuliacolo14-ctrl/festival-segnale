document.addEventListener("DOMContentLoaded", () => {
  const stato = document.getElementById("stato-programma");
  const griglia = document.getElementById("griglia-eventi");

  if (!stato || !griglia) return;

  // INCOLLA QUI I TUOI DUE INDIRIZZI CSV PUBBLICATI DAL FOGLIO GOOGLE
  const URL_EVENTI = "https://docs.google.com/spreadsheets/d/e/2PACX-1vRBfR5U4JA7VPC7WW6yl10nUCjTeoo3slOc3C0n6cNhuHSiBoExqssAZxJY56n8XFoJ1K43OaCXsiYb/pub?gid=1729367235&single=true&output=csv";
  const URL_SEDI = "https://docs.google.com/spreadsheets/d/e/2PACX-1vRBfR5U4JA7VPC7WW6yl10nUCjTeoo3slOc3C0n6cNhuHSiBoExqssAZxJY56n8XFoJ1K43OaCXsiYb/pub?gid=1791545642&single=true&output=csv";

  function formattaData(dataISO) {
    if (!dataISO || !dataISO.includes("-")) return dataISO || "";
    const [anno, mese, giorno] = dataISO.split("-").map(Number);
    const dataObj = new Date(anno, mese - 1, giorno);
    const testo = dataObj.toLocaleDateString("it-IT", {
      weekday: "long",
      day: "numeric",
      month: "long"
    });
    return testo.charAt(0).toUpperCase() + testo.slice(1);
  }

  async function caricaProgramma() {
    try {
      stato.textContent = "Caricamento del programma...";
      stato.hidden = false;
      griglia.innerHTML = "";

      const [rispostaEventi, rispostaSedi] = await Promise.all([
        fetch(URL_EVENTI),
        fetch(URL_SEDI)
      ]);

      if (!rispostaEventi.ok || !rispostaSedi.ok) {
        throw new Error("Impossibile leggere i fogli pubblicati.");
      }

      const testoEventi = await rispostaEventi.text();
      const testoSedi = await rispostaSedi.text();

      // Se la scheda non è pubblicata, Google restituisce una pagina HTML invece del CSV
      if (testoEventi.trim().startsWith("<!DOCTYPE") || testoSedi.trim().startsWith("<!DOCTYPE")) {
        throw new Error("Il collegamento non restituisce un file CSV valido.");
      }

      const eventi = Papa.parse(testoEventi, {
        header: true,
        skipEmptyLines: true
      }).data;

      const sedi = Papa.parse(testoSedi, {
        header: true,
        skipEmptyLines: true
      }).data;

      if (!Array.isArray(eventi) || eventi.length === 0) {
        stato.textContent = "Nessun evento in programma.";
        stato.hidden = false;
        return;
      }

      stato.textContent = "";
      stato.hidden = true;

      // Nel CSV id e sede_id arrivano entrambi come testo ("1" === "1")
      const mappaSedi = new Map(
        sedi.map((sede) => [String(sede.id).trim(), sede.nome])
      );

      eventi.forEach((evento) => {
        const chiaveSede = String(evento.sede_id || "").trim();
        const nomeSede = mappaSedi.get(chiaveSede) || "Sede da definire";
        const dataFormattata = formattaData(evento.data);

        const scheda = document.createElement("article");
        scheda.className = "event-card";

        const img = document.createElement("img");
        img.src = evento.immagine;
        img.alt = evento.immagine_alt;
        img.width = 900;
        img.height = 600;

        const corpo = document.createElement("div");
        corpo.className = "event-body";

        const meta = document.createElement("p");
        meta.className = "event-meta";
        meta.textContent = `${dataFormattata} · ${evento.orario} · ${evento.categoria}`;

        const titolo = document.createElement("h3");
        titolo.textContent = evento.titolo;

        const descrizione = document.createElement("p");
        descrizione.textContent = evento.descrizione;

        const luogo = document.createElement("p");
        luogo.className = "event-place";
        luogo.innerHTML = `<strong>Sede:</strong> `;
        luogo.append(document.createTextNode(nomeSede));

        corpo.append(meta, titolo, descrizione, luogo);
        scheda.append(img, corpo);
        griglia.appendChild(scheda);
      });
    } catch (errore) {
      console.error(errore);
      griglia.innerHTML = "";
      stato.textContent = "Il programma non è disponibile. Riprova più tardi.";
      stato.hidden = false;
    }
  }

  caricaProgramma();
});