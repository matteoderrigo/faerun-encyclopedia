# Enciclopedia di Phandalin

Portale enciclopedico per la campagna D&D, realizzato con Astro e pubblicabile gratuitamente tramite GitHub Pages.

## Prima configurazione

1. Crea un repository GitHub pubblico, ad esempio `phandalin-encyclopedia`.
2. Carica il contenuto di questa cartella nel repository.
3. Apri `astro.config.mjs` e sostituisci:
   - `TUO-USERNAME` con il tuo nome utente GitHub.
   - `NOME-REPOSITORY` con il nome esatto del repository.
4. I collegamenti interni usano automaticamente il percorso configurato come `base` in Astro.
5. Aggiungi le immagini nella cartella `public/images/`.
6. Su GitHub vai in **Settings → Pages → Build and deployment** e scegli **GitHub Actions**.
7. Il workflow pubblicherà automaticamente il sito a ogni push sul branch `main`.

## Avvio in locale

Installa Node.js (versione LTS), poi nella cartella del progetto:

```bash
npm install
npm run dev
```

Per verificare la versione pubblicabile:

```bash
npm run build
npm run preview
```

## Aggiungere un NPC

Crea un file Markdown in `src/content/people/`, ad esempio `nuovo-personaggio.md`:

```yaml
---
title: "Nome del personaggio"
role: "Mercante"
summary: "Breve descrizione visibile nell'elenco."
image: "/images/nuovo-personaggio.jpg"
location: "Phandalin"
soundtrackLabel: "Tema del personaggio"
soundtrack: "https://open.spotify.com/embed/track/ID_DEL_BRANO"
---
## Chi è

Scrivi qui le informazioni conosciute dai giocatori.
```

Per Spotify, apri il brano → menu Condividi → Incorpora e copia l'URL `open.spotify.com/embed/...`. Il brano deve essere accessibile secondo le condizioni del servizio e le impostazioni dell'ascoltatore.

## Aggiungere un luogo o un'attività

Crea un file `.md` in `src/content/places/` oppure `src/content/businesses/`. Usa i file di esempio come modello. Le tabelle Markdown diventano tabelle sul sito.

## Sicurezza: segreti del Master

Il repository GitHub Pages gratuito deve essere considerato pubblico. Non inserire mai nel repository segreti, retroscena degli NPC, soluzioni degli enigmi, mappe con trappole non scoperte o materiale riservato al Master. Mantieni questi contenuti in un archivio privato separato.

## Personalizzazione

- Grafica e colori: `src/layouts/BaseLayout.astro`
- Menu: array `nav` in `BaseLayout.astro`
- Pagina iniziale: `src/pages/index.astro`
- Contenuti: cartelle `src/content/`
- Immagini: `public/images/`
