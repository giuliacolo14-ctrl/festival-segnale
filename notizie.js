document.addEventListener("DOMContentLoaded", () => {
  const boxNotizie = document.getElementById("contenuto-notizie");
  if (!boxNotizie) return;

  const URL_NOTIZIE = "https://docs.google.com/spreadsheets/d/e/2PACX-1vRBfR5U4JA7VPC7WW6yl10nUCjTeoo3slOc3C0n6cNhuHSiBoExqssAZxJY56n8XFoJ1K43OaCXsiYb/pub?gid=535163218&single=true&output=csv";

  function formattaDataNotizia(testoData) {
    if (!testoData) return null;
    const dataObj = new Date(testoData);
    if (Number.isNaN(dataObj.getTime())) return null;
    return dataObj.toLocaleDateString("it-IT", {
      day: "numeric",
      month: "long",
      year: "numeric"
    });
  }

  async function caricaNotizie() {
    try {
      const risposta = await fetch(URL_NOTIZIE);
      if (!risposta.ok) {
        throw new Error("Errore nel caricamento delle notizie.");
      }

      const testoCSV = await risposta.text();
      if (testoCSV.trim().startsWith("<!DOCTYPE")) {
        throw new Error("Il collegamento notizie non è pubblicato in CSV.");
      }

      const righe = Papa.parse(testoCSV, {
        header: true,
        skipEmptyLines: true
      }).data;

      const valide = righe
        .map((riga) => ({
          titolo: (riga.titolo || "").trim(),
          link: (riga.link || "").trim(),
          dataItaliano: formattaDataNotizia((riga.data || "").trim())
        }))
        .filter((n) => n.titolo && n.link && n.dataItaliano)
        .slice(0, 5);

      if (valide.length === 0) {
        throw new Error("Nessuna notizia valida disponibile.");
      }

      const lista = document.createElement("ul");
      lista.className = "venue-addresses";

      valide.forEach((notizia) => {
        const voce = document.createElement("li");

        const collegamento = document.createElement("a");
        collegamento.href = notizia.link;
        collegamento.target = "_blank";
        collegamento.rel = "noopener noreferrer";
        collegamento.textContent = notizia.titolo;

        const dataSpan = document.createElement("span");
        dataSpan.className = "event-place";
        dataSpan.textContent = ` — ${notizia.dataItaliano}`;

        voce.append(collegamento, dataSpan);
        lista.appendChild(voce);
      });

      const fonte = document.createElement("p");
      fonte.className = "event-place";
      fonte.innerHTML = `Notizie dal feed RSS di <a href="https://www.ansa.it/piemonte/" target="_blank" rel="noopener noreferrer">ANSA Piemonte</a>. I contenuti appartengono ad ANSA.`;

      boxNotizie.innerHTML = "";
      boxNotizie.append(lista, fonte);
    } catch (errore) {
      console.error(errore);
      boxNotizie.textContent = "Notizie da Torino al momento non disponibili.";
    }
  }

  caricaNotizie();
});