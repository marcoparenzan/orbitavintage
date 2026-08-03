# Log degli aggiornamenti — Orbita Vintage

Registro delle principali modifiche apportate al sito. Gli aggiornamenti futuri devono essere aggiunti in cima alla sezione **Cronologia**.

## Cronologia

### 3 agosto 2026

#### Interfaccia e player

- Aggiornato il profilo LinkedIn di Marco Parenzan a <https://www.linkedin.com/in/marcoparenzan/> in entrambe le pagine e nel README.
- Completata una revisione responsive per smartphone: navigazioni più compatte, titoli fluidi, tab orizzontali scrollabili nella pagina editoriale, tab homepage leggibili su schermi stretti, dialog limitati all'altezza del viewport e footer adattivo.
- Corretto il player YouTube per mitigare **Error 153**: endpoint embed standard, `referrerpolicy="strict-origin-when-cross-origin"`, parametri dinamici `origin` e `widget_referrer`.
- Aggiunto nel dialog un collegamento di riserva **Apri su YouTube**.
- Aggiunti nel footer i link a RalfAI e alle Issue GitHub.
- Trasformate **Novità**, **In evidenza** e **Il catalogo** in tre schede, con il catalogo selezionato inizialmente.
- Resa fissa in alto la navigazione della homepage.

#### Manutenzione del catalogo

- Ripristinato **Meteor** con il nuovo collegamento YouTube e inserito in fondo come novità corrente.
- Rimossi Destination Moon, il precedente collegamento di Meteor e sette titoli segnalati come non disponibili.
- Aggiornato il catalogo a **42 titoli** e creato `docs/CATALOGO.md`.

#### Pagina “Il pianeta proibito”

- Creata la pagina editoriale dedicata a *Il pianeta proibito* con scheda tecnica, trama, cast e approfondimenti.
- Aggiunta la scheda **I Krell** sulla civiltà di Altair IV.
- Aggiunta la locandina storica locale.
- Creata una gallery responsive con 10 immagini, lightbox, navigazione, zoom e controlli da tastiera.

#### Documentazione e repository

- Ampliato il README con descrizione, architettura, avvio locale, workflow, disclaimer, crediti e capitolo RalfAI.
- Aggiunto il logo GitHub alla homepage.
- Creati questo registro e `docs/UPDATE_WORKFLOW.md`.

#### Funzioni editoriali

- Stabilito che l'ordine fisico in `FilmRepository.js` rappresenta l'ordine di inserimento e che i nuovi record vanno aggiunti in fondo.
- Introdotti i flag `isNew` e `featured`.
- Aggiunti link ai canali YouTube tramite oEmbed e disclaimer sui diritti.

### Prima versione del progetto

- Creato il sito statico responsive con HTML, JavaScript vanilla e Tailwind CSS via CDN.
- Implementati ricerca, filtri, ordinamento, anteprime, player, link Wikipedia/IMDb e caricamento progressivo.
- Inseriti nome e crediti di Marco Parenzan.

## Convenzione per i prossimi aggiornamenti

Ogni modifica significativa deve registrare data, titoli aggiunti/sostituiti/rimossi, variazioni editoriali, modifiche funzionali o grafiche, documentazione e nuovo totale dei film quando cambia.

La procedura completa è in [`docs/UPDATE_WORKFLOW.md`](docs/UPDATE_WORKFLOW.md).
