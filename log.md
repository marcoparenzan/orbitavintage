# Log degli aggiornamenti — Orbita Vintage

Registro delle principali modifiche apportate al sito. Gli aggiornamenti futuri devono essere aggiunti in cima alla sezione **Cronologia**.

## Cronologia

### 3 agosto 2026

#### Interfaccia

- Aggiunto nel footer il link **[Creato con RalfAI](https://github.com/marcoparenzan/RalfAI)** e corretto il riferimento al repository RalfAI nel README.
- Aggiunto nel footer un invito a proporre correzioni, informazioni e nuovi film tramite una [Issue GitHub](https://github.com/marcoparenzan/orbitavintage/issues/new); aggiunto lo stesso riferimento nel README.
- Trasformate le sezioni **Novità**, **In evidenza** e **Il catalogo** della homepage in tre schede, con **Il catalogo** selezionato inizialmente.
- Aggiunta navigazione accessibile tra le schede tramite frecce, `Home` ed `End`; il collegamento “Esplora l'archivio” attiva direttamente il catalogo.
- Resa fissa in alto la barra di navigazione della homepage, con sfondo semitrasparente, blur e bordo, affinché resti accessibile durante lo scorrimento.

#### Manutenzione del catalogo

- Ripristinato **Meteor** con il nuovo collegamento YouTube: <https://www.youtube.com/watch?v=vQNqyjvd1Jg> e inserito in fondo al repository come novità corrente.
- Rimossi perché privati o non più disponibili: Destination Moon e il precedente collegamento di Meteor.
- Rimossi su richiesta: Frankenstein Meets the Space Monster, The Blob, Missile to the Moon, The Brain from Planet Arous, Earth vs. the Flying Saucers, Target Earth e Devil Girl from Mars.
- Aggiornato il catalogo a **42 titoli** e riallineata la selezione dei film in evidenza.
- Creato `docs/CATALOGO.md`, catalogo cronologico consultabile da GitHub con tutti i collegamenti YouTube attivi.

#### Pagina “Il pianeta proibito”

- Creata una pagina editoriale dedicata a **Il pianeta proibito** (*Forbidden Planet*, 1956), il film preferito di Marco Parenzan.
- Aggiunti scheda tecnica, trama senza spoiler, cast, approfondimento e collegamenti a Wikipedia e IMDb.
- Aggiunta la scheda **I Krell**, dedicata alla civiltà scomparsa di Altair IV, alla Grande Macchina, all'educatore plastico e al significato tematico della loro tecnologia.
- Segnalata in modo trasparente l'assenza di un film completo disponibile su YouTube.
- Aggiunta la locandina storica e il collegamento alla scheda IMDb.
- Sostituito il riferimento remoto della locandina con il file locale `src/assets/Forbiddenplanetposter.jpg` e rimosso il precedente wrapper SVG.
- Creata una gallery responsive con le 10 immagini in `src/assets/forbiddenplanet`, lightbox, navigazione, zoom e controlli da tastiera.
- Aggiunto in homepage il collegamento “Il mio film preferito”.

#### Documentazione e repository

- Ampliato il `README.md` con descrizione, funzionalità, architettura, avvio locale, gestione del catalogo, disclaimer e crediti.
- Aggiunto un capitolo sulla realizzazione conversazionale del progetto con RalfAI.
- Aggiunto in alto a destra nella homepage il logo GitHub con collegamento al repository `marcoparenzan/orbitavintage`.
- Creato questo registro degli aggiornamenti.
- Creata la procedura persistente `docs/UPDATE_WORKFLOW.md` per le future importazioni.

#### Funzioni editoriali

- Stabilito che l'ordine fisico dei record in `FilmRepository.js` rappresenta l'ordine di inserimento e che ogni nuovo record va aggiunto in fondo.
- Introdotti i flag logici `isNew` e `featured` e le sezioni **Novità** e **In evidenza**.
- Aggiunti alle schede i collegamenti ai canali YouTube, recuperati tramite oEmbed con fallback al video.
- Inserito il disclaimer sui diritti e sulle finalità gratuite e non commerciali del progetto.

### Prima versione del progetto

- Creato il sito statico responsive **Orbita Vintage** con HTML, JavaScript vanilla e Tailwind CSS via CDN.
- Importato e ripulito il primo gruppo di collegamenti YouTube.
- Implementati ricerca per titolo e interpreti, filtri per decennio e genere e ordinamento per inserimento, anno e titolo.
- Aggiunti anteprime YouTube, player modale, collegamenti a Wikipedia e IMDb e caricamento progressivo.
- Inseriti il nome e i crediti di Marco Parenzan con collegamento LinkedIn.
- Aggiornati titolo e descrizione della homepage.

## Convenzione per i prossimi aggiornamenti

Ogni modifica significativa deve registrare data, titoli aggiunti/sostituiti/rimossi, variazioni editoriali, modifiche funzionali o grafiche, documentazione e nuovo totale dei film quando cambia.

La procedura completa è in [`docs/UPDATE_WORKFLOW.md`](docs/UPDATE_WORKFLOW.md).
