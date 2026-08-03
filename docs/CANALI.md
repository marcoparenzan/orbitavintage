# Canali YouTube — Orbita Vintage

La pagina web [`canali-youtube.html`](../src/canali-youtube.html) costruisce dinamicamente l'elenco dei canali associati ai film del catalogo.

Per ogni video usa il servizio oEmbed di YouTube per recuperare:

- nome del canale;
- URL del canale;
- film del catalogo pubblicati da quel canale.

La pagina consente ricerca per canale o titolo e ordinamento alfabetico o per numero di film. Se oEmbed non risponde, mantiene il collegamento diretto al video senza inventare il nome del publisher.

> L'elenco dipende dalla disponibilità corrente di YouTube: video rimossi, privati o limitati possono non restituire i dati del canale.