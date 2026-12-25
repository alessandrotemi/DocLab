# DocLAB

Macchine per fare tekno, suonarla dal vivo e costruirle attorno il sound system. Ognuna è un singolo file HTML che si apre nel browser.

**Sito:** https://alessandrotemi.github.io/DocLab/

## Aggiungere un'app

Carica il file `.html` nella cartella principale del repo: la libreria lo trova da sola. Se il nome corrisponde a una scheda già pronta (AcidBox, KF-9, 303Doc, Electribe 3s, Nekron, TeknoRack, MasterCheck, MixStage, Stack 3D, Cabinet Designer), quella scheda si attiva. Altrimenti ne nasce una nuova, che legge questi dati dall'`<head>` del file:

```html
<title>Nome dell'app</title>
<meta name="description" content="Una frase su cosa fa.">
<meta name="doclab:category" content="strumenti">
<meta name="doclab:version" content="1.0">
```

Categorie: `strumenti`, `live`, `audio`, `pa`, `altro`.

Per mostrare una schermata, carica un'immagine `.png`, `.jpg` o `.webp` con lo stesso nome del file: `303Doc.html` e `303Doc.png`.
