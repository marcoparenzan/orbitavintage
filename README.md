# Orbita Vintage

> Trasmissioni dal futuro passato.

**Orbita Vintage** è una raccolta gratuita e indipendente di collegamenti a film e contenuti di fantascienza trovati su YouTube: B-movie, invasioni aliene, esplorazioni spaziali, robot, mostri e futuri impossibili.

Il progetto è ideato e curato da [Marco Parenzan](https://www.linkedin.com/n/marcoparenzan/) ed è disponibile nel repository [marcoparenzan/orbitavintage](https://github.com/marcoparenzan/orbitavintage).

## Catalogo dei film

Il repertorio completo, ordinato per anno e consultabile direttamente dal repository, è disponibile nel **[catalogo cronologico con tutti i link YouTube](docs/CATALOGO.md)**.

## Correzioni e proposte

Per ogni correzione, informazione aggiuntiva o proposta di film da pubblicare, è possibile **[aprire una Issue nel repository GitHub](https://github.com/marcoparenzan/orbitavintage/issues/new)**.

Quando possibile, indicare il titolo, l'anno e un collegamento YouTube pubblico e funzionante.

## Caratteristiche

- catalogo responsive di film e contenuti sci-fi;
- ricerca per titolo e interpreti;
- filtri per decennio e genere;
- ordinamento per data di inserimento, anno e titolo;
- schede **Novità**, **In evidenza** e **Il catalogo**;
- anteprime ricavate da YouTube;
- riproduzione dei video incorporabili in un player modale;
- collegamento al video e al canale YouTube che lo ha pubblicato;
- collegamenti alle schede Wikipedia e IMDb;
- caricamento progressivo dei risultati;
- pagina editoriale dedicata a [Il pianeta proibito](src/il-pianeta-proibito.html), il film preferito del curatore.

## Tecnologie

Il sito non richiede compilazione, package manager o framework:

- HTML5 semantico;
- [Tailwind CSS](https://tailwindcss.com/) tramite Play CDN;
- JavaScript vanilla con moduli ES;
- API oEmbed di YouTube per recuperare il nome e il link del canale;
- immagini di anteprima fornite da YouTube.

Ogni componente o responsabilità JavaScript è isolato in una classe nel proprio file sotto `src/js/`. `src/js/main.js` crea i servizi e collega i componenti alla pagina.

## Struttura del progetto

```text
orbitavintage/
├── src/
│   ├── index.html                  # homepage e catalogo
│   ├── il-pianeta-proibito.html   # dossier editoriale
│   └── js/                         # componenti JavaScript
├── links/
│   └── __toadd__/                  # collegamenti da elaborare
├── docs/
│   ├── CATALOGO.md                 # elenco cronologico e link ai film
│   ├── UPDATE_WORKFLOW.md          # procedura di aggiornamento
│   └── README.md                   # note operative
├── log.md                          # cronologia delle modifiche
└── README.md
```

## Avvio locale

I moduli ES non devono essere caricati aprendo `index.html` con `file://`. Servire invece la cartella `src/` con un server HTTP statico.

```bash
cd src
python -m http.server 8000
```

Aprire quindi `http://localhost:8000/`. Non esistono dipendenze da installare né una fase di build.

## Aggiornamento del catalogo

`src/js/FilmRepository.js` conserva l’ordine cronologico di inserimento. I nuovi record devono essere aggiunti **sempre in fondo** all’array `rows`.

Per ogni nuovo lotto proveniente da `links/__toadd__/`:

1. verificare il collegamento YouTube ed evitare duplicati;
2. ricavare titolo, anno, generi, interpreti e ID del video;
3. aggiungere il record in fondo a `rows`;
4. aggiornare `newIds`, affinché soltanto l’ultimo lotto abbia `isNew: true`;
5. aggiornare facoltativamente `featuredIds`;
6. aggiornare [`docs/CATALOGO.md`](docs/CATALOGO.md), mantenendo l'elenco ordinato per anno;
7. aggiornare [`log.md`](log.md);
8. verificare anteprima, player, Wikipedia, IMDb e canale YouTube.

La procedura completa è disponibile in [`docs/UPDATE_WORKFLOW.md`](docs/UPDATE_WORKFLOW.md).

## Come è stato realizzato con RalfAI

Orbita Vintage è stato sviluppato in modo conversazionale con **[RalfAI](https://github.com/marcoparenzan/RalfAI)**, un assistente autonomo per lo sviluppo front-end.

Marco ha definito progressivamente contenuti, stile e flusso editoriale attraverso richieste in linguaggio naturale. RalfAI ha quindi:

1. esplorato i file e i collegamenti disponibili senza modificare le fonti originali;
2. trasformato l’idea in un’applicazione statica con HTML, Tailwind CSS e JavaScript vanilla;
3. organizzato la logica in piccole classi indipendenti;
4. costruito il repository dei film e i metadati necessari;
5. implementato ricerca, filtri, ordinamento, player, novità e titoli in evidenza;
6. aggiunto progressivamente crediti, disclaimer, link ai canali e pagine editoriali;
7. riletto i file generati e avviato un server statico per ogni anteprima.

Il risultato non dipende da RalfAI durante l’esecuzione: tutti i file prodotti sono normali sorgenti web, leggibili e modificabili manualmente. RalfAI è stato lo strumento usato per progettare, implementare e rifinire il sito, non una dipendenza dell’applicazione.

## Diritti e finalità

Filmati, marchi, immagini e opere citate appartengono ai rispettivi titolari dei diritti. Orbita Vintage è un’opera gratuita realizzata da un fan, senza finalità commerciali e per puro intrattenimento.

I video non sono ospitati nel repository: vengono incorporati o collegati da YouTube e possono essere modificati o rimossi dai rispettivi proprietari. La presenza di un link non implica la proprietà o l’approvazione del contenuto da parte di Orbita Vintage.

## Autore

Ideato e curato da **[Marco Parenzan](https://www.linkedin.com/n/marcoparenzan/)**.

Codice sorgente: **[github.com/marcoparenzan/orbitavintage](https://github.com/marcoparenzan/orbitavintage)**.

**[Creato con RalfAI](https://github.com/marcoparenzan/RalfAI).**
