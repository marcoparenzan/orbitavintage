# Procedura di aggiornamento del catalogo

Questa checklist è la memoria operativa persistente di Orbita Vintage. Deve essere riletta ogni volta che Marco fornisce nuovi nomi o collegamenti da aggiungere.

## Regole fondamentali

1. **Non riordinare fisicamente `rows`.** La posizione in `src/js/FilmRepository.js` rappresenta l'ordine storico di inserimento.
2. **Aggiungere sempre in fondo.** Anche se un film è più vecchio degli altri, il suo nuovo record va in coda.
3. **Un solo lotto “Novità”.** Quando arriva un nuovo lotto, tutti i precedenti smettono di essere nuovi e `newIds` deve contenere soltanto gli ID appena aggiunti.
4. **Non inventare disponibilità.** Un video privato, rimosso, non incorporabile o dubbio va segnalato e non presentato come funzionante.
5. **Tenere sincronizzati sito e documentazione.** `FilmRepository.js`, `docs/CATALOGO.md` e `log.md` devono descrivere lo stesso catalogo.

## Checklist per ogni nuovo titolo

### 1. Interpretazione e verifica

- Correggere refusi evidenti nei titoli e nei protocolli URL, per esempio `htps://` → `https://`.
- Se viene fornito un URL, estrarre e verificare l'ID YouTube.
- Provare YouTube oEmbed quando possibile per controllare titolo, disponibilità e canale.
- Controllare che l'ID e il titolo non siano già presenti nel repository.
- Controllare separatamente se il proprietario consente l'incorporamento: un link funzionante non garantisce che il player embedded sia autorizzato.
- Se il collegamento non è verificabile automaticamente, dichiararlo senza sostenere che sia sicuramente funzionante.

### 2. Raccolta dei metadati

Per ogni film determinare:

- titolo corretto;
- anno dell'opera;
- uno o più generi coerenti con quelli già usati;
- protagonisti principali;
- ID del video YouTube;
- eventuale scelta manuale `featured`.

I collegamenti YouTube, Wikipedia e IMDb vengono derivati dal repository. Verificare comunque che le ricerche generate siano sensate.

### 3. Aggiornamento di `FilmRepository.js`

- Aggiungere ogni nuovo record **alla fine** dell'array `rows`.
- Non spostare i record esistenti per anno o titolo.
- Sostituire `newIds` con l'insieme degli ID del nuovo lotto.
- Lasciare invariato `featuredIds`, salvo richiesta di Marco o necessità dovuta a una rimozione.
- Se un titolo viene rimosso, cancellarlo anche da `newIds` e `featuredIds`.

Formato corrente del record:

```js
['Titolo', 1956, 'Genere, Altro genere', 'Interprete, Interprete', 'youtubeId']
```

### 4. Aggiornamento del catalogo Markdown

Aggiornare `docs/CATALOGO.md`:

- inserire il titolo nella sezione del decennio corretto;
- mantenere l'ordinamento per anno all'interno del documento;
- aggiungere il link YouTube completo;
- aggiornare data e numero totale dei titoli;
- aggiornare la nota sull'ultimo inserimento, se necessario.

Il catalogo Markdown è cronologico per anno; il repository JavaScript resta invece ordinato per inserimento.

### 5. Aggiornamento del log

Aggiungere in cima alla cronologia di `log.md` data, titoli aggiunti/rimossi/sostituiti, URL corretti, variazioni ai film in evidenza e nuovo totale.

### 6. Controllo tecnico

- Rileggere i file modificati.
- Controllare virgole, parentesi, import/export e ID duplicati.
- Verificare che `newIds` contenga soltanto il lotto corrente.
- Verificare che repository e catalogo Markdown siano sincronizzati.
- Avviare il server statico e controllare homepage, schede, ricerca e player.
- Controllare il player anche sul dominio pubblico: YouTube Error 153 può dipendere dall'assenza del referrer o dalle policy di hosting.
- Non impostare sul sito `Referrer-Policy: no-referrer`; il player usa `strict-origin-when-cross-origin`.
- Conservare sempre il fallback “Apri su YouTube”, perché il proprietario può disabilitare l'incorporamento.

## Rimozione o sostituzione di un video

Quando Marco segnala un video privato o non funzionante:

- se non esiste un'alternativa, rimuovere il titolo dal repository e dal catalogo Markdown;
- se viene fornita un'alternativa, rimuovere il vecchio record e aggiungere il nuovo **in fondo**;
- aggiornare `newIds` se la sostituzione deve essere presentata come novità;
- aggiornare `featuredIds` se conteneva il vecchio ID;
- registrare l'operazione in `log.md`.

## File da controllare sempre

- `src/js/FilmRepository.js`
- `docs/CATALOGO.md`
- `log.md`
- `README.md`, solo quando cambiano struttura, funzioni o istruzioni
- `docs/README.md`, solo quando cambia il flusso operativo
