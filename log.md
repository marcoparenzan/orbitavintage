# Log degli aggiornamenti — Orbita Vintage

Registro delle principali modifiche apportate al sito. Gli aggiornamenti futuri devono essere aggiunti in cima alla sezione **Cronologia**.

## Cronologia

### 8 agosto 2026 — secondo aggiornamento

#### Nuova copia italiana di un film esistente

- Verificato tramite YouTube oEmbed il video pubblico e incorporabile **La morte viene dallo spazio** (1958), pubblicato dal canale **Hollywood Cinex**: `https://www.youtube.com/watch?v=yc8AjjOQ_3E`.
- Identificato come titolo italiano di **The Day the Sky Exploded**, già presente nel catalogo: la vecchia copia è stata sostituita senza creare un duplicato.
- Il record aggiornato è stato inserito in fondo al repository con titolo italiano.
- Su richiesta, il precedente ID marcato Novità (`k801osUdBxI`) è stato conservato e il nuovo ID è stato aggiunto: la sezione Novità contiene ora entrambi.
- Il totale resta di **58 titoli**.

### 8 agosto 2026

#### Verifica di due collegamenti non validi

- Normalizzati i domini e i percorsi dei due URL ricevuti, ricavando i candidati `https://www.youtube.com/watch?v=oatidpzLWI` e `https://www.youtube.com/watch?v=ACCdklsU4`.
- Rimosso dal primo URL il contesto di playlist, non necessario per il catalogo.
- Entrambi i candidati sono incompleti: gli ID forniti contengono rispettivamente 10 e 9 caratteri anziché i consueti 11 di un video YouTube.
- YouTube oEmbed restituisce `400 Bad Request` per entrambi; nessun film è stato aggiunto e il catalogo resta a **58 titoli**.
- Il lotto “Novità” precedente rimane invariato.

### 6 agosto 2026 — secondo aggiornamento

#### Nuovo video dal canale Kutsokon Film

- Corretto il dominio ricevuto da `youtube.co` a `youtube.com`.
- Verificato tramite YouTube oEmbed il video pubblico e incorporabile `https://www.youtube.com/watch?v=k801osUdBxI`, pubblicato da **Kutsokon Film**.
- Il titolo promozionale del video non dichiara il titolo originale, l'anno preciso o gli interpreti; per evitare attribuzioni arbitrarie è stato catalogato come **Film cult di fantascienza degli anni '50**, con metadati non identificati.
- Il record è stato aggiunto in fondo ed è l'unica **Novità** del lotto corrente.
- Catalogo aggiornato da **57 a 58 titoli**.

### 6 agosto 2026

#### Importazione dal file `newfilms`

- Letti 18 URL, corrispondenti a 16 ID YouTube unici; rimossi due duplicati interni al file.
- Aggiunti 10 titoli: **Gamera vs. Guiron** (1969), **Superargo and the Faceless Giants** (1968), **Adventures of Captain Marvel** (1941), **Fire Maidens from Outer Space** (1956), **Cyborg 2087** (1966), **Buck Rogers** (1939), **Mission Mars** (1968), **Earth vs. the Flying Saucers** (1956), **Captain Video: Master of the Stratosphere** (1951) e **Destination Moon** (1950).
- Sostituite le copie di **Rocketship X-M**, **Battle of the Worlds** e **The Phantom** con i nuovi video; i record sono stati spostati in fondo nel rispetto dell'ordine d'inserimento.
- Non catalogati tre link non pertinenti come film completi: **The Chantays — Pipeline** (brano musicale), **Batman Chapter 1** (singolo capitolo di un serial già presente integralmente) e **William Powell — Classic Film Marathon** (raccolta non identificata come singolo film sci-fi).
- Tutti i 13 record aggiunti o aggiornati costituiscono l'unico lotto **Novità**.
- Catalogo aggiornato da **47 a 57 titoli**.

### 5 agosto 2026 — secondo aggiornamento

#### Nuovi serial e sostituzione video

- Sostituito il precedente video di **Kronos** (1957) con la nuova copia restaurata `https://www.youtube.com/watch?v=G2TyAvCx_8s`; il record aggiornato è stato spostato in fondo.
- Aggiunto **Secret Agent X-9** (1945): `https://www.youtube.com/watch?v=fhyMqb8ahlM`.
- Aggiunto **The Green Hornet** (1940): `https://www.youtube.com/watch?v=8Hy6iFOwBes`.
- Aggiunto **The Phantom** (1943): `https://www.youtube.com/watch?v=UJBAO42VPak`.
- Verificato **Flight to Mars** (`iqYpk5zGUxk`): era già presente con lo stesso ID, quindi non è stato duplicato.
- Normalizzati cinque URL con refusi nei domini o nei percorsi e rimossi i timestamp non necessari.
- Impostati come **Novità** Kronos e i tre serial del lotto corrente.
- Catalogo aggiornato da **44 a 47 titoli**: tre nuovi contenuti, una sostituzione e un duplicato ignorato.

### 5 agosto 2026

#### Nuovo lotto di film

- Aggiunto **Voyage to the Planet of Prehistoric Women** (1968): `https://www.youtube.com/watch?v=GaTrckJ0jBU`.
- Sostituito il precedente video di **Project Moonbase** (1953) con `https://www.youtube.com/watch?v=i0PH4O6RcA8`; il record aggiornato è stato spostato in fondo secondo la convenzione sull'ordine di inserimento.
- Aggiunto **The Alpha Incident** (1978): `https://www.youtube.com/watch?v=8P63B6SpWZo`.
- Corretti i tre URL malformati o non sicuri ricevuti (`https:/`, `http://` e `youtube.comwatch`).
- Non inserito l'ID `UEJmIqs5OY`: YouTube oEmbed restituisce `400 Bad Request`, quindi il film non è identificabile né verificabile come video pubblico.
- Impostati come **Novità** soltanto i tre record verificati del lotto corrente.
- Catalogo aggiornato da **42 a 44 titoli** (due nuovi film e una sostituzione).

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
