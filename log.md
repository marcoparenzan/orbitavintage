# Log degli aggiornamenti — Orbita Vintage

Registro delle principali modifiche apportate al sito. Gli aggiornamenti futuri devono essere aggiunti in cima alla sezione **Cronologia**.

## Cronologia

### 4 agosto 2026

#### Identità e collegamenti

- Aggiunto in testa alle pagine il collegamento responsive **marcoparenzan.it** verso `https://www.marcoparenzan.it`.
- Aggiornati i crediti nel footer: il nome **Marco Parenzan** ora rimanda al sito personale anziché a LinkedIn.
- Centralizzata la gestione di questi riferimenti nella classe `MarcoParenzanLink`.

### 3 agosto 2026

#### Interfaccia e pagine editoriali

- Creato il menu desktop **I preferiti di Marco** e una pagina indice responsive per mobile.
- Aggiunto **Pattuglia Spaziale / Raumpatrouille Orion (1966)** ai preferiti, con pagina dedicata e tutte le sette puntate.
- Verificati tramite il feed pubblico del canale `@zorzimNZ` gli ID diretti di tutte le puntate a colori con audio italiano; aggiunta la playlist completa `PL2w70Djl1hbRg-8coDUBDNv8Y_5vv2VzW`.
- Creata la pagina **Canali YouTube**, che raggruppa i titoli per publisher tramite oEmbed.
- Aggiornato il profilo LinkedIn e completata una revisione responsive per smartphone.
- Mitigato YouTube Error 153 e aggiunto il fallback **Apri su YouTube**.
- Aggiunti riferimenti a RalfAI e alle Issue GitHub.
- Organizzate Novità, In evidenza e Catalogo in schede; resa fissa la navigazione.

#### Manutenzione del catalogo

- Ripristinato **Meteor** con il nuovo collegamento e inserito in fondo come novità.
- Rimossi i video segnalati come privati o non disponibili.
- Aggiornato il catalogo a **42 titoli** e creato `docs/CATALOGO.md`.

#### Pagina “Il pianeta proibito”

- Creata la pagina con scheda tecnica, trama, cast, approfondimento sui Krell, locandina locale e gallery di 10 immagini con zoom.

#### Documentazione

- Aggiornati README, log e workflow; aggiunti documenti su catalogo, canali e puntate di Orion.

### Prima versione del progetto

- Creato il sito statico responsive con HTML, JavaScript vanilla e Tailwind CSS via CDN.
- Implementati ricerca, filtri, ordinamento, anteprime, player, link Wikipedia/IMDb e caricamento progressivo.
- Inseriti nome e crediti di Marco Parenzan.

## Convenzione per i prossimi aggiornamenti

Ogni modifica significativa deve registrare data, titoli aggiunti/sostituiti/rimossi, variazioni editoriali, modifiche funzionali o grafiche, documentazione e nuovo totale dei film quando cambia.

La procedura completa è in [`docs/UPDATE_WORKFLOW.md`](docs/UPDATE_WORKFLOW.md).
