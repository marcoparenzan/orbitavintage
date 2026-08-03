# Note operative di Orbita Vintage

La descrizione completa del progetto, le istruzioni di avvio, l’architettura e il capitolo sullo sviluppo con RalfAI sono disponibili nel [`README.md` principale](../README.md).

- **[Catalogo cronologico dei film](CATALOGO.md)**
- **[Procedura per aggiornare il catalogo](UPDATE_WORKFLOW.md)**
- **[Log degli aggiornamenti](../log.md)**

## Regola essenziale

`src/js/FilmRepository.js` conserva l'ordine di inserimento: i nuovi record vanno aggiunti **sempre in fondo** a `rows`.

Prima di elaborare nuovi titoli o URL, rileggere e applicare integralmente [`UPDATE_WORKFLOW.md`](UPDATE_WORKFLOW.md). I dati del repository, il catalogo Markdown e il log devono restare sincronizzati.

I link ai canali sono recuperati nel browser tramite il servizio oEmbed di YouTube; se non disponibile, viene usato come fallback il link al video.