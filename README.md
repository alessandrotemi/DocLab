# DocLAB

Macchine per fare tekno, suonarla dal vivo e costruirle attorno il sound system. Ognuna è un singolo file HTML che si apre nel browser, anche offline.

**Sito:** https://doclab.alessandro-temi.com

La libreria è `index.html`. Ogni modifica a questo repo va online da sola.

## Aggiungere un'app

Carica il file `.html` nella cartella principale del repo: la libreria lo trova da sola. Se il nome corrisponde a una scheda già pronta (AcidBox, KF-9, 303Doc, Electribe 3s, Nekron, TeknoRack, ACID LAB, SQ-2, MINDWARP, RAZZIA, E2S VOICE LAB, MixMaster, Mappa Musica, Sound System 3D, Cabinet Designer), quella scheda si attiva. Altrimenti ne nasce una nuova, che legge questi dati dall'`<head>` del file:

```html
<title>Nome dell'app</title>
<meta name="description" content="Una frase su cosa fa.">
<meta name="doclab:category" content="strumenti">
<meta name="doclab:version" content="1.0">
```

Categorie: `strumenti`, `live`, `audio`, `pa`, `altro`. La libreria mostra solo applicazioni: PDF e altri documenti vengono ignorati.

Per mostrare una schermata, carica un'immagine `.png`, `.jpg` o `.webp` con lo stesso nome del file: `303Doc.html` e `303Doc.png`. Quelle delle app già in libreria stanno in `schermate/`.

## Aggiornare un'app

Ricarica il file con lo stesso nome: il sito mostra la versione nuova da solo.

Se un’app cambia nome o ne sostituisce un’altra, aggiungi una riga in `_redirects` così i vecchi link continuano a funzionare. MixMaster, per esempio, prende il posto di MasterCheck e MixStage.

## Passaggio per gli archivi liberi

`functions/media.js` è una piccola funzione di Cloudflare Pages all'indirizzo `/media`. RAZZIA la usa quando un archivio libero (Internet Archive, Freesound, Jamendo, Wikimedia, NASA, Openverse) non permette la lettura diretta dal browser. Accetta solo quegli indirizzi, solo in lettura.
