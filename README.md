# Orbita Vintage

> Trasmissioni dal futuro passato.

**Orbita Vintage** è una raccolta gratuita e indipendente di collegamenti a film e contenuti di fantascienza trovati su YouTube: B-movie, invasioni aliene, esplorazioni spaziali, robot, mostri e futuri impossibili.

Il progetto è ideato e curato da [Marco Parenzan](https://www.linkedin.com/in/marcoparenzan/) ed è disponibile nel repository [marcoparenzan/orbitavintage](https://github.com/marcoparenzan/orbitavintage).

## Catalogo dei film

Il repertorio completo, ordinato per anno e consultabile direttamente dal repository, è disponibile nel **[catalogo cronologico con tutti i link YouTube](docs/CATALOGO.md)**.

## Correzioni e proposte

Per ogni correzione, informazione aggiuntiva o proposta di film da pubblicare, è possibile **[aprire una Issue nel repository GitHub](https://github.com/marcoparenzan/orbitavintage/issues/new)**. Quando possibile, indicare titolo, anno e un collegamento YouTube pubblico e funzionante.

## Caratteristiche

- catalogo responsive con schede **Novità**, **In evidenza** e **Il catalogo**;
- ricerca per titolo e interpreti, filtri per decennio e genere;
- ordinamento per inserimento, anno e titolo;
- anteprime YouTube e player modale con collegamento di riserva;
- link al video, al canale YouTube, a Wikipedia e IMDb;
- caricamento progressivo dei risultati;
- pagina editoriale dedicata a [Il pianeta proibito](src/il-pianeta-proibito.html), con dossier e gallery.

## Tecnologie

Il sito non richiede compilazione, package manager o framework:

- HTML5 semantico;
- [Tailwind CSS](https://tailwindcss.com/) tramite Play CDN;
- JavaScript vanilla con moduli ES;
- API oEmbed di YouTube per recuperare nome e link del canale.

Ogni componente JavaScript è isolato in una classe nel proprio file sotto `src/js/`; `src/js/main.js` inizializza l'applicazione.

## Struttura del progetto

```text
orbitavintage/
├── src/
│   ├── index.html
│   ├── il-pianeta-proibito.html
│   ├── assets/
│   └── js/
├── links/__toadd__/
├── docs/
│   ├── CATALOGO.md
│   ├── UPDATE_WORKFLOW.md
│   └── README.md
├── log.md
└── README.md
```

## Avvio locale

I moduli ES devono essere serviti via HTTP, non aperti tramite `file://`.

```bash
cd src
python -m http.server 8000
```

Aprire quindi `http://localhost:8000/`. Non esistono dipendenze da installare né una fase di build.

## Aggiornamento del catalogo

`src/js/FilmRepository.js` conserva l’ordine di inserimento. I nuovi record devono essere aggiunti **sempre in fondo** all’array `rows`.

Per ogni nuovo lotto:

1. verificare URL YouTube e duplicati;
2. ricavare titolo, anno, generi, interpreti e ID video;
3. aggiungere i record in fondo a `rows`;
4. aggiornare `newIds` con il solo lotto corrente;
5. aggiornare eventualmente `featuredIds`;
6. sincronizzare [`docs/CATALOGO.md`](docs/CATALOGO.md) e [`log.md`](log.md);
7. verificare anteprima, player e link esterni.

La procedura completa è in [`docs/UPDATE_WORKFLOW.md`](docs/UPDATE_WORKFLOW.md).

## Come è stato realizzato con RalfAI

Orbita Vintage è stato sviluppato in modo conversazionale con **[RalfAI](https://github.com/marcoparenzan/RalfAI)**, un assistente autonomo per lo sviluppo front-end.

Marco ha definito progressivamente contenuti, stile e flusso editoriale in linguaggio naturale. RalfAI ha esplorato le fonti, realizzato l'app statica, organizzato il codice in classi, costruito il catalogo e implementato ricerca, filtri, player, sezioni editoriali e documentazione.

Il sito non dipende da RalfAI durante l’esecuzione: i file prodotti sono normali sorgenti web leggibili e modificabili manualmente.

## Diritti e finalità

Filmati, marchi, immagini e opere citate appartengono ai rispettivi titolari. Orbita Vintage è un’opera gratuita realizzata da un fan, senza finalità commerciali e per puro intrattenimento.

I video non sono ospitati nel repository: vengono incorporati o collegati da YouTube e possono essere modificati o rimossi dai rispettivi proprietari.

## Autore

Ideato e curato da **[Marco Parenzan](https://www.linkedin.com/in/marcoparenzan/)**.

- [Codice sorgente di Orbita Vintage](https://github.com/marcoparenzan/orbitavintage)
- [Creato con RalfAI](https://github.com/marcoparenzan/RalfAI)
