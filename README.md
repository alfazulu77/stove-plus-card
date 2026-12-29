# Stove+ card

![Stove+](images/icon.png)

[![HACS Custom](https://img.shields.io/badge/HACS-Custom-41BDF5.svg)](https://hacs.xyz)
![Home Assistant](https://img.shields.io/badge/Home%20Assistant-2024.10%2B-03a9f4)
![Versione](https://img.shields.io/badge/versione-1.7.0-orange)
![License](https://img.shields.io/badge/license-MIT-green)

**🇮🇹 [Italiano](#-italiano) · 🇬🇧 [English](#-english)**

**📖 [Guida completa a tutte le funzioni](https://github.com/alfazulu77/stove-plus-card/blob/main/GUIDA.md) · [Full user guide](https://github.com/alfazulu77/stove-plus-card/blob/main/GUIDE.md)**

![Stove+ card](images/preview.png)

---

## 🇮🇹 Italiano

Una card per **Home Assistant** che disegna la tua stufa: fiamma animata dietro il vetro, temperatura sul display, sensori al loro posto e comandi che si aprono toccando la stufa. Funziona con le stufe **a pellet, a legna e a gas** che hanno un'entità `climate` (o `water_heater`), oppure anche solo un interruttore e qualche sensore.

### Cosa fa

- 🔥 **Fiamma viva**: segue lo stato (accensione, lavoro, spegnimento, allarme) e la potenza. Si ferma quando la card non è visibile.
- 👆 **Tocca la stufa**: display → temperatura e programmi; vetro → potenza, eco e crono; griglia → ventola; tubo → stato e sensori.
- 🌡️ **Sensori al posto giusto**: ambiente sul display, fumi vicino al tubo, ventola accanto alla griglia, potenza sotto il vetro.
- 🔍 **Riconosce da sola le entità** dello stesso dispositivo. Puoi sempre indicarle a mano.
- 📱 **Telefono e tablet**: comandi sotto la stufa sugli schermi stretti, di fianco su quelli larghi (da 540 px).
- 📅 **Programmazione**: scegli orari, giorni, temperatura e potenza; la card crea una vera **automazione** di Home Assistant. Mostra anche le automazioni che usano già la stufa e puoi attivarle o disattivarle.
- 🪵 **Livello del pellet**: stima quanto ne resta e quante ore dura. Quando sta per finire ti avvisa; quando lo carichi, nel disegno si apre la botola e un sacco versa il pellet.
- 🧹 **Pulizia e cenere**: dalle ore di accensione e dalla potenza stima la cenere nel cassetto, avvisa quando è ora di pulire e intanto sporca vetro e braciere nel disegno. Quando segni la pulizia si apre lo sportello, l'aspirapolvere toglie la cenere e lo straccio pulisce il vetro.
- 🌡️ **Termometri a piacere**: aggiungi quanti sensori vuoi (esterno, camere…) con nome, icona, umidità e posizione: in un riquadro, come etichetta o sulla stufa.
- 🏷️ **Marca e modello** scritti sulla stufa, con stile, carattere e colore a scelta.
- 🔒 **Conferma** prima di accendere o spegnere.
- 🎨 **Tante personalizzazioni**, tutte dall'editor visuale: forma, colori, vetro, maniglia, combustibile, fiamma, display, sfondo, decorazione natalizia…
- 🌐 Italiano e inglese.

![Finestra dei comandi](images/window.png)
![Programmazione](images/schedule.png)
![Stili](images/styles.png)

### Installazione con HACS

1. **HACS** → **⋮** → **Repository personalizzati**.
2. Incolla `https://github.com/alfazulu77/stove-plus-card`, categoria **Dashboard**, **Aggiungi**.
3. Cerca **Stove+ card** e premi **Scarica**.
4. Ricarica la pagina (nell'app: chiudila e riaprila).

HACS aggiunge da solo la risorsa `/hacsfiles/stove-plus-card/stove-plus-card.js`.

### Installazione manuale

1. Scarica [`stove-plus-card.js`](https://github.com/alfazulu77/stove-plus-card/raw/main/stove-plus-card.js).
2. Copialo nella cartella `www` dentro la configurazione di Home Assistant: `/config/www/stove-plus-card.js`. Se `www` non esiste, creala e riavvia Home Assistant.
3. **Impostazioni → Plance → ⋮ → Risorse → Aggiungi risorsa** (serve la *Modalità avanzata* nel profilo):
   - URL: `/local/stove-plus-card.js`
   - Tipo: **Modulo JavaScript**
4. Ricarica la pagina.

Quando aggiorni il file, cambia l'URL in `/local/stove-plus-card.js?v=2` (poi `?v=3`…), altrimenti resta in memoria la versione vecchia.

> Usa **un solo** metodo: con entrambi la card viene caricata due volte.

### Uso

```yaml
type: custom:stove-plus-card
entity: climate.la_mia_stufa
```

Come si usa ogni funzione: **[guida completa](https://github.com/alfazulu77/stove-plus-card/blob/main/GUIDA.md)**.

### Personalizzare dall'editor visuale

1. Apri la plancia e tocca la **matita** in alto a destra.
2. Tocca **Modifica** sulla card.
3. Se vedi il codice YAML, tocca **Mostra editor visuale** in basso a sinistra.
4. Apri una sezione, cambia le opzioni (l'anteprima si aggiorna subito) e premi **Salva**.

| Sezione | Cosa si cambia |
|---|---|
| **Aspetto** | forma, finitura, colori, vetro, maniglia, sfondo, decorazione, dimensione |
| **Marca e modello** | testo, stile, carattere, colore, grandezza |
| **Colori dei singoli pezzi** | maniglia, cornice, griglia, tubo, interno |
| **Fiamma e animazioni** | combustibile, colore e altezza della fiamma, animazioni |
| **Display** | colore, numero principale, decimali |
| **Comandi e disposizione** | verticale o orizzontale, comandi, conferme, mostra il riquadro Potenza, programmazione |
| **Livello del pellet** | mostra il livello, animazione del sacco |
| **Pulizia e cenere** | mostra la pulizia, animazione, quanto si sporcano vetro e braciere |
| **Termometri e altri sensori** | sensori a piacere con nome, icona, umidità e posizione |
| **Entità** | entità della stufa, se non vengono riconosciute da sole |

### Pulizia e cenere

Un amministratore apre la scheda **Pulizia** e tocca **Attiva il calcolo della cenere**. La card crea in Home Assistant quattro aiutanti e un'automazione, che ogni 10 minuti aggiunge il pellet bruciato: il conteggio va avanti anche con la plancia chiusa ed è uguale su tutti i dispositivi.

- **Calcolo**: ore × consumo alla potenza in uso × % di cenere, confrontato con capienza del cassetto × peso di un litro di cenere.
- **Dati modificabili**: consumo minimo e massimo, % di cenere, capienza, peso della cenere, soglia, giorni massimi, ora del promemoria e telefoni da avvisare.
- **Ho pulito**: azzera il conteggio. Se indichi quanto era pieno davvero il cassetto, le stime successive si correggono.

I valori iniziali sono indicativi: usa quelli del manuale della tua stufa e del sacco di pellet. È una stima, non sostituisce il controllo del cassetto e del braciere.

## 🇬🇧 English

A **Home Assistant** card that draws your stove: animated flame behind the glass, temperature on the display, sensors where they belong and controls that open when you touch the stove. It works with **pellet, wood and gas** stoves that have a `climate` (or `water_heater`) entity, or even just a switch and a few sensors.

- 🔥 **Live flame** that follows the status and the power level, paused when the card is not visible.
- 👆 **Touch the stove**: display → temperature and presets; glass → power, eco, schedule; grille → fan; pipe → status and sensors.
- 🔍 **Detects sibling entities** of the same device; you can always set them by hand.
- 📱 **Phone and tablet**: controls below on narrow cards, beside on wide ones (540 px and up).
- 📅 **Schedules**: pick times, days, temperature and power; the card creates a real Home Assistant **automation**. It also lists the automations that already use the stove, with a switch for each.
- 🪵 **Pellet level**: estimates how much is left and for how many hours. When it runs low you get an alert; when you refill it, the drawing opens its lid and a bag pours pellets in.
- 🧹 **Cleaning and ash**: estimates the ash in the drawer from running hours and power, alerts you when it is time to clean and dirties the drawn glass and fire chamber meanwhile. When you record a cleaning the door opens, a vacuum removes the ash and a cloth wipes the glass.
- 🌡️ **Add any thermometer**: as many sensors as you like (outdoor, bedrooms…) with name, icon, humidity and position: tile, small label or on the stove.
- 🏷️ **Brand and model** written on the stove, with your style, font and colour.
- 🔒 **Confirmation** before turning on or off.
- 🎨 **Many options**, all in the visual editor. Italian and English.

### Install with HACS

HACS → ⋮ → Custom repositories → `https://github.com/alfazulu77/stove-plus-card`, category **Dashboard**. Download **Stove+ card** and reload the page. HACS adds the resource `/hacsfiles/stove-plus-card/stove-plus-card.js` by itself.

### Manual install

1. Download [`stove-plus-card.js`](https://github.com/alfazulu77/stove-plus-card/raw/main/stove-plus-card.js) and copy it to `/config/www/stove-plus-card.js` (create `www` if missing, then restart Home Assistant).
2. **Settings → Dashboards → ⋮ → Resources → Add resource**: URL `/local/stove-plus-card.js`, type **JavaScript module**.
3. Reload the page. After each update change the URL to `/local/stove-plus-card.js?v=2`, `?v=3`… Use only one of the two methods.

How to use every feature: **[full guide](https://github.com/alfazulu77/stove-plus-card/blob/main/GUIDE.md)**.

### Customise with the visual editor

1. Open the dashboard and tap the **pencil** at the top right.
2. Tap **Edit** on the card.
3. If you see YAML code, tap **Show visual editor** at the bottom left.
4. Open a section, change the options (the preview updates at once) and press **Save**.

| Section | What you can change |
|---|---|
| **Appearance** | shape, finish, colours, window, handle, background, decoration, size |
| **Brand and model** | text, style, font, colour, size |
| **Colours of single parts** | handle, frame, grille, pipe, fire chamber |
| **Flame and animations** | fuel, flame colour and height, animations |
| **Display** | colour, main number, decimals |
| **Controls and layout** | vertical or horizontal, controls, confirmations, show the Power box, schedules |
| **Pellet level** | show the level, bag animation |
| **Cleaning and ash** | show cleaning, animation, how dirty glass and fire chamber get |
| **Thermometers and other sensors** | any sensor with name, icon, humidity and position |
| **Entities** | stove entities, if not detected automatically |

---

### Cleaning and ash

An administrator opens the **Cleaning** tab and taps **Turn on the ash estimate**. The card creates four helpers and one automation in Home Assistant. Every 10 minutes the automation adds the pellets burned, so counting goes on with the dashboard closed. You can change consumption, ash percentage, drawer capacity, ash weight, alert threshold, maximum days, reminder time and phones. Tap **I cleaned it** to reset; telling the card how full the drawer really was corrects the next estimates. Starting values are indicative: use those in your stove manual. It is an estimate and does not replace checking the drawer and burn pot.

---

## Opzioni / Options

| Opzione / Option | Valori / Values | Predefinito / Default |
|---|---|---|
| `entity` | `climate.*`, `water_heater.*` | |
| `name` | testo / text | |
| `brand`, `model` | testo / text | |
| `brand_style`, `brand_font` | `plain` `plate` `engraved`, `sans` `serif` `script` | `plain`, `sans` |
| `brand_size`, `brand_color` | 7–22, colore / colour | `13` |
| `language` | `auto` `it` `en` | `auto` |
| `shape` | `round` `slim` `square` `classic` | `round` |
| `finish` | `slots` `smooth` `tiles` | `slots` |
| `color` | `black` `anthracite` `grey` `white` `ivory` `red` `brown` `green` `blue` `stone` `custom` (+ `custom_color: '#336699'`) | `black` |
| `front_color` | `same` o un colore / or a colour (+ `custom_front_color`) | `same` |
| `front_style` | `auto` `steel` `glass` | `auto` |
| `top_color` | `same` o un colore / or a colour (+ `custom_top_color`) | `same` |
| `handle_color` `frame_color` `grille_color` `pipe_color` `glass_color` | colore / colour | |
| `window_shape` | `tall` `wide` `arch` | `tall` |
| `handle` | `right` `left` `knob` `none` | `right` |
| `show_pipe` | `true` `false` | `true` |
| `background` | `dark` `transparent` `room` `theme` `custom` (+ `custom_background`: CSS) | `dark` |
| `decoration` | `none` `auto` (8/12 → 6/1) `christmas` | `none` |
| `scale` | 50–100 | `100` |
| `fuel` | `pellet` `wood` `gas` | `pellet` |
| `flame_color` | `natural` `blue` `green` `purple` | `natural` |
| `flame_mode` | `real` `always` `never` | `real` |
| `flame_size`, `flame_speed` | 50–130, 40–180 | `100` |
| `animations` | `full` `light` `off` (anche per singolo dispositivo dalla finestra Info / also per device, in the Info window) | `full` |
| `sparks` `show_heat` `show_smoke` `glow` | `true` `false` | `true` |
| `display_color` | `amber` `white` `cyan` `green` `red` | `amber` |
| `display_main` | `room` `target` | `room` |
| `decimals`, `show_status` | 0–1, `true`/`false` | `1`, `true` |
| `layout` | `auto` `vertical` `horizontal` | `auto` |
| `controls` | `full` `compact` `none` | `full` |
| `accent_color` | `'#ff8a3d'` | |
| `step` `min_temp` `max_temp` | numeri / numbers | dalla stufa / from the stove |
| `confirm`, `show_badges`, `show_power`, `show_schedule`, `show_cleaning`, `show_pellet`, `pour_animation`, `clean_animation` | `true` `false` | `true` |
| `dirt_level` | 0–150 (0 = sempre pulita / always clean) | `100` |
| `autodetect` | `true` `false` | `true` |
| `power` `status` `power_level` `fan` `eco` `chrono` `room_temperature` `target_temperature` `smoke_temperature` `smoke_fan` `water_temperature` `pellet_level` `pump` | entità / entity (`false` = nascondi / hide) | auto |
| `extra` | elenco / list: `entity`, `name`, `icon`, `humidity`, `place` (`tile` `chip` `stove`) | |
| `extra_title` | testo / text | |
| `states` | stati personalizzati / custom status mapping | |

I colori si scrivono come `'#336699'` o `[51, 102, 153]`. Per creare i programmi serve un utente amministratore. / Colours can be `'#336699'` or `[51, 102, 153]`. Creating schedules requires an administrator.

### Esempio completo / Full example

```yaml
type: custom:stove-plus-card
entity: climate.stove
name: Stufa
color: white
front_color: black
window_shape: arch
status: sensor.stove_action
power_level: number.stove_power_level
extra:
  - entity: sensor.outdoor_temperature
    humidity: sensor.outdoor_humidity
    name: Esterno
    place: tile
  - sensor.stove_total_hours
  - entity: sensor.pellet_bags
    name: Sacchi
    icon: mdi:sack
# Se la stufa usa stati particolari / If your stove uses unusual status values:
# off, ignition, heating, idle, cooling, cleaning, error, offline
states:
  ignition: ['2', 'FASE 1']
  heating: ['5']
```

La stufa non è riconosciuta bene? Apri una segnalazione con l'elenco delle entità e dei loro stati. / Your stove is not detected properly? Open an issue with its entities and states.

## Sicurezza / Safety

La card invia solo i comandi della tua integrazione e non sostituisce i controlli sulla stufa. / The card only sends your integration's commands and does not replace checks on the stove.

Progetto indipendente, non collegato ai produttori di stufe. Licenza MIT. / Independent project, not affiliated with any stove manufacturer. MIT licence.

## Funziona con / Works with

**Italiano.** Queste card si integrano tra loro. Ognuna funziona anche da sola.

| Card | Cosa aggiunge |
|---|---|
| [Home3D Dashboard](https://github.com/alfazulu77/Home3D-Dashboard) | la casa in una schermata: apre la stanza in 3D e le card di stufa, tende e stampanti |
| [Home3D](https://github.com/alfazulu77/Home3D) | la casa in 3D: toccando stufa, tenda o stampante si apre la sua card |
| [Tenda+ / Awning+](https://github.com/alfazulu77/awning-plus-card) | la tenda da sole, con meteo e automazioni |
| [Tapparella+ / Shutter+](https://github.com/alfazulu77/shutter-plus-card) | la tapparella elettrica, con automazioni e comandi per tutte |
| [Stampa3D+ / Printer3D+](https://github.com/alfazulu77/bambulab-printer3d-card) | le stampanti Bambu Lab con AMS e accessori |

Non serve configurare nulla: **Home3D Dashboard** e **Home3D** trovano questa card nelle tue plance e la aprono con le sue impostazioni, comprese quelle fatte dall'editor. Puoi anche metterle tutte nella stessa vista.

**English.** These cards work together. Each one also works on its own.

| Card | What it adds |
|---|---|
| [Home3D Dashboard](https://github.com/alfazulu77/Home3D-Dashboard) | your house on one screen: opens rooms in 3D and the stove, awning and printer cards |
| [Home3D](https://github.com/alfazulu77/Home3D) | your house in 3D: tap the stove, awning or printer to open its card |
| [Tenda+ / Awning+](https://github.com/alfazulu77/awning-plus-card) | your awning, with weather and automations |
| [Tapparella+ / Shutter+](https://github.com/alfazulu77/shutter-plus-card) | your roller shutters, with automations and group controls |
| [Stampa3D+ / Printer3D+](https://github.com/alfazulu77/bambulab-printer3d-card) | Bambu Lab printers with AMS and accessories |

Nothing to set up: **Home3D Dashboard** and **Home3D** find this card in your dashboards and open it with its own settings, including those made in the visual editor. You can also place them all in the same view.

## Versioni / Changelog

La versione installata si legge in fondo alla scheda **Info** della card. / The installed version is shown at the bottom of the **Info** tab.

- **1.7.0** – quando segni la pulizia: sportello, aspirapolvere e straccio; il sacco versa il pellet quando premi «Ho caricato» / door, vacuum and cloth when you record a cleaning; the bag pours when you tap “I refilled it”
- **1.6.0** – livello del pellet: stima, avviso e sacco che riempie il serbatoio / pellet level: estimate, alert and a bag that fills the hopper
- **1.5.0** – pulizia programmata: stima della cenere, avviso, vetro e braciere che si sporcano / scheduled cleaning: ash estimate, alert, glass and fire chamber that get dirty
- **1.4.1** – su telefono e tablet la card non sparisce più con «Errore di configurazione» / no more “Configuration error” on phones and tablets
- **1.4.0** – opzione per nascondere il riquadro Potenza / option to hide the Power box
- **1.3.0** – animazioni complete, ridotte o spente, anche per singolo dispositivo / full, reduced or no animations, also per device
- **1.2.0** – termometri e sensori a piacere, con umidità / any thermometer or sensor, with humidity
- **1.1.0** – programmazione, marca e modello, forma slanciata, nuovi colori / schedules, brand and model, slim shape, new colours
- **1.0.0** – prima versione / first version
