# Orbita Vintage

> Trasmissioni dal futuro passato.

**Orbita Vintage** è una raccolta gratuita e indipendente di collegamenti a film e contenuti di fantascienza trovati su YouTube: B-movie, invasioni aliene, esplorazioni spaziali, robot, mostri e futuri impossibili.

Il progetto è ideato e curato da [Marco Parenzan](https://www.linkedin.com/in/marcoparenzan/) ed è disponibile nel repository [marcoparenzan/orbitavintage](https://github.com/marcoparenzan/orbitavintage).

## Esplora la raccolta

- **[Catalogo cronologico con tutti i link YouTube](docs/CATALOGO.md)**
- **[Pagina dei canali YouTube](src/canali-youtube.html)**
- **[I preferiti di Marco](src/preferiti.html)**
  - [Il pianeta proibito](src/il-pianeta-proibito.html)
  - [Pattuglia Spaziale / Raumpatrouille Orion](src/raumpatrouille-orion.html)

## Correzioni e proposte

Per ogni correzione, informazione aggiuntiva o proposta di film da pubblicare, è possibile **[aprire una Issue](https://github.com/marcoparenzan/orbitavintage/issues/new)**. Quando possibile, indicare titolo, anno e un collegamento YouTube pubblico e funzionante.

## Caratteristiche

- catalogo responsive con Novità, In evidenza, ricerca, filtri e ordinamenti;
- anteprime YouTube e player modale con collegamento di riserva;
- link a video, canali YouTube, Wikipedia e IMDb;
- pagina dei canali con ricerca e raggruppamento dei film;
- dossier editoriali dei preferiti di Marco;
- pagina di *Pattuglia Spaziale* con le sette puntate e le fonti italiane.

## Tecnologie

Sito statico senza compilazione: HTML5, [Tailwind CSS](https://tailwindcss.com/) via Play CDN e JavaScript vanilla con moduli ES. YouTube oEmbed recupera nome e link dei canali.

## Struttura del progetto

```text
orbitavintage/
├── src/
│   ├── index.html
│   ├── canali-youtube.html
│   ├── preferiti.html
│   ├── il-pianeta-proibito.html
│   ├── raumpatrouille-orion.html
│   ├── assets/
│   └── js/
├── links/__toadd__/
├── docs/
├── log.md
└── README.md
```

## Avvio locale

```bash
cd src
python -m http.server 8000
```

Aprire `http://localhost:8000/`. I moduli ES richiedono HTTP e non devono essere aperti tramite `file://`.

## Aggiornamento del catalogo

`src/js/FilmRepository.js` conserva l’ordine di inserimento: i nuovi record vanno aggiunti **sempre in fondo**. Per ogni lotto verificare URL e duplicati, aggiornare `newIds`, sincronizzare [`docs/CATALOGO.md`](docs/CATALOGO.md) e [`log.md`](log.md), quindi controllare player e link esterni.

La procedura completa è in [`docs/UPDATE_WORKFLOW.md`](docs/UPDATE_WORKFLOW.md).

## Come è stato realizzato con RalfAI

Orbita Vintage è stato sviluppato in modo conversazionale con **[RalfAI](https://github.com/marcoparenzan/RalfAI)**. Marco ha definito contenuti, stile e flusso editoriale in linguaggio naturale; RalfAI ha realizzato l'app statica, organizzato il codice in classi, costruito il catalogo e implementato ricerca, player, pagine editoriali e documentazione.

Il sito non dipende da RalfAI durante l’esecuzione: i file prodotti sono normali sorgenti web modificabili manualmente.

## Diritti e finalità

Filmati, marchi, immagini e opere citate appartengono ai rispettivi titolari. Orbita Vintage è un’opera gratuita realizzata da un fan, senza finalità commerciali e per puro intrattenimento. I video non sono ospitati nel repository.

## Autore

Ideato e curato da **[Marco Parenzan](https://www.linkedin.com/in/marcoparenzan/)**.

- [Codice sorgente](https://github.com/marcoparenzan/orbitavintage)
- [Creato con RalfAI](https://github.com/marcoparenzan/RalfAI)
