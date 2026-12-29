/*! Stove+ card per Home Assistant / for Home Assistant — https://github.com/alfazulu77/stove-plus-card — MIT */
(() => {
'use strict';
const CARD_VERSION = '1.7.0';

/* ───────────── Testi / Texts ───────────── */
const TXT = {
  it: {
    desc: 'La tua stufa, con fiamma animata, display e comandi toccabili',
    off: 'Spenta', ignition: 'Accensione', heating: 'In funzione', idle: 'In attesa', cooling: 'Spegnimento', cleaning: 'Pulizia', error: 'Allarme', offline: 'Non collegata',
    temp: 'Temperatura', flame: 'Fiamma', air: 'Aria', info: 'Info', room: 'Ambiente', target: 'Impostata', setTo: 'Imposta',
    power: 'Potenza', fan: 'Ventola', eco: 'Eco', chrono: 'Crono', auto: 'Auto', smoke: 'Fumi', smokeFan: 'Aspiratore', water: 'Acqua', pellet: 'Pellet', status: 'Stato', pump: 'Pompa',
    turnOn: 'Accendi', turnOff: 'Spegni', askOn: 'Vuoi accendere la stufa?', askOff: 'Vuoi spegnere la stufa?', askOnNote: 'Controlla che il braciere sia pulito, lo sportello chiuso e che nessuno stia lavorando sulla stufa.', cancel: 'Annulla', close: 'Chiudi', preset: 'Programma', noCtl: 'La tua integrazione non mette a disposizione questo comando.', noEntity: 'Scegli l’entità della stufa nelle impostazioni della card.', notFound: 'Entità non trovata', failed: 'Comando non riuscito', details: 'Tocca una voce per i dettagli e lo storico.',
    aFull: 'Complete', aLight: 'Ridotte', aOff: 'Spente', aAuto: 'Predefinite', aTitle: 'Animazioni su questo dispositivo', aNote: 'Vale solo per il dispositivo che stai usando. Se il tablet rallenta, scegli Ridotte o Spente.', sensors: 'Termometri e sensori', sched: 'Orari', schedule: 'Programmazione', add: 'Aggiungi programma', edit: 'Modifica programma', newS: 'Nuovo programma', onAt: 'Accendi alle', offAt: 'Spegni alle', days: 'Giorni', every: 'tutti i giorni', setT: 'Imposta la temperatura', setP: 'Potenza', keep: 'Non cambiare', cold: 'Accendi solo se in casa è più freddo della temperatura scelta', save: 'Salva', del: 'Elimina', askDel: 'Vuoi eliminare questo programma?', delNote: 'Verrà cancellata anche l’automazione in Home Assistant.', none: 'Nessun programma o automazione per la stufa.', admin: 'Solo un utente amministratore può creare o modificare i programmi.', own: 'Programmi della stufa', others: 'Altre automazioni che usano la stufa', schedNote: 'Ogni programma è un’automazione vera: la trovi anche in Impostazioni → Automazioni.', safe: 'La stufa si accenderà da sola all’ora scelta: braciere pulito, sportello chiuso e pellet nel serbatoio.', chronoOn: 'Il crono interno della stufa è attivo: potrebbe accenderla o spegnerla in altri orari.', needOne: 'Scegli almeno un orario e un giorno.', sameT: 'Accensione e spegnimento non possono avere la stessa ora.', custom: 'Questa automazione è stata modificata a mano: aprila in Home Assistant.', open: 'Apri', desc2: 'Creata da Stove+ card', active: 'attivi',
    clean: 'Pulizia', cAct: 'Attiva il calcolo della cenere', cIntro: 'La card conta le ore di accensione e la potenza, stima la cenere nel cassetto e ti avvisa quando è ora di pulire. Il conteggio continua anche con la plancia chiusa.', cNow: 'È ora di pulire la stufa', cFull: 'Cassetto della cenere', cAsh: 'Cenere stimata', cPel: 'Pellet bruciato', cHrs: 'Ore di accensione', cLast: 'Ultima pulizia', cToday: 'oggi', cAgo: n => n === 1 ? 'ieri' : n + ' giorni fa', cIn: (d, h) => (d === null ? '' : d < 1 ? 'Da pulire entro un giorno' : `Da pulire tra circa ${d} ${d === 1 ? 'giorno' : 'giorni'}`) + (d === null ? `Da pulire dopo circa ${h} ore accesa` : ` · ${h} ore accesa`), cDone: 'Ho pulito', cSet: 'Dati per il calcolo', cAsk: 'Hai pulito la stufa?', cAskN: 'Quanto era pieno davvero il cassetto? La risposta corregge le prossime stime.', cAsk0: 'Il conteggio riparte da zero.', cOver: 'Oltre', cDunno: 'Non lo so', cHot: 'La stufa non risulta spenta. Pulisci solo a stufa spenta e fredda.', cSafe: 'Pulisci solo a stufa spenta e fredda. Metti la cenere in un contenitore di metallo chiuso: può nascondere braci.', cPause: 'Conteggio in pausa: l’automazione è disattivata.', cGone: 'Manca l’automazione del conteggio: apri i dati per il calcolo e salva.', cAdm: 'Solo un amministratore può cambiare questi dati.', cEst: (k, h1, h2) => `Con questi dati il cassetto si riempie con circa ${k} kg di pellet: da ${h2} ore a potenza massima a ${h1} ore a potenza minima.`, cBad: 'Controlla questo valore', cPhones: 'Telefoni da avvisare', cNoPh: 'Nessun telefono con l’app di Home Assistant. L’avviso comparirà nelle notifiche di Home Assistant.', cSec: ['Consumo della stufa', 'Cenere e cassetto', 'Avviso'],
    cf: { a: ['Consumo a potenza minima', 'kg/h'], b: ['Consumo a potenza massima', 'kg/h'], p: ['Cenere del pellet (sul sacco)', '%'], l: ['Capienza del cassetto', 'litri'], d: ['Peso di un litro di cenere', 'g'], k: ['Correzione dalle pulizie', '×'], now: ['Quanto è pieno adesso', '%'], w: ['Avvisa quando è pieno al', '%'], g: ['Avvisa comunque dopo (0 = mai)', 'giorni'], at: ['Ora del promemoria', ''] }, cTip: 'Capienza: lunghezza × larghezza × altezza in cm, diviso 1000.',
    nT: 'è ora di pulire la stufa', nM: ['Cassetto della cenere pieno al', 'di cenere', 'ore di accensione', 'kg di pellet', 'Ultima pulizia', 'giorni fa'], nD: 'Conta il pellet bruciato e avvisa quando il cassetto della cenere è pieno. Creata da Stove+ card: si modifica dalla scheda Pulizia.', nA: 'cenere e pulizia', hN: ['pellet dalla pulizia', 'ore dalla pulizia', 'dati per la cenere', 'ultima pulizia'],
    tabT: 'Temp.', tk: 'Pellet', tAct: 'Attiva il livello del pellet', tIntro: 'La card stima quanto pellet resta nel serbatoio dalle ore di accensione e dalla potenza, e ti avvisa prima che finisca. Il conteggio continua anche con la plancia chiusa.', tTank: 'Pellet nel serbatoio', tLow: 'Pellet quasi finito', tEmpty: 'Pellet finito', tSig: 'La stufa segnala che il pellet sta finendo', tLeft: 'Pellet rimasto', tDur: 'Durata alla potenza attuale', tDurM: 'Durata a potenza media', tFor: h => `Dura ancora circa ${h} ${h === '1' ? 'ora' : 'ore'} accesa`, tLast: 'Dura meno di un’ora', tNext: 'Per riempirlo servono', tSacks: 'sacchi', tDone: 'Ho caricato', tAsk: 'Hai caricato il pellet?', tAskR: 'Quanto ne restava davvero prima di caricare?', tAskRn: 'Facoltativo: corregge le prossime stime.', tAskA: 'Quanto ne hai messo?', tNone: 'Niente', tHalf: '½ sacco', tOne: '1 sacco', tFull: 'Pieno', tSafe: 'Segui il manuale della stufa. Se è accesa non appoggiare il sacco sulle parti calde, e richiudi bene la botola.', tEst: (h1, h2) => `Con questi dati un serbatoio pieno dura da ${h2} ore a potenza massima a ${h1} ore a potenza minima.`, tSec: ['Consumo della stufa', 'Serbatoio e sacco', 'Avviso'],
    tf: { a: ['Consumo a potenza minima', 'kg/h'], b: ['Consumo a potenza massima', 'kg/h'], k: ['Correzione dai caricamenti', '×'], c: ['Capienza del serbatoio', 'kg'], s: ['Peso di un sacco', 'kg'], now: ['Quanto è pieno adesso', '%'], w: ['Avvisa quando resta il', '%'] }, tN: ['pellet in esaurimento', 'Nel serbatoio resta circa il', 'ore alla potenza attuale', 'Ho riempito il serbatoio', 'livello del pellet'], tD: 'Conta il pellet rimasto nel serbatoio e avvisa prima che finisca. Creata da Stove+ card: si modifica dalla scheda Pellet.', tH: ['pellet nel serbatoio', 'dati per il pellet'],
    st: { off: 'Spenta', check: 'Controllo iniziale', clean_all: 'Pulizia braciere', loading: 'Carico pellet', waiting: 'Attesa fiamma', ignition: 'Accensione', stabilization: 'Stabilizzazione', heating: 'In funzione', stopping: 'Spegnimento', idle: 'In attesa', low_pellet: 'Pellet in esaurimento', end_pellet: 'Pellet finito', anti_freeze: 'Antigelo', error_ignition_failed: 'Mancata accensione', error_cover_open: 'Coperchio aperto', error_no_pellet: 'Pellet finito', error_flame_stop: 'Fiamma spenta', not_connected: 'Non collegata' }
  },
  en: {
    desc: 'Your stove, with animated flame, display and touch controls',
    off: 'Off', ignition: 'Starting', heating: 'Heating', idle: 'Standby', cooling: 'Shutting down', cleaning: 'Cleaning', error: 'Alarm', offline: 'Not connected',
    temp: 'Temperature', flame: 'Flame', air: 'Air', info: 'Info', room: 'Room', target: 'Target', setTo: 'Set to',
    power: 'Power', fan: 'Fan', eco: 'Eco', chrono: 'Schedule', auto: 'Auto', smoke: 'Flue gas', smokeFan: 'Exhaust fan', water: 'Water', pellet: 'Pellets', status: 'Status', pump: 'Pump',
    turnOn: 'Turn on', turnOff: 'Turn off', askOn: 'Turn the stove on?', askOff: 'Turn the stove off?', askOnNote: 'Check that the burn pot is clean, the door is closed and nobody is working on the stove.', cancel: 'Cancel', close: 'Close', preset: 'Preset', noCtl: 'Your integration does not provide this control.', noEntity: 'Choose the stove entity in the card settings.', notFound: 'Entity not found', failed: 'Command failed', details: 'Tap an item for details and history.',
    aFull: 'Full', aLight: 'Reduced', aOff: 'Off', aAuto: 'Default', aTitle: 'Animations on this device', aNote: 'Only applies to the device you are using. If the tablet slows down, choose Reduced or Off.', sensors: 'Thermometers and sensors', sched: 'Times', schedule: 'Schedule', add: 'Add schedule', edit: 'Edit schedule', newS: 'New schedule', onAt: 'Turn on at', offAt: 'Turn off at', days: 'Days', every: 'every day', setT: 'Set the temperature', setP: 'Power', keep: 'Leave as is', cold: 'Turn on only if the room is colder than the chosen temperature', save: 'Save', del: 'Delete', askDel: 'Delete this schedule?', delNote: 'The Home Assistant automation will be deleted too.', none: 'No schedules or automations for the stove.', admin: 'Only an administrator can create or change schedules.', own: 'Stove schedules', others: 'Other automations using the stove', schedNote: 'Every schedule is a real automation: you also find it in Settings → Automations.', safe: 'The stove will start by itself at the chosen time: clean burn pot, door closed and pellets in the hopper.', chronoOn: 'The stove’s own schedule mode is on: it may start or stop the stove at other times.', needOne: 'Choose at least one time and one day.', sameT: 'On and off times cannot be the same.', custom: 'This automation was edited by hand: open it in Home Assistant.', open: 'Open', desc2: 'Created by Stove+ card', active: 'active',
    clean: 'Cleaning', cAct: 'Turn on the ash estimate', cIntro: 'The card counts running hours and power, estimates the ash in the drawer and tells you when to clean. Counting goes on with the dashboard closed.', cNow: 'Time to clean the stove', cFull: 'Ash drawer', cAsh: 'Estimated ash', cPel: 'Pellets burned', cHrs: 'Running hours', cLast: 'Last cleaning', cToday: 'today', cAgo: n => n === 1 ? 'yesterday' : n + ' days ago', cIn: (d, h) => (d === null ? '' : d < 1 ? 'Clean within a day' : `Clean in about ${d} ${d === 1 ? 'day' : 'days'}`) + (d === null ? `Clean after about ${h} running hours` : ` · ${h} running hours`), cDone: 'I cleaned it', cSet: 'Estimate settings', cAsk: 'Did you clean the stove?', cAskN: 'How full was the drawer really? Your answer corrects the next estimates.', cAsk0: 'Counting starts again from zero.', cOver: 'Over', cDunno: 'Not sure', cHot: 'The stove does not appear to be off. Clean it only when off and cold.', cSafe: 'Clean only when the stove is off and cold. Put the ash in a closed metal container: it can hide embers.', cPause: 'Counting is paused: the automation is off.', cGone: 'The counting automation is missing: open the estimate settings and save.', cAdm: 'Only an administrator can change these values.', cEst: (k, h1, h2) => `With these values the drawer fills after about ${k} kg of pellets: from ${h2} hours at full power to ${h1} hours at minimum power.`, cBad: 'Check this value', cPhones: 'Phones to notify', cNoPh: 'No phone with the Home Assistant app. The alert will appear in Home Assistant notifications.', cSec: ['Stove consumption', 'Ash and drawer', 'Alert'],
    cf: { a: ['Use at minimum power', 'kg/h'], b: ['Use at full power', 'kg/h'], p: ['Pellet ash (on the bag)', '%'], l: ['Drawer capacity', 'litres'], d: ['Weight of one litre of ash', 'g'], k: ['Correction from cleanings', '×'], now: ['How full it is now', '%'], w: ['Alert when full at', '%'], g: ['Alert anyway after (0 = never)', 'days'], at: ['Reminder time', ''] }, cTip: 'Capacity: length × width × height in cm, divided by 1000.',
    nT: 'time to clean the stove', nM: ['Ash drawer full at', 'of ash', 'running hours', 'kg of pellets', 'Last cleaning', 'days ago'], nD: 'Counts the pellets burned and alerts when the ash drawer is full. Created by Stove+ card: edit it from the Cleaning tab.', nA: 'ash and cleaning', hN: ['pellets since cleaning', 'hours since cleaning', 'ash settings', 'last cleaning'],
    tabT: 'Temp.', tk: 'Pellets', tAct: 'Turn on the pellet level', tIntro: 'The card estimates the pellets left in the hopper from running hours and power, and alerts you before they run out. Counting goes on with the dashboard closed.', tTank: 'Pellets in the hopper', tLow: 'Pellets running low', tEmpty: 'Out of pellets', tSig: 'The stove reports low pellets', tLeft: 'Pellets left', tDur: 'Time left at current power', tDurM: 'Time left at medium power', tFor: h => `About ${h} running ${h === '1' ? 'hour' : 'hours'} left`, tLast: 'Less than an hour left', tNext: 'To fill it up', tSacks: 'bags', tDone: 'I refilled it', tAsk: 'Did you load pellets?', tAskR: 'How much was really left before loading?', tAskRn: 'Optional: corrects the next estimates.', tAskA: 'How much did you add?', tNone: 'None', tHalf: '½ bag', tOne: '1 bag', tFull: 'Full', tSafe: 'Follow your stove manual. If it is running, keep the bag off hot parts, and close the lid properly.', tEst: (h1, h2) => `With these values a full hopper lasts from ${h2} hours at full power to ${h1} hours at minimum power.`, tSec: ['Stove consumption', 'Hopper and bag', 'Alert'],
    tf: { a: ['Use at minimum power', 'kg/h'], b: ['Use at full power', 'kg/h'], k: ['Correction from refills', '×'], c: ['Hopper capacity', 'kg'], s: ['Weight of one bag', 'kg'], now: ['How full it is now', '%'], w: ['Alert when this much is left', '%'] }, tN: ['pellets running low', 'Left in the hopper: about', 'hours at current power', 'I filled the hopper', 'pellet level'], tD: 'Counts the pellets left in the hopper and alerts before they run out. Created by Stove+ card: edit it from the Pellets tab.', tH: ['pellets in the hopper', 'pellet settings'],
    st: { off: 'Off', check: 'Self check', clean_all: 'Cleaning burn pot', loading: 'Loading pellets', waiting: 'Waiting for flame', ignition: 'Ignition', stabilization: 'Stabilising', heating: 'Heating', stopping: 'Shutting down', idle: 'Standby', low_pellet: 'Low pellets', end_pellet: 'Out of pellets', anti_freeze: 'Anti-freeze', error_ignition_failed: 'Ignition failed', error_cover_open: 'Lid open', error_no_pellet: 'Out of pellets', error_flame_stop: 'Flame lost', not_connected: 'Not connected' }
  }
};
const LBL = {
  it: { entity: 'Stufa (termostato)', name: 'Nome', language: 'Lingua', _look: 'Aspetto', _fire: 'Fiamma e animazioni', _disp: 'Display', _ctl: 'Comandi e disposizione', _ent: 'Entità (vuote = riconosciute da sole)',
    shape: 'Forma', front_style: 'Tipo di frontale', color: 'Colore rivestimento', custom_color: 'Colore personalizzato', front_color: 'Colore frontale', custom_front_color: 'Frontale personalizzato', finish: 'Finitura', window_shape: 'Forma del vetro', handle: 'Maniglia', show_pipe: 'Mostra tubo fumi', top_color: 'Colore del piano superiore', custom_top_color: 'Piano personalizzato', handle_color: 'Colore maniglia', frame_color: 'Colore cornice del vetro', grille_color: 'Colore griglia', pipe_color: 'Colore tubo', glass_color: 'Colore interno camera', brand: 'Marca', model: 'Modello', brand_style: 'Stile della scritta', brand_font: 'Carattere', brand_size: 'Grandezza scritta', brand_color: 'Colore scritta', _brand: 'Marca e modello', _parts: 'Colori dei singoli pezzi', show_schedule: 'Mostra la programmazione', show_power: 'Mostra il riquadro Potenza', background: 'Sfondo', custom_background: 'Sfondo personalizzato (CSS)', decoration: 'Decorazione',
    fuel: 'Combustibile', flame_color: 'Colore fiamma', flame_size: 'Altezza fiamma', flame_speed: 'Velocità fiamma', flame_mode: 'Fiamma visibile', sparks: 'Scintille', show_heat: 'Aria calda animata', show_smoke: 'Fumo dal tubo', glow: 'Bagliore sulla stanza', animations: 'Animazioni',
    display_color: 'Colore del display', display_main: 'Numero principale', show_status: 'Mostra lo stato', decimals: 'Decimali', scale: 'Dimensione stufa',
    layout: 'Disposizione', controls: 'Comandi', step: 'Passo temperatura', min_temp: 'Temperatura minima', max_temp: 'Temperatura massima', confirm: 'Chiedi conferma', show_badges: 'Etichette sulla stufa', accent_color: 'Colore dei comandi',
    power: 'Accensione', status: 'Stato', power_level: 'Potenza', fan: 'Ventola', eco: 'Modalità eco', chrono: 'Modalità crono', room_temperature: 'Temperatura ambiente', target_temperature: 'Temperatura impostata', smoke_temperature: 'Temperatura fumi', smoke_fan: 'Giri aspiratore', water_temperature: 'Temperatura acqua', pellet_level: 'Livello pellet', pump: 'Pompa', _extra: 'Termometri e altri sensori', extra: 'Aggiungi termometri, sensori o altre entità', extra_title: 'Titolo del riquadro', x_entity: 'Entità', x_name: 'Nome', x_icon: 'Icona', x_humidity: 'Umidità dello stesso termometro (facoltativa)', x_place: 'Dove mostrarla', autodetect: 'Riconosci le entità da sola', _clean: 'Pulizia e cenere', _pel: 'Livello del pellet', show_pellet: 'Mostra il livello del pellet', pour_animation: 'Animazione del sacco quando carichi', show_cleaning: 'Mostra la pulizia', clean_animation: 'Animazione quando hai pulito', dirt_level: 'Quanto si sporcano vetro e braciere' },
  en: { entity: 'Stove (climate)', name: 'Name', language: 'Language', _look: 'Appearance', _fire: 'Flame and animations', _disp: 'Display', _ctl: 'Controls and layout', _ent: 'Entities (empty = detected automatically)',
    shape: 'Shape', front_style: 'Front type', color: 'Cladding colour', custom_color: 'Custom colour', front_color: 'Front colour', custom_front_color: 'Custom front', finish: 'Finish', window_shape: 'Window shape', handle: 'Handle', show_pipe: 'Show flue pipe', top_color: 'Top colour', custom_top_color: 'Custom top', handle_color: 'Handle colour', frame_color: 'Window frame colour', grille_color: 'Grille colour', pipe_color: 'Pipe colour', glass_color: 'Fire chamber colour', brand: 'Brand', model: 'Model', brand_style: 'Text style', brand_font: 'Font', brand_size: 'Text size', brand_color: 'Text colour', _brand: 'Brand and model', _parts: 'Colours of single parts', show_schedule: 'Show schedules', show_power: 'Show the Power box', background: 'Background', custom_background: 'Custom background (CSS)', decoration: 'Decoration',
    fuel: 'Fuel', flame_color: 'Flame colour', flame_size: 'Flame height', flame_speed: 'Flame speed', flame_mode: 'Show flame', sparks: 'Sparks', show_heat: 'Animated warm air', show_smoke: 'Smoke from the pipe', glow: 'Glow on the room', animations: 'Animations',
    display_color: 'Display colour', display_main: 'Main number', show_status: 'Show status', decimals: 'Decimals', scale: 'Stove size',
    layout: 'Layout', controls: 'Controls', step: 'Temperature step', min_temp: 'Minimum temperature', max_temp: 'Maximum temperature', confirm: 'Ask for confirmation', show_badges: 'Labels on the stove', accent_color: 'Controls colour',
    power: 'On/off', status: 'Status', power_level: 'Power level', fan: 'Fan', eco: 'Eco mode', chrono: 'Schedule mode', room_temperature: 'Room temperature', target_temperature: 'Target temperature', smoke_temperature: 'Flue gas temperature', smoke_fan: 'Exhaust fan speed', water_temperature: 'Water temperature', pellet_level: 'Pellet level', pump: 'Pump', _extra: 'Thermometers and other sensors', extra: 'Add thermometers, sensors or other entities', extra_title: 'Box title', x_entity: 'Entity', x_name: 'Name', x_icon: 'Icon', x_humidity: 'Humidity of the same thermometer (optional)', x_place: 'Where to show it', autodetect: 'Detect entities automatically', _clean: 'Cleaning and ash', _pel: 'Pellet level', show_pellet: 'Show the pellet level', pour_animation: 'Bag animation when you refill', show_cleaning: 'Show cleaning', clean_animation: 'Animation when you have cleaned', dirt_level: 'How dirty glass and fire chamber get' }
};
const OPT = {
  it: { round: 'Tonda', slim: 'Tonda slanciata', steel: 'Acciaio', glass: 'Vetro lucido', knob: 'Pomello', square: 'Squadrata', classic: 'Classica con piedini', black: 'Nero', anthracite: 'Antracite', grey: 'Grigio', white: 'Bianco', ivory: 'Avorio', red: 'Bordeaux', brown: 'Marrone', green: 'Verde', blue: 'Blu', stone: 'Pietra', custom: 'Personalizzato', same: 'Come il rivestimento', slots: 'Fessure', smooth: 'Liscia', tiles: 'Piastrelle', tall: 'Verticale', wide: 'Largo', arch: 'Ad arco', right: 'Destra', left: 'Sinistra', none: 'Nessuno', transparent: 'Trasparente', dark: 'Scuro', room: 'Stanza', theme: 'Tema di Home Assistant', auto: 'Automatico', christmas: 'Natale', pellet: 'Pellet', wood: 'Legna', gas: 'Gas', natural: 'Naturale', purple: 'Viola', real: 'Segue la stufa', always: 'Sempre', never: 'Mai', amber: 'Ambra', cyan: 'Azzurro', target: 'Impostata', full: 'Completi', compact: 'Compatti', vertical: 'Verticale', horizontal: 'Orizzontale', it: 'Italiano', en: 'English', light: 'Ridotte', off: 'Spente', tile: 'Riquadro', chip: 'Etichetta piccola', stove: 'Sulla stufa', plain: 'Semplice', plate: 'Targhetta', engraved: 'Incisa', sans: 'Moderno', serif: 'Classico', script: 'Corsivo' },
  en: { round: 'Round', slim: 'Slim round', steel: 'Steel', glass: 'Glossy glass', knob: 'Knob', square: 'Square', classic: 'Classic with feet', black: 'Black', anthracite: 'Anthracite', grey: 'Grey', white: 'White', ivory: 'Ivory', red: 'Burgundy', brown: 'Brown', green: 'Green', blue: 'Blue', stone: 'Stone', custom: 'Custom', same: 'Same as cladding', slots: 'Slots', smooth: 'Smooth', tiles: 'Tiles', tall: 'Tall', wide: 'Wide', arch: 'Arch', right: 'Right', left: 'Left', none: 'None', transparent: 'Transparent', dark: 'Dark', room: 'Room', theme: 'Home Assistant theme', auto: 'Automatic', christmas: 'Christmas', pellet: 'Pellets', wood: 'Wood', gas: 'Gas', natural: 'Natural', purple: 'Purple', real: 'Follows the stove', always: 'Always', never: 'Never', amber: 'Amber', cyan: 'Light blue', target: 'Target', full: 'Full', compact: 'Compact', vertical: 'Vertical', horizontal: 'Horizontal', it: 'Italiano', en: 'English', light: 'Reduced', off: 'Off', tile: 'Tile', chip: 'Small label', stove: 'On the stove', plain: 'Plain', plate: 'Plate', engraved: 'Engraved', sans: 'Modern', serif: 'Classic', script: 'Script' }
};
const DEF = {
  language: 'auto', autodetect: true, shape: 'round', color: 'black', front_color: 'same', top_color: 'same', front_style: 'auto', brand_style: 'plain', brand_font: 'sans', brand_size: 13, show_schedule: true, show_power: true, show_cleaning: true, dirt_level: 100, clean_animation: true, show_pellet: true, pour_animation: true, finish: 'slots', window_shape: 'tall', handle: 'right', show_pipe: true, brand: '', background: 'dark', decoration: 'none',
  fuel: 'pellet', flame_color: 'natural', flame_size: 100, flame_speed: 100, flame_mode: 'real', sparks: true, show_heat: true, show_smoke: true, glow: true, animations: 'full',
  display_color: 'amber', display_main: 'room', show_status: true, decimals: 1, scale: 100,
  layout: 'auto', controls: 'full', confirm: true, show_badges: true
};
const COLORS = { black: '#1b1c1f', anthracite: '#3a3d42', grey: '#85898f', white: '#f4f4f1', ivory: '#ddd0b4', red: '#6f1620', brown: '#5a3a28', green: '#2f4a3b', blue: '#24405f', stone: '#8b9490' };
const FLAMES = {
  natural: ['255,244,190', '255,205,80', '255,140,30', '225,70,15', '120,25,10'],
  blue: ['235,250,255', '150,215,255', '70,150,255', '35,80,220', '20,30,110'],
  green: ['245,255,225', '190,255,140', '80,220,90', '25,150,60', '10,70,35'],
  purple: ['255,235,255', '235,170,255', '180,90,255', '115,40,200', '55,20,100']
};
const DISP = { amber: '#ffb030', white: '#f3f7ff', cyan: '#57d6ff', green: '#6dff8f', red: '#ff5548' };

/* ───────────── Utilità / Helpers ───────────── */
const esc = t => String(t ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const BAD = ['unknown', 'unavailable', 'none', ''];
const live = e => !!e && !BAD.includes(String(e.state).toLowerCase());
const num = v => { const n = parseFloat(v); return Number.isFinite(n) ? n : null; };
const dom = id => String(id).split('.')[0];
const hex = c => Array.isArray(c) && c.length === 3 ? '#' + c.map(n => clamp(Math.round(+n) || 0, 0, 255).toString(16).padStart(2, '0')).join('') : /^#[0-9a-f]{6}$/i.test(c || '') ? c : null;
const pick = (key, custom, dflt) => key === 'custom' ? hex(custom) || dflt : COLORS[key] || dflt;
function mix(a, b, t) {
  const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), x = p(a), y = p(b);
  return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join('');
}
const lum = h => (parseInt(h.slice(1, 3), 16) * 3 + parseInt(h.slice(3, 5), 16) * 6 + parseInt(h.slice(5, 7), 16)) / 2550;

/* Fase della stufa a partire da qualsiasi testo di stato / Stove phase from any status text */
const PHASES = [
  ['offline', /not_?connected|disconnect|offline|non collegat|no.?conn/],
  ['error', /error|alarm|allarm|fail|fault|no_pellet|end_pellet|cover_open|flame_stop|errore|anomal|guasto|blocc/],
  ['off', /^(off|spent[ao]|switched.?off|turned.?off|eteint|éteint|aus|0)$/],
  ['cooling', /stopping|cool|extinguish|shut|turning.?off|spegn|raffred|final|burn.?off/],
  ['cleaning', /clean|puliz|nettoy/],
  ['ignition', /ignit|start|light|accen|check|loading|carico|preheat|pre.?heat|waiting|stabil|firing.?up|warm|allum/],
  ['idle', /idle|stand.?by|pause|paus|attesa|anti.?freeze|wait|eco.?stop/],
  ['heating', /heat|work|burn|run|firing|modul|lavor|funzion|power|on|low_pellet/]
];
function phaseOf(text) {
  const t = String(text ?? '').trim().toLowerCase();
  if (!t || BAD.includes(t) || /^(no|nessun)[ _]?(error|alarm|allarme|errore)?$/.test(t)) return null;
  for (const [p, re] of PHASES) if (re.test(t)) return p;
  return null;
}
/* Riconoscimento automatico delle entità dello stesso dispositivo / Auto detection of sibling entities */
const ROLES = {
  power: { d: ['switch'], re: [/(^|_)(is_on|on_?off|power|accensione|stove|stufa)$/] },
  eco: { d: ['switch'], re: [/eco/] },
  chrono: { d: ['switch'], re: [/chrono|crono|timer|schedul|program/] },
  status: { d: ['sensor'], re: [/(^|_)(action|azione)$/, /(^|_)(status|stato|stove_state|burner_status|state|phase|fase)$/, /status|stato(?!_wifi)|\bstate/] },
  power_level: { d: ['number', 'select', 'input_number', 'input_select', 'sensor'], re: [/power_level|heating_power|livello_potenza|niveau_de_puissance/, /power|potenza|puissance/] },
  smoke_temperature: { d: ['sensor'], re: [/(smoke|flue|exhaust|fum|combustion|chimney).*(temp|gas)|temp.*(smoke|flue|fum|exhaust)/] },
  smoke_fan: { d: ['sensor'], re: [/(fan|speed|rpm|ventil|vitesse).*(smoke|exh|fum)|(smoke|exh|fum).*(fan|speed|rpm|ventil)/] },
  fan: { d: ['select', 'number', 'fan', 'input_number', 'input_select'], re: [/speed_fan_1|fan_1|fan_speed_1/, /fan|ventil|ventol|room_air/] },
  water_temperature: { d: ['sensor'], re: [/(water|acqua|boiler|eau).*temp|temp.*(water|acqua|eau)/] },
  pellet_level: { d: ['sensor'], re: [/(pellet|fuel|hopper|tank|serbatoio).*(level|livello|percent|remain|quant)|fuel_level|pellet_level/] },
  pump: { d: ['binary_sensor'], re: [/pump|pompa/] }
};
const SKIP = /wifi|rssi|signal|consum|cost|energy|service|manut|version|smoke_temp_set/;
function detect(hass, cfg) {
  const out = {};
  if (cfg.autodetect !== false && cfg.entity) {
    const reg = hass.entities || {}, me = reg[cfg.entity], base = cfg.entity.split('.')[1];
    const ids = Object.keys(hass.states).filter(id => id !== cfg.entity && !SKIP.test(id) && ((me && me.device_id && reg[id] && reg[id].device_id === me.device_id) || id.split('.')[1].startsWith(base + '_')));
    const used = new Set();
    for (const role in ROLES) {
      const { d, re } = ROLES[role]; let hit = null;
      for (const r of re) {
        for (const dd of d) {
          hit = ids.find(id => dom(id) === dd && !used.has(id) && (r.test(id.split('.')[1]) || r.test((reg[id] && reg[id].translation_key) || '')) && !(role === 'fan' && /smoke|exh|fum/.test(id)) && !(role === 'power' && /eco|chrono|crono/.test(id)));
          if (hit) break;
        }
        if (hit) break;
      }
      if (hit) { out[role] = hit; used.add(hit); }
    }
  }
  for (const k of [...Object.keys(ROLES), 'room_temperature', 'target_temperature']) { if (cfg[k]) out[k] = cfg[k]; if (cfg[k] === false) delete out[k]; }
  return out;
}

/* ───────────── Cenere / Ash ─────────────
   a, b: kg/h di pellet a potenza minima e massima; p: % di cenere; l: litri del cassetto; d: g per litro di cenere;
   w: % a cui avvisare; g: giorni massimi (0 = mai); k: correzione ricavata dalle pulizie */
const ASH = { a: .83, b: 1.94, p: .7, l: 2, d: 400, w: 90, g: 0, k: 1 };
const ASH_LIM0 = { a: [.05, 20], b: [.05, 20], p: [.05, 20], l: [.1, 100], d: [50, 1500], w: [10, 100], g: [0, 365], k: [.2, 5], now: [0, 200] };
/* c: kg nel serbatoio pieno; s: kg di un sacco; w: % rimasta a cui avvisare; k: correzione del consumo; z: kg dopo l'ultimo caricamento */
const TANK = { a: .83, b: 1.94, c: 18, s: 15, w: 20, k: 1, z: 18 };
const TANK_LIM = { a: [.05, 20], b: [.05, 20], c: [1, 1000], s: [1, 50], w: [1, 90], k: [.3, 3], now: [0, 100] };
const tankSet = t => { let j = {}; try { j = JSON.parse(t) || {}; } catch (e) { /* valori predefiniti / defaults */ } const o = {}; for (const k in TANK) { const v = num(j[k]); o[k] = v === null ? TANK[k] : TANK_LIM[k] ? clamp(v, ...TANK_LIM[k]) : v; } return o; };
const LOWP = ['low_pellet', 'end_pellet', 'error_no_pellet'];
/* Botola e sacco: la botola sta a destra del display / Lid and bag, right of the display */
function drawPour(top, slim, kg) {
  const cx = slim ? 304 : 314, k = slim ? .8 : 1, q = (x, y) => `${(cx + x * k).toFixed(1)} ${y}`, hatch = `M${q(-19, 105)}L${q(17, 105)}L${q(25, 131)}L${q(-23, 131)}Z`, R = i => (i * 37 % 19) / 19;
  let fall = ''; for (let i = 0; i < 26; i++) fall += `<g transform="translate(${(cx + 7 * k + (R(i) - .5) * 13 * k).toFixed(1)} 74) rotate(${i * 47 % 180})"><g class="pf" style="animation-delay:${(-i * .0215).toFixed(3)}s;--r:${-(i * 47 % 180)}deg"><rect x="-4" y="-1.6" width="8" height="3.2" rx="1.2" fill="${['#c08a55', '#a8764a', '#d3a06b'][i % 3]}"/></g></g>`;
  let heap = ''; for (let i = 0; i < 16; i++) heap += `<rect x="${(cx - 15 * k + (i * 11 % 31) * k).toFixed(1)}" y="${116 + i * 7 % 12}" width="8" height="3.2" rx="1.2" transform="rotate(${i * 53 % 70 - 35} ${cx} 122)" fill="${['#b07d4c', '#8f6239', '#c69460'][i % 3]}"/>`;
  return `<svg class="pour" viewBox="0 0 400 640" aria-hidden="true"><clipPath id="hp${cx}"><path d="${hatch}"/></clipPath><path d="${hatch}" fill="#050506" stroke="${mix(top, '#ffffff', .3)}" stroke-width="1.6"/><g class="hp" clip-path="url(#hp${cx})">${heap}</g>
    <g class="lid" style="transform-origin:${cx}px 105px"><path d="${hatch}" fill="${mix(top, '#ffffff', lum(top) > .6 ? 0 : .13)}" stroke="${mix(top, lum(top) > .6 ? '#000000' : '#ffffff', .38)}" stroke-width="1.6"/><path d="M${q(-8, 125)}L${q(10, 125)}" stroke="${mix(top, lum(top) > .6 ? '#000000' : '#ffffff', .55)}" stroke-width="3" stroke-linecap="round"/></g>
    <g class="str">${fall}</g>
    <g transform="translate(${cx + 9 * k} 72)"><g class="sk"><path d="M-15 0C-19 12-31 18-32 34V80Q-32 91-21 91H21Q32 91 32 80V34C31 18 19 12 15 0Z" fill="#efe5d2" stroke="#a8977c" stroke-width="1.5"/><path d="M-32 38V80Q-32 91-21 91H-14Q-24 60-18 24Z" fill="#000" opacity=".13"/><path d="M-32 44H32V72H-32Z" fill="#e4742c"/><ellipse rx="15" ry="4.5" fill="#6b4526" stroke="#a8977c" stroke-width="1.5"/><path d="M-9 14q3 7-2 14M8 13q-2 8 3 13M20 78q-6 3-12 2" stroke="#a8977c" stroke-width="1.3" fill="none"/><g transform="rotate(180 0 58)" text-anchor="middle" fill="#fff" font-weight="800"><text y="56" font-size="12.5" letter-spacing=".6">PELLET</text><text y="67" font-size="9">${esc(kg)} kg</text></g></g></g></svg>`;
}
/* Pulizia: apre lo sportello, aspira la cenere, richiude e passa lo straccio sul vetro / Opens the door, vacuums the ash, closes it and wipes the glass */
const CLEAN_S = 13.6;
function runClean(stage, art, q, ash, done) {
  const [wx, wy, ww, wh] = art.win, fr = art.fr, pc = (v, t) => (v / t * 100).toFixed(3) + '%', el = document.createElement('div'); el.className = 'clean';
  const DW = ww + fr * 2, DH = wh + fr * 2, soot = stage.querySelector('.soot'), fy = wy + wh - 13, m = art.left ? -1 : 1, X = x => art.left ? 400 - x : x, x0 = art.left ? 400 - wx - ww : wx;
  el.innerHTML = `<div class="door" style="left:${pc(wx - fr, 400)};top:${pc(wy - fr, 640)};width:${pc(DW, 400)};height:${pc(DH, 640)};transform-origin:${art.left ? 100 : 0}% 50%"><canvas style="left:${pc(fr, DW)};top:${pc(fr, DH)};width:${pc(ww, DW)};height:${pc(wh, DH)};${art.arch ? 'border-radius:50% 50% 4px 4px/24% 24% 2% 2%' : ''}"></canvas>${art.door}</div>
    <svg viewBox="0 0 400 640"><g class="vac"><path class="ho" fill="none" stroke="#15171b" stroke-width="13" stroke-linecap="round"/><path class="ho" fill="none" stroke="#5b616c" stroke-width="8.5" stroke-linecap="round" stroke-dasharray="2.5 3.5" style="stroke-linecap:butt"/>
      <g class="can"><ellipse cy="64" rx="37" ry="7" fill="#000" opacity=".4"/><circle cx="-23" cy="60" r="7" fill="#16181c"/><circle cx="23" cy="60" r="7" fill="#16181c"/><path d="M-31 6H31V50Q31 58 23 58H-23Q-31 58-31 50Z" fill="#9aa1ab"/><path d="M-31 6H-17V58H-23Q-31 58-31 50Z" fill="#fff" opacity=".28"/><path d="M12 6H31V50Q31 58 23 58H12Z" fill="#000" opacity=".22"/><path d="M-31 24H31V38H-31Z" fill="#c8452f"/><path d="M-34 7Q-34-14 0-15Q34-14 34 7Z" fill="#23262c"/><path d="M-12-15V-22Q-12-26-8-26H8Q12-26 12-22V-15" fill="none" stroke="#23262c" stroke-width="5"/><rect x="-36" y="4" width="72" height="6" rx="3" fill="#101216"/></g>
      <g class="wand"><path d="M0 0L16 11" stroke="#15171b" stroke-width="13"/><path d="M12 8L78 53" stroke="#cfd4db" stroke-width="8"/><path d="M12 6L78 51" stroke="#fff" stroke-width="2" opacity=".7"/><path d="M66 45L84 57" stroke="#23262c" stroke-width="12" stroke-linecap="round"/><path d="M-9-7L9 7L4 12L-13 1Z" fill="#23262c"/></g><g class="du"></g></g>
      <g class="rag"><path d="M-30-17Q-14-25 3-19Q22-25 31-14Q36 2 30 17Q14 25-3 20Q-22 26-31 15Q-36-1-30-17Z" fill="#ffd24a" stroke="#c9961c" stroke-width="1.5"/><path d="M-24-9Q-6-15 9-9T27-6M-26 3Q-9-3 6 4T28 5M-22 13Q-6 8 10 13" fill="none" stroke="#d9a62c" stroke-width="2.2" stroke-linecap="round"/><path d="M-30-17Q-14-25 3-19Q0-10-12-9T-32-5Z" fill="#fff" opacity=".35"/></g>
      <g class="shine" fill="#fff">${[[.24, .2, 1.1], [.74, .36, .8], [.4, .66, .9]].map(([a, b, k]) => `<g transform="translate(${wx + ww * a} ${wy + wh * b}) scale(${k})"><path d="M0-17Q2-2 17 0Q2 2 0 17Q-2 2-17 0Q-2-2 0-17Z"/></g>`).join('')}</g></svg>`;
  stage.append(el);
  const $ = x => el.querySelector(x), door = $('.door'), hose = el.querySelectorAll('.ho'), can = $('.can'), wand = $('.wand'), du = $('.du'), rag = $('.rag'), shine = [...$('.shine').children], base = shine.map(x => x.getAttribute('transform')), sc = soot.getContext('2d');
  drawSoot(door.querySelector('canvas'), q); drawSoot(soot, q); shine.forEach(x => { x.style.opacity = 0; });
  const ez = v => { v = clamp(v, 0, 1); return v * v * (3 - 2 * v); }, seg = (t, a, b) => ez((t - a) / (b - a)), W0 = 8.6, W1 = 12;
  /* percorso dello straccio in coordinate 0-1 / cloth path */
  const N = 5, path = t => { const u = clamp((t - W0) / (W1 - W0), 0, 1) * N, i = Math.min(N - 1, Math.floor(u)), f = ez(u - i); return [i % 2 ? 1.02 - 1.04 * f : -.02 + 1.04 * f, (i + .5 + (u - i - .5) * .5) / N]; };
  let raf = 0, t0 = performance.now(), last = W0, dead = false;
  const end = quiet => { if (dead) return; dead = true; cancelAnimationFrame(raf); el.remove(); stage.classList.remove('open'); if (quiet !== true) done(); };
  const step = now => {
    const t = (now - t0) / 1000; if (t >= CLEAN_S || !el.isConnected) return end();
    const op = seg(t, 0, 1.4) - seg(t, 7, 8.3), isOpen = t < 8.3; stage.classList.toggle('open', isOpen); door.style.display = isOpen ? '' : 'none'; door.style.transform = `rotateY(${(-m * 122 * op).toFixed(2)}deg)`;
    /* aspirapolvere / vacuum */
    const vi = seg(t, .7, 2.1) * (1 - seg(t, 6.3, 7.4)), k = clamp((t - 2) / 4.2, 0, 1), sw = .5 - .5 * Math.cos(k * Math.PI * 5), tx = x0 + 16 + sw * (ww - 32) + (1 - vi) * 190, ty = fy + Math.sin(t * 9) * 1.2 + (1 - vi) * 70, cx = 356 + (1 - vi) * 110, cy = 548;
    $('.vac').style.display = vi > .001 ? '' : 'none';
    if (vi > .001) {
      const ex = tx + 82, ey = ty + 56, d = `M${X(ex)} ${ey}C${X(ex + 46)} ${ey + 34} ${X(cx - 6)} ${cy - 92} ${X(cx)} ${cy - 22}`; hose.forEach(h => h.setAttribute('d', d));
      wand.setAttribute('transform', `translate(${X(tx)} ${ty}) scale(${m} 1)`); can.setAttribute('transform', `translate(${X(cx) + (k > 0 && k < 1 ? Math.sin(t * 60) * .5 : 0)} ${cy})`);
      let h = ''; if (k > 0 && k < 1 && ash > .02) for (let i = 0; i < 16; i++) { const f = (t * 1.9 + i * .37) % 1, a = i * 2.4, R = (1 - f) * (24 + i % 5 * 7); h += `<circle cx="${(X(tx) + Math.cos(a) * R).toFixed(1)}" cy="${Math.min(wy + wh - 3, ty - Math.abs(Math.sin(a)) * R * .7 + 3).toFixed(1)}" r="${(1 + i % 3 * .7).toFixed(1)}" fill="${i % 2 ? '#c9c4bd' : '#8b8680'}" opacity="${(.25 + f * .7).toFixed(2)}"/>`; } du.innerHTML = h;
    }
    done(ash * (1 - k), true);
    /* straccio / cloth */
    const ci = seg(t, 8.1, 8.6), co = seg(t, W1, 12.6); rag.style.display = ci > 0 && co < 1 ? '' : 'none';
    if (ci > 0) {
      const [u, v] = path(t), px = wx + ww * u + (1 - ci) * 150 + co * 160, py = wy + wh * v + (1 - ci) * 110 + co * 60; rag.setAttribute('transform', `translate(${px.toFixed(1)} ${py.toFixed(1)}) rotate(${(Math.sin(t * 7) * 9).toFixed(1)})`); rag.style.opacity = Math.min(ci * 1.6, 1) * (1 - co);
      const to = Math.min(t, W1); if (to > last) { sc.save(); sc.globalCompositeOperation = 'destination-out'; sc.lineWidth = 62; sc.lineCap = sc.lineJoin = 'round'; sc.beginPath(); for (let z = last; z <= to + .001; z += .012) { const [a, b] = path(z); sc.lineTo(a * 170, b * 230); } sc.stroke(); sc.restore(); last = to; }
    }
    shine.forEach((x, i) => { const f = clamp((t - 11.9 - i * .28) / .95, 0, 1), z = Math.sin(f * Math.PI); x.style.opacity = z; x.setAttribute('transform', `${base[i]} scale(${(.3 + z * .9).toFixed(2)}) rotate(${(f * 50).toFixed(0)})`); });
    raf = requestAnimationFrame(step);
  };
  step(t0); return end;
}
const ASH_MIN = 10; /* minuti fra due conteggi / minutes between counts */
const ashSet = t => { let j = {}; try { j = JSON.parse(t) || {}; } catch (e) { /* valori predefiniti / defaults */ } const o = {}; for (const k in ASH) { const v = num(j[k]); o[k] = v === null ? ASH[k] : clamp(v, ...ASH_LIM0[k]); } return o; };
const ashFull = p => p.l * p.d / (p.p * 10 * p.k); /* kg di pellet che riempiono il cassetto / kg of pellets that fill the drawer */
function drawSoot(cv, q) {
  const W = cv.width = 170, H = cv.height = 230, c = cv.getContext('2d'); if (q < .02) return; let s = 7; const R = () => (s = (s * 16807) % 2147483647) / 2147483647, k = Math.min(q, 1.3);
  c.fillStyle = `rgba(124,108,91,${.36 * k})`; c.fillRect(0, 0, W, H);
  const blob = (x, y, r, a, col) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(.55, `rgba(${col},${a * .55})`); g.addColorStop(1, `rgba(${col},0)`); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); };
  for (let i = 0; i < 90; i++) { const e = R(), u = R(), side = i % 5, x = side < 2 ? u * W * .2 : side < 4 ? W - u * W * .2 : R() * W, y = side < 4 ? H * (1 - Math.pow(e, 1.3)) : e < .6 ? H - u * 34 : u * 26; blob(x, y, 14 + R() * 30 * (.5 + .5 * k), .24 * k, '14,10,7'); }
  for (let i = 0; i < 26; i++) blob(R() * W, H * (.25 + R() * .7), 10 + R() * 26, .15 * k * k, '44,33,25');
  for (let i = 0; i < 16; i++) { const x = R() * W, y = R() * H * .5, h = 40 + R() * 90, g = c.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, 'rgba(150,138,124,0)'); g.addColorStop(.5, `rgba(150,138,124,${.26 * k})`); g.addColorStop(1, 'rgba(150,138,124,0)'); c.fillStyle = g; c.fillRect(x, y, 1.5 + R() * 5, h); }
  for (let i = 0; i < 210 * k; i++) { c.fillStyle = i % 3 ? `rgba(24,18,14,${.25 + R() * .4})` : `rgba(176,168,158,${.2 + R() * .35})`; c.beginPath(); c.arc(R() * W, H * Math.pow(R(), .6), .4 + R() * 1.1, 0, 7); c.fill(); }
}
function drawPile(q, front) {
  const W = 170, H = 230, cv = document.createElement('canvas'); cv.width = W; cv.height = H; const c = cv.getContext('2d'); let s = front ? 91 : 37; const R = () => (s = (s * 16807) % 2147483647) / 2147483647, k = Math.min(q, 1.3), h = (front ? 13 : 44) * Math.pow(k, .7);
  const y = x => H - h * ((front ? .75 : .5 + .5 * Math.pow(Math.abs(x / W - .5) * 2, 1.3)) + .09 * Math.sin(x / 9 + s0) + .06 * Math.sin(x / 3.7)); const s0 = front ? 2 : 0;
  const g = c.createLinearGradient(0, H - h * 1.2, 0, H); g.addColorStop(0, '#b3aea8'); g.addColorStop(.4, '#8b8680'); g.addColorStop(1, '#4b4743'); c.fillStyle = g; c.beginPath(); c.moveTo(0, H); for (let x = 0; x <= W; x += 2) c.lineTo(x, y(x)); c.lineTo(W, H); c.fill();
  for (let i = 0; i < 260 * k; i++) { const x = R() * W, t = y(x); c.fillStyle = ['#d3cfc9', '#6a655f', '#2f2b28', '#a39e97'][i % 4]; c.globalAlpha = .55; c.beginPath(); c.ellipse(x, t + R() * (H - t), .7 + R() * 1.6, .5 + R() * .8, 0, 0, 7); c.fill(); }
  return cv;
}

/* ───────────── Fiamma / Flame ───────────── */
function makeFire(cv) {
  const W = cv.width = 170, H = cv.height = 230, c = cv.getContext('2d');
  let P = [], S = [], pel = [], raf = 0, last = 0, o = { level: 0, phase: 'off', key: 'natural', speed: 1, size: 1, sparks: true, fuel: 'pellet', on: true }, vis = true, cur = 0, ember = 0, spr = [], sk = '', pq = -1, pile = null;
  const R = (a, b) => a + Math.random() * (b - a);
  function sprites() {
    if (sk === o.key) return; sk = o.key;
    spr = (FLAMES[o.key] || FLAMES.natural).map(rgb => {
      const k = document.createElement('canvas'); k.width = k.height = 64; const x = k.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
      g.addColorStop(0, `rgba(${rgb},.5)`); g.addColorStop(.45, `rgba(${rgb},.2)`); g.addColorStop(1, `rgba(${rgb},0)`); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return k;
    });
  }
  function bed(t) {
    const y = H - 30, w = 86, col = (FLAMES[o.key] || FLAMES.natural), wood = o.fuel === 'wood', gas = o.fuel === 'gas';
    c.globalCompositeOperation = 'source-over';
    const q = gas ? 0 : o.ash || 0; if (q !== pq) { pq = q; pile = q >= .02 ? [drawPile(q), drawPile(q, 1)] : null; }
    if (pile) c.drawImage(pile[0], 0, 0);
    if (wood) {
      [[-34, 8, 82, -.12], [-30, 2, 78, .16], [-26, -10, 62, -.05]].forEach(([dx, dy, l, a], i) => {
        c.save(); c.translate(W / 2 + dx, y + dy); c.rotate(a); c.fillStyle = ['#3b2415', '#4a2e1b', '#54351f'][i]; c.beginPath(); c.roundRect(0, 0, l, 13, 6); c.fill();
        c.fillStyle = `rgba(${col[2]},${.5 * ember * (.8 + .2 * Math.sin(t / 300 + i))})`; c.beginPath(); c.roundRect(4, 7, l - 8, 5, 3); c.fill(); c.restore();
      });
    } else if (!gas) {
      const g = c.createLinearGradient(0, y - 6, 0, y + 24); g.addColorStop(0, '#4a4a4d'); g.addColorStop(1, '#17171a'); 
      c.fillStyle = `rgba(${col[2]},${.75 * ember})`; c.beginPath(); c.ellipse(W / 2, y - 1, w / 2 - 4, 7, 0, 0, 7); c.fill();
      for (let i = 0; i < 26; i++) {
        const a = i * 2.4, r = 36 * Math.sqrt(i / 26), px = W / 2 + Math.cos(a) * r, py = y - 1 + Math.sin(a) * r * .16 - (1 - i / 26) * 5, h = ember * (.55 + .45 * Math.sin(t / 260 + i * 1.7));
        c.fillStyle = h > .08 ? `rgba(${col[h > .7 ? 1 : 2]},${.35 + .6 * h})` : '#6e4a2c'; c.beginPath(); c.ellipse(px, py, 4.4, 2.2, a, 0, 7); c.fill();
      }
      c.fillStyle = g; c.beginPath(); c.moveTo(W / 2 - w / 2, y + 1); c.quadraticCurveTo(W / 2, y + 12, W / 2 + w / 2, y + 1); c.lineTo(W / 2 + w / 2 - 9, y + 22); c.quadraticCurveTo(W / 2, y + 30, W / 2 - w / 2 + 9, y + 22); c.closePath(); c.fill();
    } else { c.fillStyle = '#26272b'; c.beginPath(); c.roundRect(20, y + 6, W - 40, 9, 4); c.fill(); }
    if (pile) c.drawImage(pile[1], 0, 0);
  }
  function frame(t, still) {
    const dt = clamp((t - last) / 1000, 0, o.light ? .13 : .06) || .033; last = t; sprites();
    const want = { heating: .35 + .65 * o.level, ignition: .22, cleaning: .12, cooling: .06 }[o.phase] || 0, wantE = { heating: 1, ignition: .6, cleaning: .5, cooling: .75, idle: .12 }[o.phase] || 0;
    cur += (want - cur) * (still ? 1 : dt * .9); ember += (wantE - ember) * (still ? 1 : dt * .7);
    c.clearRect(0, 0, W, H);
    if (ember > .02) { c.globalCompositeOperation = 'source-over'; const g = c.createRadialGradient(W / 2, H - 45, 5, W / 2, H - 60, 150), f = .85 + .15 * Math.sin(t / 90) * Math.sin(t / 37); g.addColorStop(0, `rgba(${(FLAMES[o.key] || FLAMES.natural)[2]},${(.18 * ember + .4 * cur) * f})`); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H); }
    bed(t);
    const y0 = H - 34, half = o.fuel === 'pellet' ? 34 : 50;
    if (cur > .03) {
      const n = (24 + 105 * cur) * dt * (o.fuel === 'pellet' ? 1 : 1.35) * o.speed; let k = Math.floor(n) + (Math.random() < n % 1 ? 1 : 0);
      while (k-- > 0 && P.length < 190) { const u = R(-1, 1) * Math.sqrt(Math.random()), l = R(.55, 1.15) * (1 - .45 * Math.abs(u)); P.push({ x: W / 2 + u * half * (.55 + .45 * cur), u, a: 0, l, r: R(13, 25) * (.55 + .55 * cur), y0: R(0, 40), v: R(120, 215) * (.3 + .9 * cur) * o.size, p: R(0, 7) }); }
    }
    c.globalCompositeOperation = 'lighter';
    P = P.filter(p => (p.a += dt * o.speed / p.l) < 1);
    for (const p of P) {
      const h = p.a, wob = Math.sin(t / 210 * o.speed + p.y0 * .16 + h * 6) * 11 * h + Math.sin(t / 700) * 7 * h, x = p.x - p.u * 15 * h + wob, y = y0 - p.v * p.l * h - 2, r = p.r * (1 - h * .78) * (h < .12 ? .5 + h * 4 : 1);
      const i = clamp(Math.floor(h * 4.2 + .45 + Math.abs(p.u) * .9), 0, 4); c.globalAlpha = clamp((1 - h) * 1.15, 0, .8) * (h < .1 ? h * 10 : 1); c.drawImage(spr[i], x - r, y - r * 1.55, r * 2, r * 3.1);
    }
    c.globalAlpha = 1;
    if (o.sparks && o.fuel !== 'gas' && cur > .1 && Math.random() < dt * (2 + 6 * cur)) S.push({ x: W / 2 + R(-20, 20), y: y0 - 10, vx: R(-22, 22), vy: R(-150, -80), a: 0, l: R(.6, 1.4) });
    S = S.filter(s => (s.a += dt / s.l) < 1);
    c.fillStyle = `rgb(${(FLAMES[o.key] || FLAMES.natural)[1]})`;
    for (const s of S) { s.x += (s.vx + Math.sin(t / 120 + s.l * 9) * 26) * dt; s.y += s.vy * dt; c.globalAlpha = 1 - s.a; c.beginPath(); c.arc(s.x, s.y, 1.1, 0, 7); c.fill(); }
    c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
    if (o.fuel === 'pellet' && (o.phase === 'heating' || o.phase === 'ignition') && Math.random() < dt * (.8 + 3 * o.level)) pel.push({ x: W / 2 + R(12, 26), y: 60, v: 40, r: R(0, 3) });
    pel = pel.filter(p => p.y < y0 - 2); c.fillStyle = '#a8764a';
    for (const p of pel) { p.v += 420 * dt; p.y += p.v * dt; p.x -= 14 * dt; p.r += 5 * dt; c.save(); c.translate(p.x, p.y); c.rotate(p.r); c.fillRect(-3.2, -1.2, 6.4, 2.4); c.restore(); }
  }
  let tm = 0, run = false;
  const next = () => { clearTimeout(tm); tm = setTimeout(() => { if (!raf) raf = requestAnimationFrame(loop); }, o.light ? 95 : 26); };
  function loop(t) { raf = 0; if (!vis || !o.on) return; frame(t); if (o.phase !== 'off' && o.phase !== 'offline' && o.phase !== 'error' || cur > .01 || ember > .02) { run = true; next(); } else { run = false; frame(t, true); } }
  const kick = () => { if (!run && vis && o.on) { run = true; last = performance.now(); raf = requestAnimationFrame(loop); } };
  const halt = () => { clearTimeout(tm); cancelAnimationFrame(raf); raf = 0; run = false; };
  const settle = () => { P = []; S = []; pel = []; last = 0; frame(1000, true); for (let i = 1; i < 60; i++) frame(1000 + i * 33); };
  return { set(n) { const first = !o.ready; Object.assign(o, n, { ready: 1 }); if (!o.on) { halt(); settle(); } else { if (first) settle(); kick(); } }, visible(v) { vis = v; if (v) kick(); else halt(); }, stop() { vis = false; halt(); } };
}

/* ───────────── Disegno / Drawing ───────────── */
const GEO = {
  round: { win: { tall: [128, 268, 144, 208], wide: [104, 290, 192, 164], arch: [126, 262, 148, 214] } },
  slim: { win: { tall: [143, 250, 114, 196], wide: [128, 268, 144, 156], arch: [140, 244, 120, 204] } },
  square: { win: { tall: [124, 262, 152, 216], wide: [98, 288, 204, 168], arch: [122, 258, 156, 220] } },
  classic: { win: { tall: [128, 256, 144, 196], wide: [98, 268, 204, 170], arch: [116, 250, 168, 204] } }
};
function drawStove(cfg, id) {
  const base = pick(cfg.color, cfg.custom_color, COLORS.black), front = pick(cfg.front_color, cfg.custom_front_color, base), topc = pick(cfg.top_color, cfg.custom_top_color, base);
  const hc = hex(cfg.handle_color), gc = hex(cfg.grille_color) || '#050506', frc = hex(cfg.frame_color) || '#0b0b0d', pc = hex(cfg.pipe_color);
  const slim = cfg.shape === 'slim', round = cfg.shape === 'round' || slim, glassy = cfg.front_style === 'glass' || (slim && cfg.front_style !== 'steel'), classic = cfg.shape === 'classic', sh = GEO[cfg.shape] || GEO.round, w = sh.win[cfg.window_shape] || sh.win.tall;
  const hi = c => mix(c, '#ffffff', lum(c) > .6 ? .35 : .22), lo = c => mix(c, '#000000', lum(c) > .6 ? .3 : .55), line = mix(base, '#000000', .6), lite = mix(base, '#ffffff', .16);
  const L = slim ? 72 : 50, Rr = 400 - L, RX = 200 - L, B = classic ? 540 : 588;
  const arc = (y, d = 26) => round ? `M${L} ${y}A${RX} ${d} 0 0 0 ${Rr} ${y}` : `M${L} ${y}H${Rr}`;
  const G = (n, c) => `<linearGradient id="${id}${n}" x1="0" x2="1"><stop offset="0" stop-color="${lo(c)}"/><stop offset=".${lum(c) > .6 ? '05' : '13'}" stop-color="${mix(c, '#000000', lum(c) > .6 ? .06 : .15)}"/><stop offset=".27" stop-color="${hi(c)}"/><stop offset=".45" stop-color="${c}"/><stop offset=".8" stop-color="${mix(c, '#000000', lum(c) > .6 ? .05 : .25)}"/><stop offset="1" stop-color="${lo(c)}"/></linearGradient>`;
  const F = (n, c) => `<linearGradient id="${id}${n}" x1="0" x2=".25" y1="0" y2="1"><stop offset="0" stop-color="${hi(c)}"/><stop offset=".35" stop-color="${c}"/><stop offset="1" stop-color="${mix(c, '#000000', .3)}"/></linearGradient>`;
  const g = round ? G : F, body = round ? `M${L} 130V${B}A${RX} 26 0 0 0 ${Rr} ${B}V130Z` : `M${L} 130H${Rr}V${B}H${L}Z`;
  const fx = slim ? 112 : round ? (glassy ? 80 : 94) : 84, fw = 400 - fx * 2;
  let deco = '';
  if (cfg.finish === 'slots') for (let y = 190; y < B - 20; y += 34) deco += `<path d="${arc(y)}" stroke="${line}" stroke-width="4"/><path d="${arc(y + 3)}" stroke="${lite}" stroke-width="1"/>`;
  if (cfg.finish === 'tiles') { for (const y of [285, 440]) deco += `<path d="${arc(y)}" stroke="${line}" stroke-width="3"/>`; }
  if (cfg.color === 'stone') for (let i = 0; i < 170; i++) { const x = (i * 73.7) % 300 + 50, y = (i * 131.3) % (B - 150) + 150; deco += `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${1 + i % 3 * .6}" fill="${i % 2 ? '#ffffff' : '#000000'}" opacity=".13" stroke="none"/>`; }
  let grille = '';
  if (glassy) for (let i = 0; i < 4; i++) { const y = (round ? 158 : 160) + i * 13; grille += `<path d="${arc(y)}" stroke="${gc}" stroke-width="8"/><path d="${arc(y + 5.5)}" stroke="#fff" stroke-opacity=".34" stroke-width="1.6"/>`; }
  else for (let i = 0; i < 6; i++) grille += `<path d="${round ? `M${fx + 14} ${182 + i * 9}A${RX} 26 0 0 0 ${400 - fx - 14} ${182 + i * 9}` : `M${fx + 14} ${186 + i * 9}H${400 - fx - 14}`}" stroke="${gc}" stroke-width="5"/>`;
  const frontP = round ? `M${fx} ${130 + 18}V${B + 18}A${RX} 26 0 0 0 ${400 - fx} ${B + 18}V${148}A${RX} 26 0 0 1 ${fx} 148Z` : `M${fx} 144H${400 - fx}V${B - 14}H${fx}Z`;
  const [wx, wy, ww, wh] = w, fr = glassy ? 7 : 13, r = cfg.window_shape === 'arch' ? ww / 2 : 9;
  const box = (x, y, a, b, q) => cfg.window_shape === 'arch' ? `M${x} ${y + b}V${y + a * .32}Q${x} ${y} ${x + a / 2} ${y}T${x + a} ${y + a * .32}V${y + b}Z` : `M${x + q} ${y}H${x + a - q}Q${x + a} ${y} ${x + a} ${y + q}V${y + b - q}Q${x + a} ${y + b} ${x + a - q} ${y + b}H${x + q}Q${x} ${y + b} ${x} ${y + b - q}V${y + q}Q${x} ${y} ${x + q} ${y}Z`;
  const hx = cfg.handle === 'left' ? wx - fr - 15 : wx + ww + fr + 5;
  const handle = cfg.handle === 'knob' ? `<rect x="${wx + ww + fr + 3}" y="${wy + wh * .42}" width="10" height="17" rx="4" fill="${hc || '#060607'}" stroke="#fff" stroke-opacity=".3"/>` : cfg.handle !== 'none' ? `<rect x="${hx}" y="${wy + wh * .3}" width="10" height="${wh * .42}" rx="5" fill="url(#${id}h)"/>` : '';
  const door = `<svg viewBox="${wx - fr} ${wy - fr} ${ww + fr * 2} ${wh + fr * 2}"><path fill-rule="evenodd" d="${box(wx - fr, wy - fr, ww + fr * 2, wh + fr * 2, 13)}${box(wx, wy, ww, wh, r)}" fill="${mix(frc, '#ffffff', .07)}" stroke="${mix(frc, '#ffffff', .3)}" stroke-width="1.5"/><path d="${box(wx, wy, ww, wh, r)}" fill="#cfe4ff" fill-opacity=".09" stroke="#fff" stroke-opacity=".18"/><path d="M${wx + ww * .2} ${wy + 4}L${wx + ww * .45} ${wy + 4}L${wx + ww * .12} ${wy + wh - 4}L${wx + 3} ${wy + wh - 4}V${wy + wh * .5}Z" fill="#fff" opacity=".07"/>${handle}</svg>`;
  const top = round ? `<path d="M${L - 4} 124A${RX + 4} 47 0 0 0 ${Rr + 4} 124V132A${RX + 4} 47 0 0 1 ${L - 4} 132Z" fill="${lo(topc)}"/><ellipse cx="200" cy="124" rx="${RX + 4}" ry="47" fill="url(#${id}t)"/><ellipse cx="200" cy="124" rx="${RX - 4}" ry="42" fill="none" stroke="${mix(topc, '#ffffff', .16)}" stroke-width="1.2" opacity=".7"/>`
    : `<path d="M76 78H324L356 134H44Z" fill="url(#${id}t)"/><path d="M44 134H356V144H44Z" fill="${lo(topc)}"/><path d="M44 134H356" stroke="${mix(topc, '#ffffff', .16)}" stroke-width="1.5"/>`;
  const feet = classic ? `<path d="M66 538q-4 40-24 62h22q22-20 34-62zM334 538q4 40 24 62h-22q-22-20-34-62z" fill="${lo(base)}"/>` : '';
  let xmas = '';
  const m = new Date(), md = (m.getMonth() + 1) * 100 + m.getDate();
  if (cfg.decoration === 'christmas' || (cfg.decoration === 'auto' && (md >= 1208 || md <= 106))) {
    const pts = []; for (let i = 0; i <= 14; i++) { const u = i / 14, x = L + RX * 2 * u, sag = Math.sin(u * Math.PI * 3) ** 2 * 15, y = (round ? 130 + 38 * Math.sqrt(Math.max(0, 1 - ((x - 200) / RX) ** 2)) : 142) + sag; pts.push([x, y]); }
    xmas = `<g fill="none"><path d="M${pts.map(p => p.map(n => n.toFixed(1)).join(' ')).join('L')}" stroke="#1f6b36" stroke-width="9" stroke-linejoin="round" stroke-dasharray="3 1.5"/><path d="M${pts.map(p => p.map(n => n.toFixed(1)).join(' ')).join('L')}" stroke="#3fa35c" stroke-width="4" stroke-linejoin="round" stroke-dasharray="2 3"/></g>` + pts.map((p, i) => `<circle class="led" style="animation-delay:${-(i * .37) % 2}s" cx="${p[0].toFixed(1)}" cy="${(p[1] + 4).toFixed(1)}" r="4.2" fill="${['#ff4b4b', '#ffd34b', '#4bb8ff', '#6dff8f'][i % 4]}"/>`).join('');
  }
  let label = ''; const b1 = String(cfg.brand || '').trim(), b2 = String(cfg.model || '').trim();
  if (b1 || b2) {
    const col = hex(cfg.brand_color) || (lum(front) > .5 ? '#2c2d30' : '#d3d6dc'), fnt = { serif: 'Georgia,\'Times New Roman\',serif', script: '\'Snell Roundhand\',\'Dancing Script\',\'Segoe Script\',cursive', sans: 'inherit' }[cfg.brand_font] || 'inherit', max = fw - 30;
    const fit = (t, z) => Math.min(z, max / (t.length * .76)), z1 = fit(b1 || 'x', clamp(+cfg.brand_size || 13, 7, 22)), z2 = fit(b2 || 'x', clamp(+cfg.brand_size || 13, 7, 22) * .8), yc = classic ? 512 : slim ? 560 : round ? 580 : 552, two = b1 && b2;
    const tx = (t, y, z, w) => `<text x="200" y="${y.toFixed(1)}" text-anchor="middle" font-size="${z.toFixed(1)}" letter-spacing="${(z * .13).toFixed(1)}" font-weight="${w}" font-family="${fnt}" ${cfg.brand_style === 'engraved' ? `fill="${mix(front, '#000000', .6)}" style="text-shadow:0 1px 0 #ffffff55"` : `fill="${cfg.brand_style === 'plate' && !hex(cfg.brand_color) ? '#222' : col}"`}>${esc(t)}</text>`;
    const wd = Math.min(max, Math.max(b1.length * z1, b2.length * z2) * .78) + 18, hg = (two ? z1 + z2 : b1 ? z1 : z2) * 1.25 + 8;
    label = (cfg.brand_style === 'plate' ? `<rect x="${200 - wd / 2}" y="${yc - hg / 2}" width="${wd}" height="${hg}" rx="4" fill="url(#${id}m)" stroke="#0006"/>` : '') + (two ? tx(b1, yc - 1, z1, 600) + tx(b2, yc + z2 * 1.2, z2, 400) : tx(b1 || b2, yc + z1 * .35, b1 ? z1 : z2, 600));
  }
  const svg = `<svg viewBox="0 0 400 640" aria-hidden="true"><defs>${g('b', base)}${g('f', front)}
    <linearGradient id="${id}t" x1="0" x2="1" y1="0" y2=".6"><stop offset="0" stop-color="${mix(topc, '#000000', .25)}"/><stop offset=".4" stop-color="${hi(topc)}"/><stop offset="1" stop-color="${mix(topc, '#000000', .4)}"/></linearGradient>
    <linearGradient id="${id}p" x1="0" x2="1"><stop offset="0" stop-color="${pc ? lo(pc) : '#0c0c0e'}"/><stop offset=".3" stop-color="${pc ? hi(pc) : '#5a5d63'}"/><stop offset=".6" stop-color="${pc || '#26272b'}"/><stop offset="1" stop-color="${pc ? lo(pc) : '#08080a'}"/></linearGradient>
    <linearGradient id="${id}h" x1="0" x2="1"><stop offset="0" stop-color="${hc ? lo(hc) : '#777'}"/><stop offset=".4" stop-color="${hc ? hi(hc) : '#f2f2f2'}"/><stop offset="1" stop-color="${hc ? lo(hc) : '#5a5a5a'}"/></linearGradient>
    <linearGradient id="${id}m" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#8f9297"/><stop offset=".5" stop-color="#eceef0"/><stop offset="1" stop-color="#8a8d92"/></linearGradient>
    <radialGradient id="${id}s"><stop offset="0" stop-color="#000" stop-opacity=".6"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
    <clipPath id="${id}c"><path d="${body}"/></clipPath><clipPath id="${id}g"><path d="${frontP}"/></clipPath></defs>
    <ellipse cx="200" cy="${classic ? 602 : 607}" rx="${RX + 40}" ry="24" fill="url(#${id}s)"/>
    ${cfg.show_pipe !== false ? `<rect x="176" y="-4" width="48" height="104" fill="url(#${id}p)"/><rect x="171" y="38" width="58" height="9" rx="3" fill="url(#${id}p)"/>` : ''}
    ${feet}<path d="${body}" fill="url(#${id}b)"/><g clip-path="url(#${id}c)" fill="none">${deco}</g>
    <path d="${frontP}" fill="url(#${id}f)"/><path d="M${fx} 146V${B + (round ? 17 : -14)}M${400 - fx} 146V${B + (round ? 17 : -14)}" stroke="#000" stroke-opacity=".55" stroke-width="2.5"/>
    <g fill="none" ${glassy ? `clip-path="url(#${id}g)"` : 'stroke-linecap="round"'}>${grille}</g>${glassy ? `<g clip-path="url(#${id}g)"><path d="M${fx + fw * .1} 130L${fx + fw * .24} 130V640H${fx + fw * .1}Z" fill="#fff" opacity=".13"/><path d="M${fx + fw * .27} 130H${fx + fw * .3}V640H${fx + fw * .27}Z" fill="#fff" opacity=".07"/><path d="M${fx + fw * .93} 130H${fx + fw * .97}V640H${fx + fw * .93}Z" fill="#fff" opacity=".1"/></g>` : ''}${round ? `<path d="${arc(B - 2)}" fill="none" stroke="#0a0a0b" stroke-width="7"/>` : ''}
    ${glassy ? '' : `<g clip-path="url(#${id}g)" fill="none"><path d="${arc(classic ? 496 : 520)}" stroke="#000" stroke-opacity=".6" stroke-width="3"/><path d="${arc(classic ? 499 : 523)}" stroke="#fff" stroke-opacity=".12" stroke-width="1.2"/></g>`}
    ${top}
    <path d="${box(wx - fr, wy - fr, ww + fr * 2, wh + fr * 2, 13)}" fill="#060607" stroke="${mix(frc, '#ffffff', .12)}" stroke-width="1.5"/>
    <g class="dr"><path d="${box(wx - fr, wy - fr, ww + fr * 2, wh + fr * 2, 13)}" fill="${frc}" stroke="${mix(frc, '#ffffff', .2)}" stroke-width="1.5"/>${handle}</g>
    ${label}
    ${xmas}</svg>`;
  return { svg, win: w, slim, top: topc, arch: cfg.window_shape === 'arch', door, fr, left: cfg.handle === 'left' };
}

const CSS = `
:host{display:block;container-type:inline-size;--ac:#ff8a3d}
ha-card{position:relative;overflow:hidden;color:#fff;border-radius:var(--stove-radius,22px);border:none;padding:14px;box-sizing:border-box}
.bg-transparent{background:none!important;box-shadow:none!important}
.bg-dark{background:linear-gradient(155deg,#232c40 0%,#141a28 65%)}
.bg-room{background:linear-gradient(180deg,#8d7f70 0%,#75685b 74%,#3a2a1e 74.2%,#5b412d 100%)}
.bg-theme{background:var(--ha-card-background,var(--card-background-color,#fff));color:var(--primary-text-color)}
button{font:inherit;color:inherit;border:0;background:none;padding:0;margin:0;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
button:focus-visible{outline:2px solid var(--ac);outline-offset:2px}
button:disabled{opacity:.4;cursor:default}
.head{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:4px;position:relative;z-index:3}
.nm{font-size:18px;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.pill{display:flex;align-items:center;gap:7px;padding:6px 12px;border-radius:99px;font-size:13px;font-weight:600;color:var(--pc);background:#0006;flex:none;max-width:60%}
.pill span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pill i{width:8px;height:8px;border-radius:50%;background:var(--pc);flex:none}
.busy .pill i{animation:bk 1.3s infinite}
@keyframes bk{50%{opacity:.2}}
.main{display:flex;flex-direction:column;gap:12px}
.stage{position:relative;width:100%;margin:0 auto;aspect-ratio:400/640;container-type:inline-size;flex:none}
.stage>svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.halo{position:absolute;left:-20%;right:-20%;top:25%;bottom:-6%;background:radial-gradient(closest-side,rgba(255,130,40,.42),transparent);opacity:0;transition:opacity 1.5s;pointer-events:none}
.hot{position:absolute;z-index:2;border-radius:8px}
.glass{overflow:hidden;background:repeating-linear-gradient(90deg,#17110d 0 7%,#231812 7.6% 11%),#17110d;box-shadow:inset 0 0 22px #000}
.glass.arch{border-radius:50% 50% 4px 4px/24% 24% 2% 2%}
.glass canvas{position:absolute;inset:0;width:100%;height:100%}
.glass:after{content:"";position:absolute;inset:0;background:linear-gradient(115deg,#ffffff2b 0,#ffffff0a 22%,transparent 23% 62%,#ffffff0d 63% 70%,transparent 71%)}
.lcd{left:30%;width:40%;top:14.1%;height:10.6%;clip-path:polygon(5% 0,95% 0,100% 100%,0 100%);background:linear-gradient(#0a0d12,#04060a);color:var(--dc);display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1;text-shadow:0 0 8px var(--dc)}
.lcd b{font-size:9.4cqi;font-weight:600;letter-spacing:-.02em;font-variant-numeric:tabular-nums}.lcd b small{font-size:.5em;vertical-align:.55em}
.lcd span{font-size:3.35cqi;margin-top:1.1cqi;max-width:88%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;opacity:.95}
.lcd.dim{opacity:.72;text-shadow:none}.lcd.err{animation:bk 1.4s infinite}
.vent{left:25%;width:50%;top:25%;height:11.5%}
.pipe{left:41%;width:18%;top:0;height:13%}
.drawer{left:25%;width:50%;top:82%;height:10%}
.heat{position:absolute;left:28%;width:44%;top:18%;height:13%;pointer-events:none;z-index:1;opacity:0;transition:opacity 1s}
.heat i{position:absolute;bottom:0;width:3%;height:70%;border-radius:9px;background:linear-gradient(transparent,#ffb98066,transparent);filter:blur(2px);animation:up linear infinite}
@keyframes up{0%{transform:translateY(40%) scaleX(1);opacity:0}30%{opacity:1}100%{transform:translateY(-150%) translateX(60%) scaleX(2.4);opacity:0}}
.smk{position:absolute;left:50%;top:0;width:0;height:0;pointer-events:none;opacity:0;transition:opacity 2s}
.smk i{position:absolute;left:-4cqi;top:-4cqi;width:8cqi;height:8cqi;border-radius:50%;background:#d8dce04d;filter:blur(5px);animation:sm 5s linear infinite}
@keyframes sm{0%{transform:translateY(6cqi) scale(.4);opacity:0}25%{opacity:.8}100%{transform:translate(9cqi,-16cqi) scale(2);opacity:0}}
.led{animation:bk 2s infinite}
.tag{position:absolute;z-index:3;display:flex;align-items:center;gap:4px;padding:5px 9px;border-radius:99px;background:#0d121dd9;border:1px solid #ffffff1f;color:#fff;font-size:12px;font-weight:600;white-space:nowrap;--mdc-icon-size:15px;min-height:28px;box-sizing:border-box}
.tag ha-icon{color:var(--ac)}
.t-smoke{right:0;top:3.5%}.t-pel{left:0;top:3.5%}.t-fan{right:0;top:30%}.t-pow{left:0;top:45%}.t-wat{left:0;top:30%}
.lev{left:50%;transform:translateX(-50%);bottom:var(--lb,14%);gap:4px;border:0;background:none}.lev i{width:9px;height:9px;border-radius:50%;background:#ffffff2e}.lev i.on{background:var(--ac);box-shadow:0 0 7px var(--ac)}
.panel{display:flex;flex-direction:column;gap:10px;min-width:0}
.box{background:#ffffff10;border-radius:18px;padding:12px}
.bg-theme .box,.bg-theme .bt{background:rgba(127,127,127,.14)}.bg-transparent .box{background:#141a28e6}.bg-room .box{background:#17120ecc}
.row{display:flex;align-items:center;justify-content:space-between;gap:10px}
.cap{font-size:12px;opacity:.72;display:flex;align-items:center;gap:6px;--mdc-icon-size:16px}
.big{font-size:32px;font-weight:700;line-height:1.1;font-variant-numeric:tabular-nums}.big small{font-size:.5em}
.rnd{width:50px;height:50px;border-radius:50%;background:#ffffff1a;display:grid;place-items:center;--mdc-icon-size:26px;flex:none;transition:transform .12s}
.rnd:active{transform:scale(.92)}
.seg{display:flex;gap:5px;margin-top:9px}
.seg button{flex:1;min-width:0;height:42px;border-radius:12px;background:#ffffff14;font-weight:600;font-size:14px;overflow:hidden;text-overflow:ellipsis}
.seg button.on{background:var(--ac);color:#1c0d02}
.wrap{flex-wrap:wrap}.wrap button{flex:1 1 60px}
.btns{display:grid;grid-template-columns:repeat(auto-fit,minmax(88px,1fr));gap:8px}
.bt{display:flex;align-items:center;justify-content:center;gap:7px;height:48px;border-radius:15px;background:#ffffff14;font-weight:600;font-size:14px;--mdc-icon-size:20px;min-width:0;padding:0 8px}
.bg-transparent .bt{background:#141a28e6}.bg-room .bt{background:#17120ecc}
.bt.on,.bg-transparent .bt.on,.bg-room .bt.on,.bg-theme .bt.on{background:var(--ac);color:#1c0d02}
.tls{display:grid;grid-template-columns:repeat(auto-fill,minmax(128px,1fr));gap:8px;margin-top:10px}.tl{background:#ffffff0f;border-radius:14px;min-width:0;overflow:hidden}.bg-theme .tl{background:rgba(127,127,127,.14)}.tl button{display:block;width:100%;text-align:left;padding:10px 12px}.tn{display:flex;align-items:center;gap:6px;font-size:13px;--mdc-icon-size:18px}.tn ha-icon{flex:none}.tn span{opacity:.8;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.tl b{display:block;font-size:22px;margin-top:4px;font-variant-numeric:tabular-nums;white-space:nowrap}.tl .hm{display:flex;align-items:center;gap:5px;padding:0 12px 10px;min-height:30px;font-size:14px;font-weight:600;color:#4fb0ff;--mdc-icon-size:17px}
.chips{display:flex;flex-wrap:wrap;gap:7px}.chip{display:flex;align-items:center;gap:6px;padding:7px 11px;min-height:34px;border-radius:99px;background:#ffffff10;font-size:13px;--mdc-icon-size:16px}
.bg-transparent .chip,.bg-room .chip{background:#141a28e6}.bg-theme .chip{background:rgba(127,127,127,.14)}
.chip ha-icon{color:var(--ac)}
.msg{padding:26px 12px;text-align:center;font-size:15px}
.hz .main{flex-direction:row;align-items:center;gap:22px}.hz .stage{flex:0 0 46%;margin:0}.hz .panel{flex:1}
dialog{border:0;padding:0;background:none;color:#fff;max-width:none;max-height:none;width:100%;height:100%;margin:0;overflow:hidden}
dialog::backdrop{background:#000a;backdrop-filter:blur(3px)}
.sheet{position:absolute;left:50%;transform:translateX(-50%);bottom:0;width:min(100%,480px);max-height:88%;overflow:auto;box-sizing:border-box;background:linear-gradient(170deg,#252e43,#121722);border-radius:26px 26px 0 0;padding:16px 18px calc(22px + env(safe-area-inset-bottom));font-family:var(--ha-font-family-body,var(--paper-font-body1_-_font-family,Roboto,sans-serif))}
@media(min-width:700px) and (min-height:560px){.sheet{bottom:auto;top:50%;transform:translate(-50%,-50%);border-radius:26px;padding-bottom:22px}}
.tabs{display:flex;gap:5px;margin:14px 0 16px;background:#0004;border-radius:15px;padding:4px}
.tabs button{flex:1 1 auto;padding:0 4px;height:42px;border-radius:12px;font-size:13px;font-weight:600;opacity:.75;white-space:nowrap}@media(max-width:430px){.tabs{gap:1px;padding:4px 3px;overflow-x:auto;scrollbar-width:none}.tabs button{font-size:12px;padding:0 3px;letter-spacing:-.01em}}.tabs button.on{background:#ffffff1f;opacity:1}
.dial{display:flex;align-items:center;justify-content:center;gap:22px;margin:8px 0 4px}.dial .rnd{width:62px;height:62px;--mdc-icon-size:30px}
.dial .v{font-size:58px;font-weight:700;min-width:140px;text-align:center;font-variant-numeric:tabular-nums}.dial .v small{font-size:.45em}
input[type=range]{width:100%;height:34px;accent-color:var(--ac);margin:8px 0;touch-action:pan-x}
.sub{text-align:center;opacity:.75;font-size:14px;margin-bottom:10px}
.li{display:flex;width:100%;align-items:center;gap:12px;padding:12px 4px;border-bottom:1px solid #ffffff14;text-align:left;font-size:15px;min-height:46px;box-sizing:border-box;--mdc-icon-size:21px}
.li ha-icon{color:var(--ac)}.li span{flex:1}.li b{font-weight:600}
.ask{text-align:center;padding:8px 0}.ask h3{margin:8px 0;font-size:20px}.ask p{opacity:.8;font-size:14px;line-height:1.45}.ask .btns{margin-top:18px}
.au{display:flex;align-items:center;gap:10px;min-height:46px;border-bottom:1px solid #8884}.au:last-child{border:0}.aun{flex:1;min-width:0;display:flex;align-items:center;gap:9px;text-align:left;font-size:14px;font-weight:500;min-height:44px;--mdc-icon-size:19px}.aun ha-icon{color:var(--ac);flex:none}
.sw{width:46px;height:27px;border-radius:99px;background:#8888;position:relative;flex:none;transition:background .2s}.sw i{position:absolute;left:3px;top:3px;width:21px;height:21px;border-radius:50%;background:#fff;transition:transform .2s}.sw.on{background:var(--ac)}.sw.on i{transform:translateX(19px)}
.rnd.sm{width:38px;height:38px;--mdc-icon-size:21px}.fr{display:flex;align-items:center;justify-content:space-between;gap:10px;min-height:50px}.ck{display:flex;align-items:center;gap:10px;font-size:15px;cursor:pointer}.ck input{width:21px;height:21px;accent-color:var(--ac);flex:none;margin:0}
input[type=time]{background:#ffffff14;color:#fff;border:0;border-radius:12px;height:44px;padding:0 12px;font:inherit;font-size:18px;font-weight:600;color-scheme:dark}input[type=time]:disabled{opacity:.35}
.mini{display:flex;align-items:center;gap:8px}.mini button{width:42px;height:42px;border-radius:50%;background:#ffffff1a;font-size:22px}.mini b{min-width:52px;text-align:center;font-size:17px}
.soot{opacity:.96}
.pour{display:none;pointer-events:none}.pour.has{display:block}.pour .sk,.pour .str,.pour .hp{opacity:0}.hatch{left:69%;width:20%;top:14%;height:9%;display:none}.pour.has+.hatch{display:block}
.pour.go .lid{animation:lid 10s ease-in-out both}.pour.go .sk{animation:sk 10s ease-in-out both}.pour.go .str{animation:str 10s linear both}.pour.go .hp{animation:hp 10s linear both}.pour.go .pf{animation:pf .56s linear infinite}
@keyframes lid{0%,3%{transform:scaleY(1)}11%,76%{transform:scaleY(-1.05)}85%,100%{transform:scaleY(1)}}
@keyframes sk{0%,7%{transform:translate(60px,-34px) rotate(-70deg);opacity:0}15%{transform:translate(12px,-10px) rotate(-85deg);opacity:1}24%,62%{transform:rotate(-143deg);opacity:1}43%{transform:rotate(-146deg) translateX(1.5px)}72%{transform:translate(12px,-10px) rotate(-85deg);opacity:1}80%,100%{transform:translate(60px,-34px) rotate(-70deg);opacity:0}}
@keyframes str{0%,22%{opacity:0}24%,63%{opacity:1}65%,100%{opacity:0}}
@keyframes hp{0%,24%{opacity:0;transform:translateY(14px)}60%,76%{opacity:1;transform:none}84%,100%{opacity:0}}
@keyframes pf{0%{transform:rotate(var(--r)) translateY(0) rotate(0)}100%{transform:rotate(var(--r)) translateY(46px) rotate(150deg)}}
.stage.pouring .t-smoke{top:37.5%}
.clean{position:absolute;inset:0;z-index:4;pointer-events:none;perspective:260cqi;perspective-origin:50% 60%}.clean>svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}.door{position:absolute}.door svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}.door canvas{position:absolute}
.stage.open .dr,.stage.open .soot{visibility:hidden}.stage.open .glass:after{display:none}
.t-pel.due{background:#b3301f;border-color:#ff9a8a}.t-pel.due ha-icon{color:#fff}
.t-ash{left:0;top:84%}.t-ash.due{background:#b3301f;border-color:#ff9a8a}.t-ash.due ha-icon{color:#fff}
.bar{height:9px;border-radius:9px;background:#8884;overflow:hidden;margin:9px 0 8px}.bar i{display:block;height:100%;border-radius:9px;background:var(--ac)}.due .bar i,.bar.due i{background:#ff5b49}
.cl{display:block;width:100%;text-align:left}.cl .sm{font-size:13px;opacity:.8}.due .cl .cap{opacity:1;font-weight:700;font-size:14px}
.gauge{text-align:center}.gauge .v{font-size:52px;font-weight:700;line-height:1.1;font-variant-numeric:tabular-nums}.gauge .v small{font-size:.45em}
.fl{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:52px;border-bottom:1px solid #ffffff14;font-size:14.5px}.fl span{flex:1}.fl em{font-style:normal;opacity:.7;font-size:13px;width:38px}.fl input{width:78px;height:42px;box-sizing:border-box;background:#ffffff14;color:#fff;border:0;border-radius:12px;text-align:right;padding:0 10px;font:inherit;font-size:17px;font-weight:600}.fl input[type=time]{width:136px}.fl.bad input{outline:2px solid #ff6b60}
.sh{margin:18px 0 2px;font-weight:700;font-size:14px;color:var(--ac)}
.toast{color:#ff8f86;font-size:13px;text-align:center}
.noan:not(.play) *{animation:none!important}.noan .smk,.noan .heat{display:none}
@media(prefers-reduced-motion:reduce){.heat i,.smk i,.led,.busy .pill i{animation:none}}
`;

let UID = 0;
class StovePlusCard extends HTMLElement {
  constructor() { super(); this.attachShadow({ mode: 'open' }); this._u = 'st' + (++UID); this._pend = {}; this._tab = null;
    const R = this.shadowRoot;
    R.addEventListener('click', e => { if (e.target.tagName === 'DIALOG') return this._closeDlg(); const b = e.composedPath().find(n => n.dataset && n.dataset.a); if (b && !b.disabled) this._act(b.dataset.a, b.dataset.v); });
    R.addEventListener('input', e => { const q = e.target.dataset && e.target.dataset.k; if (q && this._k) { this._k[q] = e.target.value; e.target.closest('.fl').classList.remove('bad'); const x = R.querySelector('.kest'); if (x) x.textContent = this._ashEst(); return; } if (e.target.type !== 'range') return; this._drag = true; const v = R.querySelector('.dial .v'); if (v) v.innerHTML = this._n(+e.target.value, e.target.dataset.r === 'target' ? this._c.decimals : 0) + `<small>${esc(e.target.dataset.u || '')}</small>`; });
    R.addEventListener('change', e => { const k = e.target.dataset && e.target.dataset.f; if (k && this._f) { if (e.target.type === 'checkbox') { this._f[k] = e.target.checked; this._sheet(this._data(), true); } else this._f[k] = e.target.value; return; } if (e.target.type !== 'range') return; this._drag = false; e.target.dataset.r === 'target' ? this._setTarget(+e.target.value, true) : this._act(e.target.dataset.r, e.target.value); });
  }
  static getStubConfig(hass) {
    const c = Object.keys((hass && hass.states) || {}).filter(e => dom(e) === 'climate');
    return { entity: c.find(e => /stove|stufa|pellet|poele|ofen|hottoh|fire/.test(e)) || c[0] || '' };
  }
  static getConfigForm() {
    const l = (document.querySelector('home-assistant')?.hass?.language || navigator.language || 'en').startsWith('it') ? 'it' : 'en';
    const sel = (name, ...v) => ({ name, selector: { select: { mode: 'dropdown', options: v.map(x => ({ value: x, label: OPT[l][x] || x })) } } });
    const bool = name => ({ name, selector: { boolean: {} } }), text = name => ({ name, selector: { text: {} } });
    const n = (name, min, max, step, unit) => ({ name, selector: { number: { min, max, step, mode: 'slider', unit_of_measurement: unit } } });
    const ent = (name, ...domain) => ({ name, selector: { entity: { domain } } });
    const grid = schema => ({ type: 'grid', name: '', schema }), exp = (name, icon, schema) => ({ type: 'expandable', name, title: LBL[l][name], icon, flatten: true, schema });
    const rgb = name => ({ name, selector: { color_rgb: {} } });
    const cols = ['black', 'anthracite', 'grey', 'white', 'ivory', 'red', 'brown', 'green', 'blue', 'stone', 'custom'];
    return {
      schema: [
        ent('entity', 'climate', 'water_heater'), grid([text('name'), sel('language', 'auto', 'it', 'en')]),
        exp('_look', 'mdi:palette', [grid([sel('shape', 'round', 'slim', 'square', 'classic'), sel('finish', 'slots', 'smooth', 'tiles'), sel('front_style', 'auto', 'steel', 'glass'), sel('color', ...cols), rgb('custom_color'), sel('front_color', 'same', ...cols), rgb('custom_front_color'), sel('top_color', 'same', ...cols), rgb('custom_top_color'), sel('window_shape', 'tall', 'wide', 'arch'), sel('handle', 'right', 'left', 'knob', 'none'), sel('background', 'dark', 'transparent', 'room', 'theme', 'custom'), text('custom_background'), sel('decoration', 'none', 'auto', 'christmas'), bool('show_pipe')]), n('scale', 50, 100, 5, '%')]),
        exp('_brand', 'mdi:label', [grid([text('brand'), text('model'), sel('brand_style', 'plain', 'plate', 'engraved'), sel('brand_font', 'sans', 'serif', 'script'), rgb('brand_color')]), n('brand_size', 7, 22, 1, 'px')]),
        exp('_parts', 'mdi:format-paint', [grid(['handle_color', 'frame_color', 'grille_color', 'pipe_color', 'glass_color'].map(rgb))]),
        exp('_fire', 'mdi:fire', [grid([sel('fuel', 'pellet', 'wood', 'gas'), sel('flame_color', 'natural', 'blue', 'green', 'purple'), sel('flame_mode', 'real', 'always', 'never')]), n('flame_size', 50, 130, 5, '%'), n('flame_speed', 40, 180, 10, '%'), grid([bool('sparks'), bool('show_heat'), bool('show_smoke'), bool('glow'), sel('animations', 'full', 'light', 'off')])]),
        exp('_disp', 'mdi:clock-digital', [grid([sel('display_color', 'amber', 'white', 'cyan', 'green', 'red'), sel('display_main', 'room', 'target'), { name: 'decimals', selector: { number: { min: 0, max: 1, mode: 'box' } } }, bool('show_status')])]),
        exp('_ctl', 'mdi:gesture-tap-button', [grid([sel('layout', 'auto', 'vertical', 'horizontal'), sel('controls', 'full', 'compact', 'none'), rgb('accent_color'), ...['step', 'min_temp', 'max_temp'].map(k => ({ name: k, selector: { number: { min: k === 'step' ? .1 : 0, max: k === 'step' ? 5 : 90, step: .1, mode: 'box' } } })), bool('confirm'), bool('show_badges'), bool('show_power'), bool('show_schedule')])]),
        exp('_pel', 'mdi:sack', [grid([bool('show_pellet'), bool('pour_animation')])]),
        exp('_clean', 'mdi:broom', [grid([bool('show_cleaning'), bool('clean_animation')]), n('dirt_level', 0, 150, 10, '%')]),
        exp('_extra', 'mdi:thermometer-plus', [text('extra_title'), { name: 'extra', selector: { object: { multiple: true, reorder: true, label_field: 'entity', description_field: 'name', fields: { entity: { label: LBL[l].x_entity, required: true, selector: { entity: {} } }, name: { label: LBL[l].x_name, selector: { text: {} } }, humidity: { label: LBL[l].x_humidity, selector: { entity: { domain: 'sensor', device_class: 'humidity' } } }, icon: { label: LBL[l].x_icon, selector: { icon: {} } }, place: { label: LBL[l].x_place, selector: { select: { mode: 'dropdown', options: ['tile', 'chip', 'stove'].map(v => ({ value: v, label: OPT[l][v] })) } } } } } } }]),
        exp('_ent', 'mdi:format-list-bulleted', [bool('autodetect'), ent('power', 'switch', 'input_boolean'), ent('status', 'sensor', 'input_select', 'select'), ent('power_level', 'number', 'select', 'input_number', 'input_select', 'sensor'), ent('fan', 'select', 'number', 'fan', 'input_number', 'input_select'), ent('eco', 'switch', 'input_boolean'), ent('chrono', 'switch', 'input_boolean'), ent('room_temperature', 'sensor'), ent('target_temperature', 'number', 'input_number'), ent('smoke_temperature', 'sensor'), ent('smoke_fan', 'sensor'), ent('water_temperature', 'sensor'), ent('pellet_level', 'sensor'), ent('pump', 'binary_sensor')])
      ],
      computeLabel: s => LBL[l][s.name] || s.title || s.name
    };
  }
  setConfig(c) {
    if (!c || typeof c !== 'object') throw new Error('Configurazione non valida / Invalid configuration');
    this._c = { ...DEF, ...c }; this._built = false; this._sig = ''; if (this._hass) this._render();
  }
  getCardSize() { return 12; }
  getGridOptions() { return { columns: 12, min_columns: 6, rows: 'auto' }; }
  set hass(h) {
    const old = this._hass; this._hass = h; if (!this._c) return;
    if (old && Object.keys(old.states).length !== Object.keys(h.states).length) this._relT = 0;
    if (!this._e || !old || old.entities !== h.entities || Object.keys(old.states).length !== Object.keys(h.states).length) this._e = null;
    if (!this._built || !this._e || this._watch().some(id => old.states[id] !== h.states[id])) this._render();
  }
  get hass() { return this._hass; }
  connectedCallback() {
    this._ro = new ResizeObserver(() => this._fit()); this._ro.observe(this);
    this._io = new IntersectionObserver(e => this._fire && this._fire.visible(e[e.length - 1].isIntersecting && !document.hidden)); this._io.observe(this);
    this._vh = () => this._fire && this._fire.visible(!document.hidden); document.addEventListener('visibilitychange', this._vh);
    if (this._c && this._hass) this._render();
  }
  disconnectedCallback() { this._ro?.disconnect(); this._io?.disconnect(); document.removeEventListener('visibilitychange', this._vh); this._fire?.stop(); clearTimeout(this._tt); this._closeDlg(); this._built = false; }

  /* ── Dati / Data ── */
  _watch() { return [this._c.entity, ...Object.values(this._e || {}), ...(this._c.show_cleaning === false ? [] : [...Object.values(this._ashIds()), this._ashAuto()?.entity_id]), ...(this._tankOn ? [...Object.values(this._tankIds()), this._autoBy(this._tankUid)?.entity_id] : []), ...this._autos().map(a => a.id), ...this._extra().flatMap(x => [x.id, x.hum])].filter(Boolean); }
  get T() { const l = this._c.language; return TXT[l === 'auto' || !TXT[l] ? ((this._hass?.locale?.language || this._hass?.language || 'en').startsWith('it') ? 'it' : 'en') : l]; }
  get _loc() { return this._hass?.locale?.language || this._hass?.language || 'en'; }
  _s(role) { const id = this._e[role]; return id ? this._hass.states[id] : undefined; }
  _fmt(e) { return !live(e) ? '–' : this._hass.formatEntityState ? this._hass.formatEntityState(e) : e.state + (e.attributes.unit_of_measurement ? ' ' + e.attributes.unit_of_measurement : ''); }
  _n(v, d = this._c.decimals) { return v === null ? '–' : v.toLocaleString(this._loc, { minimumFractionDigits: d, maximumFractionDigits: d }); }
  /* ── Programmazione / Schedules: vere automazioni di Home Assistant ── */
  get _slug() { return String(this._c.entity || this._c.power || 'stove').split('.')[1].toLowerCase().replace(/[^a-z0-9_]/g, '_'); }
  _autos() {
    if (!this._hass || this._c.show_schedule === false) return []; const pre = 'stove_plus_' + this._slug + '_', out = [], S = this._hass.states;
    for (const id in S) if (id.startsWith('automation.') && ![this._ashUid, this._tankUid].includes(S[id].attributes.id)) { const own = String(S[id].attributes.id || '').startsWith(pre); if (own || (this._rel || []).includes(id)) out.push({ id, uid: S[id].attributes.id, own, on: S[id].state === 'on', dead: S[id].state === 'unavailable', name: S[id].attributes.friendly_name || id }); }
    return out.sort((a, b) => b.own - a.own || a.name.localeCompare(b.name));
  }
  async _related() {
    if (!this._hass?.callWS || this._c.show_schedule === false || Date.now() - (this._relT || 0) < 60000) return; this._relT = Date.now();
    const ids = [...new Set([this._c.entity, ...['power', 'power_level', 'fan', 'eco', 'chrono', 'status'].map(k => this._e && this._e[k])].filter(Boolean))], set = new Set();
    await Promise.all(ids.map(async id => { try { ((await this._hass.callWS({ type: 'search/related', item_type: 'entity', item_id: id })).automation || []).forEach(a => set.add(a)); } catch (e) { /* non disponibile / not available */ } }));
    const n = [...set].sort(); if (n.join() !== (this._rel || []).join()) { this._rel = n; this._render(); }
  }
  _dayTxt(days) { const o = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'], n = i => new Date(2024, 0, 1 + i).toLocaleDateString(this._loc, { weekday: 'short' }).replace('.', ''), x = o.map((d, i) => days.includes(d) ? i : -1).filter(i => i >= 0); if (x.length === 7) return this.T.every; return x.length > 2 && x[x.length - 1] - x[0] === x.length - 1 ? `${n(x[0])}–${n(x[x.length - 1])}` : x.map(n).join(' '); }
  _shift(days, k) { const o = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun']; return days.map(d => o[(o.indexOf(d) + k + 7) % 7]).sort((a, b) => o.indexOf(a) - o.indexOf(b)); }
  _toAuto(f) {
    const T = this.T, c = this._c, e = this._e, act = [], trg = [], ch = [];
    const sw = on => e.power ? { action: `${dom(e.power)}.turn_${on ? 'on' : 'off'}`, target: { entity_id: e.power } } : dom(c.entity) === 'water_heater' ? { action: `water_heater.turn_${on ? 'on' : 'off'}`, target: { entity_id: c.entity } } : { action: 'climate.set_hvac_mode', target: { entity_id: c.entity }, data: { hvac_mode: on ? 'heat' : 'off' } };
    if (f.useOn) {
      trg.push({ trigger: 'time', at: f.on + ':00', id: 'stove_on' }); act.push(sw(true));
      if (f.useT) act.push(e.target_temperature ? { action: `${dom(e.target_temperature)}.set_value`, target: { entity_id: e.target_temperature }, data: { value: f.temp } } : { action: `${dom(c.entity)}.set_temperature`, target: { entity_id: c.entity }, data: { temperature: f.temp } });
      if (f.power !== '') { const D = dom(e.power_level); act.push(/select/.test(D) ? { action: `${D}.select_option`, target: { entity_id: e.power_level }, data: { option: f.power } } : { action: `${D}.set_value`, target: { entity_id: e.power_level }, data: { value: +f.power } }); }
      const cond = [{ condition: 'trigger', id: 'stove_on' }, { condition: 'time', weekday: f.days }];
      if (f.cold && f.useT) cond.push(e.room_temperature ? { condition: 'numeric_state', entity_id: e.room_temperature, below: f.temp } : { condition: 'numeric_state', entity_id: c.entity, attribute: 'current_temperature', below: f.temp });
      ch.push({ conditions: cond, sequence: act });
    }
    if (f.useOff) { trg.push({ trigger: 'time', at: f.off + ':00', id: 'stove_off' }); ch.push({ conditions: [{ condition: 'trigger', id: 'stove_off' }, { condition: 'time', weekday: f.useOn && f.off < f.on ? this._shift(f.days, 1) : f.days }], sequence: [sw(false)] }); }
    const nm = c.name || (c.entity && this._hass.states[c.entity]?.attributes.friendly_name) || 'Stove';
    return { alias: `${nm} · ${f.useOn ? '🔥 ' + f.on : ''}${f.useOn && f.useOff ? ' → ' : ''}${f.useOff ? '⏻ ' + f.off : ''} · ${this._dayTxt(f.days)}`, description: T.desc2, triggers: trg, conditions: [], actions: [{ choose: ch }], mode: 'queued' };
  }
  _fromAuto(a) {
    try {
      const f = this._blank(); f.useOn = f.useOff = f.useT = f.cold = false; f.power = ''; f.days = null;
      const tr = a.triggers || [], ch = a.actions[0].choose; if (a.actions.length !== 1 || (a.conditions || []).length || !tr.length || tr.length !== ch.length) return null;
      for (const t of tr) { const k = { stove_on: 'On', stove_off: 'Off' }[t.id]; if (!k || t.trigger !== 'time' || !/^\d\d:\d\d(:00)?$/.test(t.at)) return null; f['use' + k] = true; f[k.toLowerCase()] = t.at.slice(0, 5); }
      for (const b of ch) {
        const id = b.conditions[0].id, days = b.conditions[1].weekday;
        if (id === 'stove_on') { f.days = days; f.cold = b.conditions.length > 2; for (const s of b.sequence.slice(1)) { if (s.data.temperature !== undefined || s.target.entity_id === this._e.target_temperature) { f.useT = true; f.temp = s.data.temperature ?? s.data.value; } else f.power = String(s.data.value ?? s.data.option); } }
        else if (!f.days) f.days = f.useOn && f.off < f.on ? this._shift(days, -1) : days;
      }
      const same = x => JSON.stringify([x.triggers, x.actions]); f.days = [...f.days]; return same(this._toAuto(f)) === same(a) ? f : null;
    } catch (e) { return null; }
  }
  _blank() { const d = this._data(); return { uid: null, useOn: true, on: '06:30', useOff: true, off: '22:00', days: ['mon', 'tue', 'wed', 'thu', 'fri'], useT: d.target !== null, temp: d.target ?? 20, power: '', cold: false, err: '' }; }
  async _editAuto(uid) {
    if (!uid) this._f = this._blank();
    else { try { const f = this._fromAuto(await this._hass.callApi('GET', `config/automation/config/${encodeURIComponent(uid)}`)); if (f) { f.uid = uid; this._f = f; } else { this._note = this.T.custom; } } catch (e) { this._note = this.T.failed; } }
    this._sheet(this._data(), true);
  }
  async _saveAuto() {
    const f = this._f, T = this.T; if (!f || f.busy) return; f.err = '';
    if ((!f.useOn && !f.useOff) || !f.days.length || (f.useOn && !f.on) || (f.useOff && !f.off)) f.err = T.needOne; else if (f.useOn && f.useOff && f.on === f.off) f.err = T.sameT;
    if (!f.err) { f.busy = true; try { await this._hass.callApi('POST', `config/automation/config/${f.uid || 'stove_plus_' + this._slug + '_' + Date.now()}`, this._toAuto(f)); this._f = null; this._relT = 0; } catch (e) { f.err = T.failed + (e?.body?.message ? ': ' + e.body.message : ''); } f.busy = false; }
    this._sheet(this._data(), true);
  }
  async _delAuto(uid) { try { await this._hass.callApi('DELETE', `config/automation/config/${encodeURIComponent(uid)}`); this._f = null; } catch (e) { this._note = this.T.failed; } this._ask = null; this._sheet(this._data(), true); }
  _goto(uid) { this._closeDlg(); history.pushState(null, '', `/config/automation/edit/${encodeURIComponent(uid)}`); window.dispatchEvent(new CustomEvent('location-changed', { detail: { replace: false } })); }
  _autoRow(a, adm) { return `<div class="au"><button class="aun" data-a="${a.own && adm ? 'aedit' : adm && a.uid ? 'aopen' : 'more'}" data-v="${esc(a.own && adm ? a.uid : adm && a.uid ? a.uid : a.id)}"><ha-icon icon="mdi:${a.own ? 'clock-outline' : 'robot'}"></ha-icon><span>${esc(a.own ? a.name.split(' · ').slice(1).join(' · ') || a.name : a.name)}</span></button><button class="sw ${a.on ? 'on' : ''}" role="switch" aria-checked="${a.on}" aria-label="${esc(a.name)}" data-a="atog" data-v="${esc(a.id)}" ${a.dead ? 'disabled' : ''}><i></i></button></div>`; }
  _schedTab(d) {
    const T = this.T, adm = this._hass.user?.is_admin !== false && !!this._hass.callApi, f = this._f;
    if (f) {
      const dl = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'], ck = (k, t) => `<label class="ck"><input type="checkbox" data-f="${k}" ${f[k] ? 'checked' : ''}><span>${t}</span></label>`;
      return `<div class="cap" style="font-size:15px;opacity:1;font-weight:600">${f.uid ? T.edit : T.newS}</div>
        <div class="fr">${ck('useOn', T.onAt)}<input type="time" data-f="on" aria-label="${T.onAt}" value="${f.on}" ${f.useOn ? '' : 'disabled'}></div><div class="fr">${ck('useOff', T.offAt)}<input type="time" data-f="off" aria-label="${T.offAt}" value="${f.off}" ${f.useOff ? '' : 'disabled'}></div>
        <div class="cap" style="margin-top:12px">${T.days}</div><div class="seg">${dl.map((x, i) => `<button data-a="fday" data-v="${x}" class="${f.days.includes(x) ? 'on' : ''}" aria-pressed="${f.days.includes(x)}">${new Date(2024, 0, 1 + i).toLocaleDateString(this._loc, { weekday: 'short' }).slice(0, 3)}</button>`).join('')}</div>
        ${f.useOn ? (d.target !== null ? `<div class="fr" style="margin-top:12px">${ck('useT', T.setT)}${f.useT ? `<div class="mini"><button data-a="ftemp" data-v="-1" aria-label="−">−</button><b>${this._n(+f.temp)}°</b><button data-a="ftemp" data-v="1" aria-label="+">+</button></div>` : ''}</div>${f.useT ? `<div class="fr">${ck('cold', T.cold)}</div>` : ''}` : '') + (d.power && d.power.opts && !d.power.ro ? `<div class="cap" style="margin-top:12px">${T.setP}</div><div class="seg"><button data-a="fpow" data-v="" style="flex:2" class="${f.power === '' ? 'on' : ''}">${T.keep}</button>${d.power.opts.map(o => `<button data-a="fpow" data-v="${esc(o)}" class="${o === f.power ? 'on' : ''}">${esc(o)}</button>`).join('')}</div>` : '') + `<div class="sub" style="margin:14px 0 0;font-size:12.5px;text-align:left">⚠️ ${T.safe}</div>` : ''}
        ${f.err ? `<div class="toast" style="margin-top:10px">⚠️ ${esc(f.err)}</div>` : ''}<div class="btns" style="margin-top:16px"><button class="bt" data-a="fcancel">${T.cancel}</button>${f.uid ? `<button class="bt" data-a="adel" data-v="${esc(f.uid)}"><ha-icon icon="mdi:delete-outline"></ha-icon>${T.del}</button>` : ''}<button class="bt on" data-a="fsave">${T.save}</button></div>`;
    }
    const all = this._autos(), own = all.filter(a => a.own), oth = all.filter(a => !a.own); let b = '';
    if (own.length) b += `<div class="cap">${T.own}</div>${own.map(a => this._autoRow(a, adm)).join('')}`;
    if (oth.length) b += `<div class="cap" style="margin-top:14px">${T.others}</div>${oth.map(a => this._autoRow(a, adm)).join('')}`;
    if (!all.length) b += `<div class="sub" style="padding:14px 0 4px">${T.none}</div>`;
    if (d.on !== null && this._s('chrono')?.state === 'on') b += `<div class="sub" style="font-size:12.5px;margin:12px 0 0">⚠️ ${T.chronoOn}</div>`;
    if (this._note) b += `<div class="toast" style="margin-top:10px">${esc(this._note)}</div>`;
    return b + (adm ? `<button class="bt" style="width:100%;margin-top:14px" data-a="aedit" data-v=""><ha-icon icon="mdi:plus"></ha-icon>${T.add}</button>` : `<div class="sub" style="margin-top:12px">${T.admin}</div>`) + `<div class="sub" style="margin:12px 0 0;font-size:12px">${T.schedNote}</div>`;
  }
  /* ── Pulizia e cenere: contatori e automazione in Home Assistant, cosi' il calcolo va avanti anche a plancia chiusa / HA helpers and automation keep counting with the dashboard closed ── */
  get _ashUid() { return 'stove_plus_ash_' + this._slug; }
  _ashIds() { const b = 'stove_plus_' + this._slug; return { kg: `input_number.${b}_pellet`, h: `input_number.${b}_hours`, set: `input_text.${b}_ash`, dt: `input_datetime.${b}_cleaned` }; }
  _autoBy(uid) { const S = this._hass.states, m = this._am = this._am || {}, id = m[uid]; if (id && S[id]?.attributes.id === uid) return S[id]; for (const x in S) if (x.startsWith('automation.') && S[x].attributes.id === uid) { m[uid] = x; return S[x]; } return null; }
  _ashAuto() { return this._autoBy(this._ashUid); }
  get _ashOn() { return this._c.show_cleaning !== false && this._c.fuel !== 'gas'; }
  _ash(d) {
    if (!this._ashOn) return null; const S = this._hass.states, I = this._ashIds(), kg = S[I.kg] && num(S[I.kg].state); if (kg === null || kg === undefined || !S[I.set]) return null;
    const p = ashSet(S[I.set].state), full = ashFull(p), ratio = kg / full, hrs = num(S[I.h]?.state) ?? 0, ts = num(S[I.dt]?.attributes.timestamp), days = ts ? (Date.now() / 1000 - ts) / 86400 : null, au = this._ashAuto();
    const day = t => { const x = new Date(t); return Date.UTC(x.getFullYear(), x.getMonth(), x.getDate()) / 864e5; }, ago = ts ? Math.max(0, day(Date.now()) - day(ts * 1000)) : null;
    const left = Math.max(0, full * p.w / 100 - kg), rate = ['heating', 'ignition'].includes(d.phase) ? this._ashRate(d, p) : hrs > 5 ? kg / hrs : (p.a + p.b) / 2, perDay = days >= 1 && kg > 0 ? kg / days : null;
    let inD = perDay ? Math.round(left / perDay) : null; if (p.g && days !== null) { const m = Math.max(0, Math.ceil(p.g - days)); inD = inD === null ? null : Math.min(inD, m); }
    return { p, kg, full, ratio, hrs, ago, g: ratio * p.l * p.d, inD, inH: Math.round(left / rate), due: ratio * 100 >= p.w || (p.g > 0 && days !== null && days >= p.g), gone: !au, paused: au && au.state === 'off' };
  }
  /* Da dove leggere la potenza, valido sia nella card sia nell'automazione / Power source shared by card and automation */
  _ashLv() {
    const e = this._s('power_level'), id = this._e.power_level, D = id ? dom(id) : '', at = e ? e.attributes : {};
    if (!id) return this._c.entity && num(this._hass.states[this._c.entity]?.attributes.power_level) !== null ? { id: this._c.entity, attr: 'power_level', lo: 1, hi: 5 } : null;
    if (/select/.test(D)) { const o = (at.options || []).map(String), n = o.filter(x => x.trim() !== '' && !isNaN(x)).map(Number).filter(x => x > 0); if (n.length > 1) return { id, lo: Math.min(...n), hi: Math.max(...n) }; const list = o.filter(x => !/auto|off|spent/i.test(x)); return list.length > 1 ? { id, list } : { id, lo: 1, hi: 5 }; }
    if (D === 'sensor') return at.unit_of_measurement === '%' ? { id, lo: 0, hi: 100 } : { id, lo: 1, hi: 5 };
    const mn = num(at.min) ?? 1, mx = num(at.max) ?? 5; return { id, lo: mn === 0 && mx <= 10 ? 1 : mn, hi: mx };
  }
  _ashRate(d, p) {
    if (d.phase === 'ignition') return p.a; if (d.phase !== 'heating') return 0;
    const L = this._ashLv(); let q = .5; if (L) { const e = this._hass.states[L.id], raw = e ? (L.attr ? e.attributes[L.attr] : e.state) : null; if (L.list) { const i = L.list.indexOf(raw); if (i >= 0) q = i / (L.list.length - 1); } else { const v = num(raw); if (v !== null) q = clamp((v - L.lo) / ((L.hi - L.lo) || 1), 0, 1); } }
    return p.a + (p.b - p.a) * q;
  }
  _ashTpl() {
    const c = this._c, e = this._e, J = x => JSON.stringify(x), bad = J(BAD), L = this._ashLv(), map = {}; for (const k in c.states || {}) map[k] = [].concat(c.states[k]).map(x => String(x).toLowerCase());
    let t = `{% set ns = namespace(f='') %}`;
    if (e.status) t += `{% set s = states(${J(e.status)}) | lower | trim %}{% if s not in ${bad} %}{% for f, l in ${J(map)}.items() %}{% if s in l %}{% set ns.f = f %}{% endif %}{% endfor %}{% if not ns.f and not s is search('^(no|nessun)[ _]?(error|alarm|allarme|errore)?$') %}{% for f, r in ${J(PHASES.map(([f, r]) => [f, r.source]))} %}{% if not ns.f and s is search(r) %}{% set ns.f = f %}{% endif %}{% endfor %}{% endif %}{% endif %}`;
    if (c.entity) t += `{% if not ns.f and states(${J(c.entity)}) not in ${bad} %}{% set ns.f = {'heating': 'heating', 'preheating': 'ignition', 'idle': 'idle', 'off': 'off', 'fan': 'cooling', 'defrosting': 'idle'}.get(state_attr(${J(c.entity)}, 'hvac_action') | string, '') %}{% endif %}`;
    t += `{% if not ns.f %}{% set ns.f = 'heating' if ${e.power ? `is_state(${J(e.power)}, 'on')` : c.entity ? `states(${J(c.entity)}) not in ${J(['off', ...BAD])}` : 'false'} else 'off' %}{% endif %}`;
    if (c.entity) t += `{% if states(${J(c.entity)}) in ['unavailable', 'unknown'] %}{% set ns.f = 'offline' %}{% endif %}`;
    t += `{% set q = 0.5 %}`;
    if (L) { const src = L.attr ? `state_attr(${J(L.id)}, ${J(L.attr)})` : `states(${J(L.id)})`; t += L.list ? `{% set l = ${J(L.list)} %}{% set v = ${src} %}{% set q = l.index(v) / ${L.list.length - 1} if v in l else 0.5 %}` : `{% set v = ${src} | float(-999) %}{% set q = 0.5 if v == -999 else [0, [1, (v - ${L.lo}) / ${(L.hi - L.lo) || 1}] | min] | max %}`; }
    return t + `{{ p.a + (p.b - p.a) * q if ns.f == 'heating' else p.a if ns.f == 'ignition' else 0 }}`;
  }
  _ashAutomation(p, phones, at) {
    const T = this.T, I = this._ashIds(), tag = this._ashUid, nm = String(this._c.name || this._hass.states[this._c.entity]?.attributes.friendly_name || 'Stove+').replace(/[{}%#]/g, ''), ev = 'STOVE_PLUS_CLEANED_' + this._slug.toUpperCase(), J = JSON.stringify;
    const pct = k => `{{ (${k} * p.p * 10 * p.k / (p.l * p.d) * 100) | round(5) }}`, days = `((as_timestamp(now()) - as_timestamp(states(${J(I.dt)}), as_timestamp(now()))) / 86400)`, [m1, m2, m3, m4, m5, m6] = T.nM;
    const msg = `${m1} {{ full | round(0) | int }}% (≈ {{ (kg1 * p.p * 10 * p.k) | round(0) | int }} g ${m2}). {{ states(${J(I.h)}) | float(0) | round(0) | int }} ${m3}, {{ kg1 | round(0) | int }} ${m4}. ${m5}: {{ ${days} | int }} ${m6}. ${T.cSafe}`;
    return { alias: `${nm} · ${T.nA}`, description: T.nD, mode: 'queued',
      triggers: [{ trigger: 'time_pattern', minutes: '/' + ASH_MIN, id: 'tick' }, { trigger: 'time', at: at + ':00', id: 'daily' }, { trigger: 'event', event_type: 'mobile_app_notification_action', event_data: { action: ev }, id: 'done' }, { trigger: 'numeric_state', entity_id: I.kg, below: .0005, id: 'reset' }],
      variables: { phones, p: `{% set t = states(${J(I.set)}) %}{{ (t if t[:1] == '{' else ${J(J(p))}) | from_json }}`, kg: `{{ states(${J(I.kg)}) | float(0) }}`, kgh: this._ashTpl(), before: pct('kg') },
      conditions: [{ condition: 'template', value_template: `{{ has_value(${J(I.kg)}) and (trigger.id != 'tick' or kgh | float(0) > 0) }}` }],
      actions: [
        { choose: [
          { conditions: [{ condition: 'trigger', id: 'tick' }], sequence: [{ action: 'input_number.set_value', target: { entity_id: I.kg }, data: { value: `{{ (kg + kgh * ${ASH_MIN} / 60) | round(4) }}` } }, { action: 'input_number.set_value', target: { entity_id: I.h }, data: { value: `{{ (states(${J(I.h)}) | float(0) + ${ASH_MIN} / 60) | round(3) }}` } }] },
          { conditions: [{ condition: 'trigger', id: 'done' }], sequence: [{ action: 'input_number.set_value', target: { entity_id: [I.kg, I.h] }, data: { value: 0 } }, { action: 'input_datetime.set_datetime', target: { entity_id: I.dt }, data: { datetime: `{{ now().strftime('%Y-%m-%d %H:%M:%S') }}` } }] },
          { conditions: [{ condition: 'trigger', id: 'reset' }], sequence: [{ action: 'persistent_notification.dismiss', data: { notification_id: tag } }, { repeat: { for_each: '{{ phones }}', sequence: [{ action: 'notify.{{ repeat.item }}', continue_on_error: true, data: { message: 'clear_notification', data: { tag } } }] } }] }
        ] },
        { variables: { kg1: `{{ states(${J(I.kg)}) | float(0) }}` } }, { variables: { full: pct('kg1') } },
        { condition: 'template', value_template: `{{ (trigger.id == 'tick' and before < p.w and full >= p.w) or (trigger.id == 'daily' and (full >= p.w or (p.g > 0 and ${days} >= p.g))) }}` },
        { action: 'persistent_notification.create', data: { notification_id: tag, title: `${nm}: ${T.nT}`, message: msg } },
        { repeat: { for_each: '{{ phones }}', sequence: [{ action: 'notify.{{ repeat.item }}', continue_on_error: true, data: { title: `${nm}: ${T.nT}`, message: msg, data: { tag, actions: [{ action: ev, title: T.cDone }] } } }] } }
      ] };
  }
  _dec(v) { return String(v).replace('.', (1.1).toLocaleString(this._loc).charAt(1)); }
  async _ashOpen() {
    const a = this._ash(this._data()), S = this._hass.states, p = a ? a.p : ASH, all = this._phones(); const k = { phones: a ? [] : all.slice(), at: '18:00', err: '', isNew: !a }; for (const x in ASH) k[x] = this._dec(p[x]); k.now0 = k.now = String(a ? Math.round(a.ratio * 100) : 0);
    if (S && this._ashAuto()) try { const o = await this._hass.callApi('GET', `config/automation/config/${this._ashUid}`); k.phones = (o.variables?.phones || []).slice(); k.at = (o.triggers || []).find(t => t.id === 'daily')?.at?.slice(0, 5) || k.at; } catch (e) { k.phones = null; k.err = this.T.failed; }
    if (k.phones === null) { this._note = this.T.failed; } else this._k = k; this._sheet(this._data(), true);
  }
  _phones() { return Object.keys(this._hass.services?.notify || {}).filter(x => x.startsWith('mobile_app_')); }
  _ashRead() { const o = {}, ASH_LIM = this._k.tank ? TANK_LIM : ASH_LIM0; let bad = null; for (const x in ASH_LIM) { const v = Number(String(this._k[x]).trim().replace(',', '.')); if (String(this._k[x]).trim() === '' || !Number.isFinite(v) || v < ASH_LIM[x][0] || v > ASH_LIM[x][1]) bad = bad || x; o[x] = v; } if (!bad && o.b < o.a) bad = 'b'; if (!bad && !this._k.tank && !/^\d\d:\d\d$/.test(this._k.at)) bad = 'at'; return { o, bad }; }
  _ashEst() { const { o, bad } = this._ashRead(); if (bad) return `${this.T.cBad}: ${(this._k.tank ? this.T.tf : this.T.cf)[bad][0]}`; if (this._k.tank) return this.T.tEst(this._n(o.c / o.a / o.k, 0), this._n(o.c / o.b / o.k, 0)); const f = ashFull(o); return this.T.cEst(this._n(f, 0), this._n(f / o.a, 0), this._n(f / o.b, 0)); }
  async _ashSave() {
    const k = this._k, T = this.T; if (!k || k.busy) return; if (k.tank) return this._tankSave(); const { o, bad } = this._ashRead(); k.bad = bad; k.err = bad ? `${T.cBad}: ${T.cf[bad][0]}` : '';
    if (!bad) {
      k.busy = true; this._sheet(this._data(), true);
      try {
        const I = this._ashIds(), h = () => this._hass, svc = (d, s, x) => h().callService(d, s, x), had = !!h().states[I.kg], hadDt = !!h().states[I.dt], nm = String(this._c.name || h().states[this._c.entity]?.attributes.friendly_name || 'Stove+'), N = { mode: 'box', min: 0, max: 1000000 };
        const mk = [[I.kg, { ...N, step: .0001, unit_of_measurement: 'kg', icon: 'mdi:grain' }], [I.h, { ...N, step: .001, unit_of_measurement: 'h', icon: 'mdi:timer-outline' }], [I.set, { min: 0, max: 255, mode: 'text', icon: 'mdi:tune' }], [I.dt, { has_date: true, has_time: true, icon: 'mdi:broom' }]];
        await this._mkHelpers(mk, nm, T.hN);
        const p = {}; for (const x in ASH) p[x] = o[x];
        await svc('input_text', 'set_value', { entity_id: I.set, value: JSON.stringify(p) });
        if (!had || k.now !== k.now0) await svc('input_number', 'set_value', { entity_id: I.kg, value: +(ashFull(p) * o.now / 100).toFixed(4) });
        await this._shareUse(this._tankIds().set, tankSet, p);
        if (!hadDt) await svc('input_datetime', 'set_datetime', { entity_id: I.dt, timestamp: Math.round(Date.now() / 1000) });
        this._e = null; this._data(); await h().callApi('POST', `config/automation/config/${this._ashUid}`, this._ashAutomation(p, k.phones, k.at)); this._k = null; this._relT = 0;
      } catch (e) { k.err = T.failed + (e?.body?.message || e?.message ? ': ' + (e?.body?.message || e.message) : ''); }
      k.busy = false;
    }
    this._sheet(this._data(), true); this._render();
  }
  _dirt(a) { return a ? Math.round(clamp(a.ratio, 0, 1.3) * clamp(num(this._c.dirt_level) ?? 100, 0, 150) / 2) / 50 : 0; }
  /* Porta la stufa in vista: i pulsanti stanno sotto il disegno / Bring the stove into view */
  _show() { const st = this.shadowRoot.querySelector('.stage'); requestAnimationFrame(() => st?.scrollIntoView({ behavior: 'smooth', block: 'center' })); return st; }
  _cleanPlay(q) {
    this._cl?.(true); this._cl = null; const st = this._show(); if (!st || !this._art) return;
    let on = true; const fin = runClean(st, this._art, q, q, (v, live) => { if (live) { const a = Math.round(v * 50) / 50; if (a !== this._ca) { this._ca = a; this._fire.set({ ...this._fa, ash: a, phase: 'off' }); } return; } on = false; this._cl = null; this._ca = null; this._sq = -1; this._sig = ''; if (this.isConnected) this._render(); });
    this._cl = on ? fin : null;
  }
  async _ashDone(v) {
    const a = this._ash(this._data()), I = this._ashIds(), svc = (d, s, x) => this._hass.callService(d, s, x); this._ask = null; if (!a) return;
    const q = this._dirt(a), play = this._c.clean_animation !== false && this._anim() !== 'off'; this._closeDlg(); if (play) this._cl = () => {}; /* tiene lo sporco finche' parte l'animazione / keep the dirt until it starts */
    try {
      if (v && a.ratio >= .2) await svc('input_text', 'set_value', { entity_id: I.set, value: JSON.stringify({ ...a.p, k: +clamp(a.p.k * (+v / 100) / a.ratio, ...ASH_LIM0.k).toFixed(2) }) });
      await svc('input_number', 'set_value', { entity_id: [I.kg, I.h], value: 0 }); await svc('input_datetime', 'set_datetime', { entity_id: I.dt, timestamp: Math.round(Date.now() / 1000) });
      if (play) this._cleanPlay(q);
    } catch (e) { this._cl = null; this._msg = this.T.failed; clearTimeout(this._mt); this._mt = setTimeout(() => { this._msg = ''; this._render(); }, 5000); }
    this._render();
  }
  async _mkHelpers(mk, nm, names) {
    const h = () => this._hass, miss = () => mk.some(([id]) => !h().states[id]);
    for (const [i, [id, x]] of mk.entries()) if (!h().states[id]) { await h().callWS({ type: dom(id) + '/create', name: id.split('.')[1], ...x }); try { await h().callWS({ type: 'config/entity_registry/update', entity_id: id, name: `${nm} · ${names[i]}` }); } catch (e) { /* resta il nome tecnico / keeps the technical name */ } }
    for (let i = 0; i < 40 && miss(); i++) await new Promise(r => setTimeout(r, 150));
    if (miss()) throw new Error('helpers');
  }
  /* Il consumo della stufa e' uno solo: se cambia in una scheda vale anche per l'altra / Consumption is shared by both tabs */
  async _shareUse(id, parse, p) { const e = this._hass.states[id]; if (e) await this._hass.callService('input_text', 'set_value', { entity_id: id, value: JSON.stringify({ ...parse(e.state), a: p.a, b: p.b }) }); }
  /* ── Livello del pellet / Pellet level ── */
  get _tankUid() { return 'stove_plus_tank_' + this._slug; }
  get _tankOn() { return this._c.show_pellet !== false && this._c.fuel === 'pellet'; }
  _tankIds() { const b = 'stove_plus_' + this._slug; return { kg: `input_number.${b}_tank`, set: `input_text.${b}_tank` }; }
  _tank(d) {
    if (!this._tankOn) return null; const S = this._hass.states, I = this._tankIds(), kg = S[I.kg] && num(S[I.kg].state), sig = LOWP.includes(String(this._s('status')?.state).toLowerCase());
    if (kg === null || kg === undefined || !S[I.set]) return { off: true, low: sig, sig };
    const p = tankSet(S[I.set].state), au = this._autoBy(this._tankUid), run = ['heating', 'ignition'].includes(d.phase), rate = (run ? this._ashRate(d, p) : (p.a + p.b) / 2) * p.k, pct = clamp(kg / p.c * 100, 0, 100);
    return { p, kg, pct, run, hrs: kg / rate, sig, low: sig || pct <= p.w, gone: !au, paused: au && au.state === 'off' };
  }
  _tankAutomation(p, phones) {
    const T = this.T, I = this._tankIds(), tag = this._tankUid, nm = String(this._c.name || this._hass.states[this._c.entity]?.attributes.friendly_name || 'Stove+').replace(/[{}%#]/g, ''), ev = 'STOVE_PLUS_FILLED_' + this._slug.toUpperCase(), J = JSON.stringify, now = `states(${J(I.kg)}) | float(0)`, st = this._e.status, [t1, m1, m2, b1, al] = T.tN;
    const msg = `{% if trigger.id == 'low' %}${T.tSig}. {% endif %}${m1} {{ left | round(0) | int }}% (≈ {{ (${now}) | round(1) }} kg){% if kgh | float(0) > 0 %}, {% set hh = (${now}) / kgh %}{{ '<1' if hh < 1 else '≈ ' ~ (hh | round(0) | int) }} ${m2}{% endif %}.`;
    return { alias: `${nm} · ${al}`, description: T.tD, mode: 'queued',
      triggers: [{ trigger: 'time_pattern', minutes: '/' + ASH_MIN, id: 'tick' }, { trigger: 'event', event_type: 'mobile_app_notification_action', event_data: { action: ev }, id: 'done' }, { trigger: 'state', entity_id: I.kg, id: 'load' }, ...(st ? [{ trigger: 'state', entity_id: st, to: LOWP, id: 'low' }] : [])],
      variables: { phones, p: `{% set t = states(${J(I.set)}) %}{{ (t if t[:1] == '{' else ${J(J(p))}) | from_json }}`, kg: `{{ ${now} }}`, kgh: this._ashTpl().replace(/\{\{ (p\.a \+ .*) \}\}$/, '{{ ($1) * p.k }}'), before: `{{ kg / p.c * 100 }}` },
      conditions: [{ condition: 'template', value_template: `{{ has_value(${J(I.kg)}) and (trigger.id in ['done', 'low'] or (trigger.id == 'tick' and kgh | float(0) > 0) or (trigger.id == 'load' and trigger.from_state is not none and trigger.to_state is not none and trigger.to_state.state | float(0) - trigger.from_state.state | float(9999) > 0.5)) }}` }],
      actions: [
        { choose: [
          { conditions: [{ condition: 'trigger', id: 'tick' }], sequence: [{ action: 'input_number.set_value', target: { entity_id: I.kg }, data: { value: `{{ [0, kg - kgh * ${ASH_MIN} / 60] | max | round(4) }}` } }] },
          { conditions: [{ condition: 'trigger', id: 'done' }], sequence: [{ action: 'input_number.set_value', target: { entity_id: I.kg }, data: { value: '{{ p.c }}' } }, { action: 'input_text.set_value', target: { entity_id: I.set }, data: { value: `{{ dict(p, z=p.c) | to_json }}` } }] },
          { conditions: [{ condition: 'trigger', id: 'load' }], sequence: [{ action: 'persistent_notification.dismiss', data: { notification_id: tag } }, { repeat: { for_each: '{{ phones }}', sequence: [{ action: 'notify.{{ repeat.item }}', continue_on_error: true, data: { message: 'clear_notification', data: { tag } } }] } }] }
        ] },
        { variables: { left: `{{ (${now}) / p.c * 100 }}` } },
        { condition: 'template', value_template: `{{ trigger.id == 'low' or (trigger.id == 'tick' and ((before > p.w and left <= p.w) or (before > 5 and left <= 5))) }}` },
        { action: 'persistent_notification.create', data: { notification_id: tag, title: `${nm}: ${t1}`, message: msg } },
        { repeat: { for_each: '{{ phones }}', sequence: [{ action: 'notify.{{ repeat.item }}', continue_on_error: true, data: { title: `${nm}: ${t1}`, message: msg, data: { tag, actions: [{ action: ev, title: b1 }] } } }] } }
      ] };
  }
  async _tankOpen() {
    const a = this._tank(this._data()), S = this._hass.states, ash = S[this._ashIds().set], isNew = !a || a.off, p = isNew ? { ...TANK, ...(ash ? { a: ashSet(ash.state).a, b: ashSet(ash.state).b } : {}) } : a.p, k = { tank: true, phones: isNew ? this._phones() : [], err: '', z: p.z };
    for (const x in TANK_LIM) if (x !== 'now') k[x] = this._dec(p[x]); k.now0 = k.now = String(isNew ? 100 : Math.round(a.pct));
    if (this._autoBy(this._tankUid)) try { const o = await this._hass.callApi('GET', `config/automation/config/${this._tankUid}`); k.phones = (o.variables?.phones || []).slice(); } catch (e) { k.phones = null; }
    if (k.phones === null) this._note = this.T.failed; else this._k = k; this._sheet(this._data(), true);
  }
  async _tankSave() {
    const k = this._k, T = this.T, { o, bad } = this._ashRead(); k.bad = bad; k.err = bad ? `${T.cBad}: ${T.tf[bad][0]}` : '';
    if (!bad) {
      k.busy = true; this._sheet(this._data(), true);
      try {
        const I = this._tankIds(), h = () => this._hass, had = !!h().states[I.kg], nm = String(this._c.name || h().states[this._c.entity]?.attributes.friendly_name || 'Stove+'), oldC = tankSet(h().states[I.set]?.state).c;
        await this._mkHelpers([[I.kg, { mode: 'box', min: 0, max: 1000, step: .0001, unit_of_measurement: 'kg', icon: 'mdi:sack' }], [I.set, { min: 0, max: 255, mode: 'text', icon: 'mdi:tune' }]], nm, T.tH);
        const set = !had || k.now !== k.now0 || oldC !== o.c, kg = +(o.c * o.now / 100).toFixed(4), p = {}; for (const x in TANK) p[x] = x === 'z' ? (set ? kg : k.z) : o[x];
        await h().callService('input_text', 'set_value', { entity_id: I.set, value: JSON.stringify(p) }); if (set) await h().callService('input_number', 'set_value', { entity_id: I.kg, value: kg });
        await this._shareUse(this._ashIds().set, ashSet, p);
        this._e = null; this._data(); await h().callApi('POST', `config/automation/config/${this._tankUid}`, this._tankAutomation(p, k.phones)); this._k = null; this._relT = 0;
      } catch (e) { k.err = T.failed + (e?.body?.message || e?.message ? ': ' + (e?.body?.message || e.message) : ''); }
      k.busy = false;
    }
    this._sheet(this._data(), true); this._render();
  }
  /* v: 'half' | 'one' | 'full'; this._ld: % che restava davvero / % that was really left */
  async _tankLoad(v) {
    const a = this._tank(this._data()), I = this._tankIds(), real = this._ld; this._ask = null; this._ld = null; if (!a || a.off) return;
    const p = { ...a.p }, was = real === null || real === undefined || real === '' ? a.kg : +real / 100 * p.c, used = p.z - a.kg;
    if (was !== a.kg && used >= p.c * .25 && p.z > was) p.k = +clamp(p.k * (p.z - was) / used, ...TANK_LIM.k).toFixed(2);
    const kg = v === 'full' ? p.c : Math.min(p.c, was + p.s * (v === 'half' ? .5 : 1)); p.z = +kg.toFixed(4);
    try { await this._hass.callService('input_number', 'set_value', { entity_id: I.kg, value: p.z }); await this._hass.callService('input_text', 'set_value', { entity_id: I.set, value: JSON.stringify(p) }); if (this._c.pour_animation !== false) { const po = this.shadowRoot.querySelector('.pour'); po.classList.remove('go'); po.getBoundingClientRect(); this._one = Date.now() + 10000; clearTimeout(this._ot); this._ot = setTimeout(() => { this._sig = ''; this._render(); }, 10100); this._show(); } }
    catch (e) { this._msg = this.T.failed; clearTimeout(this._mt); this._mt = setTimeout(() => { this._msg = ''; this._render(); }, 5000); }
    this._closeDlg(); this._render();
  }
  _tankWhen(a) { const T = this.T; return a.gone ? '⚠️ ' + T.cGone : a.paused ? '⚠️ ' + T.cPause : a.kg <= .01 ? T.tEmpty : (a.sig ? T.tSig + ' · ' : '') + (a.hrs < 1 ? T.tLast : T.tFor(this._n(a.hrs, 0))); }
  _tankBox(d) {
    const T = this.T, a = this._tank(d), full = this._c.controls === 'full'; if (!a) return '';
    if (a.off) return this._adm && this._hass.callWS ? `<button class="bt" data-a="tab" data-v="tank"><ha-icon icon="mdi:sack"></ha-icon>${full ? T.tAct : T.tk}</button>` : '';
    const pc = this._n(a.pct, 0); if (!full && !a.low) return `<button class="bt" data-a="tab" data-v="tank"><ha-icon icon="mdi:sack"></ha-icon>${T.tk} · ${pc}%</button>`;
    return `<div class="box ${a.low ? 'due' : ''}"><button class="cl" data-a="tab" data-v="tank"><div class="row"><span class="cap"><ha-icon icon="mdi:sack"></ha-icon>${a.low ? (a.kg <= .01 ? T.tEmpty : T.tLow) : T.tTank}</span><b>${pc}%</b></div><div class="bar"><i style="width:${a.pct.toFixed(1)}%"></i></div><div class="sm">≈ ${this._n(a.kg, 1)} kg · ${this._tankWhen(a)}</div></button>${a.low ? `<button class="bt on" style="width:100%;margin-top:10px" data-a="tdone"><ha-icon icon="mdi:sack"></ha-icon>${T.tDone}</button>` : ''}</div>`;
  }
  _tankTab(d) {
    const T = this.T, a = this._tank(d), k = this._k, note = this._note ? `<div class="toast" style="margin-top:10px">⚠️ ${esc(this._note)}</div>` : ''; if (!a) return '';
    if (k) { const f = x => this._fld(k, x, T.tf), [s1, s2, s3] = T.tSec; return `<div class="sh" style="margin-top:0">${s1}</div>${f('a')}${f('b')}${f('k')}<div class="sh">${s2}</div>${f('c')}${f('s')}${f('now')}<div class="sub kest" style="margin:12px 0 0;text-align:left">${esc(this._ashEst())}</div><div class="sh">${s3}</div>${f('w')}${this._formEnd(k)}`; }
    if (a.off) return `${a.sig ? `<div class="sub" style="opacity:1;font-weight:700;color:#ff8f86">⚠️ ${T.tSig}</div>` : ''}<div class="sub" style="padding:10px 0;line-height:1.5">${T.tIntro}</div>${this._adm ? `<button class="bt on" style="width:100%" data-a="tset"><ha-icon icon="mdi:sack"></ha-icon>${T.tAct}</button>` : `<div class="sub">${T.cAdm}</div>`}${note}`;
    const I = this._tankIds(), li = (i, n, v) => `<button class="li" data-a="more" data-v="${I.kg}"><ha-icon icon="mdi:${i}"></ha-icon><span>${n}</span><b>${v}</b></button>`;
    return `<div class="gauge"><div class="cap" style="justify-content:center">${T.tTank}</div><div class="v">${this._n(a.pct, 0)}<small>%</small></div></div><div class="bar ${a.low ? 'due' : ''}"><i style="width:${a.pct.toFixed(1)}%"></i></div><div class="sub" ${a.low ? 'style="opacity:1;font-weight:700;color:#ff8f86"' : ''}>${this._tankWhen(a)}</div>
      ${li('grain', T.tLeft, `≈ ${this._n(a.kg, 1)} kg`)}${li('timer-outline', a.run ? T.tDur : T.tDurM, a.hrs < 1 ? '< 1 h' : `≈ ${this._n(a.hrs, 0)} h`)}${li('sack', T.tNext, `${this._n(Math.max(0, a.p.c - a.kg), 1)} kg · ${this._n(Math.max(0, a.p.c - a.kg) / a.p.s, 1)} ${T.tSacks}`)}
      <div class="btns" style="margin-top:16px">${this._adm ? `<button class="bt" data-a="tset"><ha-icon icon="mdi:tune"></ha-icon>${T.cSet}</button>` : ''}<button class="bt ${a.low ? 'on' : ''}" data-a="tdone"><ha-icon icon="mdi:check"></ha-icon>${T.tDone}</button></div><div class="sub" style="margin:14px 0 0;font-size:12.5px;text-align:left">⚠️ ${T.tSafe}</div>${note}`;
  }
  _tankAsk(d) {
    const T = this.T, a = this._tank(d), cal = a && !a.off && a.p.z - a.kg >= a.p.c * .25, b = (act, v, n, on) => `<button data-a="${act}" data-v="${v}" class="${on ? 'on' : ''}">${n}</button>`;
    return `<div class="ask"><ha-icon icon="mdi:sack" style="--mdc-icon-size:46px;color:var(--ac)"></ha-icon><h3>${T.tAsk}</h3>${cal ? `<p><b>${T.tAskR}</b><br>${T.tAskRn}</p><div class="seg">${[['0', T.tNone], ['12', '⅛'], ['25', '¼'], ['50', '½'], ['75', '¾']].map(([v, n]) => b('tleft', v, n, this._ld === v)).join('')}</div>` : ''}<p style="margin-top:18px"><b>${T.tAskA}</b></p><div class="seg">${b('tyes', 'half', T.tHalf)}${b('tyes', 'one', T.tOne)}${b('tyes', 'full', T.tFull)}</div><div class="btns"><button class="bt" data-a="no">${T.cancel}</button></div></div>`;
  }
  _fld(k, x, L) { return `<label class="fl ${k.bad === x ? 'bad' : ''}"><span>${L[x][0]}</span><input ${x === 'at' ? 'type="time"' : 'type="text" inputmode="decimal" autocomplete="off"'} data-k="${x}" value="${esc(k[x])}">${x === 'at' ? '' : `<em>${L[x][1]}</em>`}</label>`; }
  _formEnd(k) {
    const T = this.T, ph = [...new Set([...this._phones(), ...k.phones])];
    return `<div class="cap" style="margin-top:12px">${T.cPhones}</div>${ph.length ? `<div class="seg wrap">${ph.map(x => `<button data-a="cphone" data-v="${esc(x)}" style="flex:1 1 130px;font-size:13px" class="${k.phones.includes(x) ? 'on' : ''}" aria-pressed="${k.phones.includes(x)}">${esc(x.slice(11).replace(/_/g, ' '))}</button>`).join('')}</div>` : `<div class="sub" style="margin:8px 0 0;font-size:12.5px;text-align:left">${T.cNoPh}</div>`}
        ${k.err ? `<div class="toast" style="margin-top:12px">⚠️ ${esc(k.err)}</div>` : ''}<div class="btns" style="margin-top:16px"><button class="bt" data-a="ccancel">${T.cancel}</button><button class="bt on" data-a="csave" ${k.busy ? 'disabled' : ''}>${T.save}</button></div>`;
  }
  get _adm() { return this._hass.user?.is_admin !== false && !!this._hass.callApi; }
  _ashWhen(a) { const T = this.T; return a.gone ? '⚠️ ' + T.cGone : a.paused ? '⚠️ ' + T.cPause : a.due ? T.cNow : T.cIn(a.inD, this._n(a.inH, 0)); }
  _ashBox(d) {
    const T = this.T, a = this._ash(d), full = this._c.controls === 'full'; if (!a) return this._ashOn && this._adm && this._hass.callWS ? `<button class="bt" data-a="tab" data-v="clean"><ha-icon icon="mdi:broom"></ha-icon>${full ? T.cAct : T.clean}</button>` : '';
    const pc = this._n(a.ratio * 100, 0); if (!full && !a.due) return `<button class="bt" data-a="tab" data-v="clean"><ha-icon icon="mdi:broom"></ha-icon>${T.clean} · ${pc}%</button>`;
    return `<div class="box ${a.due ? 'due' : ''}"><button class="cl" data-a="tab" data-v="clean"><div class="row"><span class="cap"><ha-icon icon="mdi:broom"></ha-icon>${a.due ? T.cNow : T.cFull}</span><b>${pc}%</b></div><div class="bar"><i style="width:${clamp(a.ratio * 100, 0, 100).toFixed(1)}%"></i></div><div class="sm">${a.due ? `≈ ${this._n(a.g, 0)} g · ${T.cLast}: ${a.ago === null ? '–' : a.ago ? T.cAgo(a.ago) : T.cToday}` : this._ashWhen(a)}</div></button>${a.due ? `<button class="bt on" style="width:100%;margin-top:10px" data-a="cdone"><ha-icon icon="mdi:check"></ha-icon>${T.cDone}</button>` : ''}</div>`;
  }
  _cleanTab(d) {
    const T = this.T, a = this._ash(d), k = this._k;
    if (k) {
      const f = x => this._fld(k, x, T.cf);
      return `<div class="sh" style="margin-top:0">${T.cSec[0]}</div>${f('a')}${f('b')}<div class="sh">${T.cSec[1]}</div>${f('p')}${f('l')}<div class="sub" style="margin:6px 0;font-size:12px;text-align:left">${T.cTip}</div>${f('d')}${f('k')}${f('now')}<div class="sub kest" style="margin:12px 0 0;text-align:left">${esc(this._ashEst())}</div><div class="sh">${T.cSec[2]}</div>${f('w')}${f('g')}${f('at')}${this._formEnd(k)}`;
    }
    const note = this._note ? `<div class="toast" style="margin-top:10px">⚠️ ${esc(this._note)}</div>` : '';
    if (!a) return `<div class="sub" style="padding:10px 0;line-height:1.5">${T.cIntro}</div>${this._adm ? `<button class="bt on" style="width:100%" data-a="cset"><ha-icon icon="mdi:broom"></ha-icon>${T.cAct}</button>` : `<div class="sub">${T.cAdm}</div>`}${note}`;
    const li = (i, n, v, id) => `<button class="li" data-a="more" data-v="${id}"><ha-icon icon="mdi:${i}"></ha-icon><span>${n}</span><b>${v}</b></button>`, I = this._ashIds();
    return `<div class="gauge"><div class="cap" style="justify-content:center">${T.cFull}</div><div class="v">${this._n(a.ratio * 100, 0)}<small>%</small></div></div><div class="bar ${a.due ? 'due' : ''}"><i style="width:${clamp(a.ratio * 100, 0, 100).toFixed(1)}%"></i></div><div class="sub" ${a.due ? 'style="opacity:1;font-weight:700;color:#ff8f86"' : ''}>${this._ashWhen(a)}</div>
      ${li('delete-variant', T.cAsh, `≈ ${this._n(a.g, 0)} g`, I.kg)}${li('grain', T.cPel, `${this._n(a.kg, 1)} kg`, I.kg)}${li('timer-outline', T.cHrs, `${this._n(a.hrs, 0)} h`, I.h)}${li('calendar-check', T.cLast, a.ago === null ? '–' : a.ago ? T.cAgo(a.ago) : T.cToday, I.dt)}
      <div class="btns" style="margin-top:16px">${this._adm ? `<button class="bt" data-a="cset"><ha-icon icon="mdi:tune"></ha-icon>${T.cSet}</button>` : ''}<button class="bt ${a.due ? 'on' : ''}" data-a="cdone"><ha-icon icon="mdi:check"></ha-icon>${T.cDone}</button></div><div class="sub" style="margin:14px 0 0;font-size:12.5px;text-align:left">⚠️ ${T.cSafe}</div>${note}`;
  }
  _pending(k, actual) { const p = this._pend[k]; if (!p) return actual; if (p.v === actual || Date.now() > p.t) { delete this._pend[k]; return actual; } return p.v; }
  _data() {
    const h = this._hass, c = this._c; if (!this._e) this._e = detect(h, c);
    const cl = c.entity ? h.states[c.entity] : null, a = cl ? cl.attributes : {}, d = { cl, a }, T = this.T;
    const lv = this._s('power_level'), st = this._s('status'), sw = this._s('power'), rt = this._s('room_temperature'), tt = this._s('target_temperature');
    d.room = rt ? num(rt.state) : num(a.current_temperature);
    d.target = this._pending('target', tt ? num(tt.state) : num(a.temperature));
    d.min = num(c.min_temp) ?? num(tt ? tt.attributes.min : a.min_temp) ?? 5; d.max = num(c.max_temp) ?? num(tt ? tt.attributes.max : a.max_temp) ?? 35; d.step = num(c.step) || num(tt ? tt.attributes.step : a.target_temp_step) || .5;
    d.unit = h.config?.unit_system?.temperature || '°C';
    d.on = this._pending('on', sw ? sw.state === 'on' : cl ? !['off', ...BAD].includes(cl.state) : null);
    let ph = null; const raw = st && live(st) ? st.state : null, map = c.states || {};
    if (raw !== null) { for (const p in map) if ([].concat(map[p]).map(x => String(x).toLowerCase()).includes(raw.toLowerCase())) ph = p; if (!ph) ph = phaseOf(raw); }
    if (!ph && cl && live(cl)) ph = { heating: 'heating', preheating: 'ignition', idle: 'idle', off: 'off', fan: 'cooling', defrosting: 'idle' }[a.hvac_action] || null;
    if (!ph) ph = d.on === null ? 'offline' : d.on ? 'heating' : 'off';
    if ((c.entity && (!cl || cl.state === 'unavailable')) || (!cl && sw && sw.state === 'unavailable')) ph = 'offline';
    d.phase = ph; d.label = ph === 'offline' ? T.offline : raw !== null ? (T.st[raw.toLowerCase()] || (isNaN(raw) ? this._fmt(st) : T[ph])) : T[ph]; d.warn = ph === 'error' || /low_pellet/.test(raw || '');
    d.power = this._level('power_level', lv); d.fan = this._level('fan', this._s('fan'), a);
    d.level = d.power ? d.power.frac : num(a.power_level) !== null ? clamp(num(a.power_level) / 5, 0, 1) : .6;
    return d;
  }
  /* Livello regolabile: number, select, fan o fan_mode del climate */
  _level(role, e, a) {
    if (!e || !live(e)) {
      if (role === 'fan' && a && Array.isArray(a.fan_modes) && a.fan_modes.length) { const v = this._pending('fan', String(a.fan_mode)); return { opts: a.fan_modes.map(String), v, frac: this._optFrac(a.fan_modes.map(String), v), set: o => this._call('climate', 'set_fan_mode', { entity_id: this._c.entity, fan_mode: o }) }; }
      return null;
    }
    const id = e.entity_id, D = dom(id), at = e.attributes;
    if (D === 'select' || D === 'input_select') { const v = this._pending(role, e.state), o = at.options || []; return { opts: o, v, frac: this._optFrac(o, v), set: x => this._call(D, 'select_option', { entity_id: id, option: x }) }; }
    if (D === 'fan') { const v = this._pending(role, e.state === 'off' ? 0 : num(at.percentage) ?? 0), s = num(at.percentage_step) || 20, o = []; for (let i = 0; i <= 100.5 && o.length < 9; i += Math.max(s, 12.5)) o.push(Math.round(i)); return { opts: o.map(String), v: String(v), unit: '%', frac: v / 100, set: x => this._call('fan', 'set_percentage', { entity_id: id, percentage: +x }) }; }
    const v = this._pending(role, num(e.state)); if (v === null) return null;
    if (D === 'sensor') { const pc = at.unit_of_measurement === '%' && v > 5; return { ro: true, v: this._fmt(e), frac: clamp(v / (pc ? 100 : 5), 0, 1) }; }
    const mn = num(at.min) ?? 0, mx = num(at.max) ?? 5, s = num(at.step) || 1, r = { v, min: mn, max: mx, step: s, unit: at.unit_of_measurement || '', frac: clamp((v - mn) / ((mx - mn) || 1), 0, 1), set: x => this._call(D, 'set_value', { entity_id: id, value: +x }) };
    if ((mx - mn) / s <= 8) { r.opts = []; for (let i = mn; i <= mx + 1e-6; i += s) r.opts.push(String(+i.toFixed(2))); r.v = String(v); }
    return r;
  }
  _optFrac(o, v) { const n = o.filter(x => !isNaN(x)).map(Number); if (!isNaN(v) && n.length) return clamp(+v / (Math.max(...n) || 1), 0, 1); const i = o.indexOf(v); return i < 0 || /auto/i.test(v) ? .6 : (i + 1) / o.length; }

  /* ── Comandi / Commands ── */
  async _call(domain, service, data) {
    try { await this._hass.callService(domain, service, data); } catch (e) { this._pend = {}; this._msg = this.T.failed; this._render(); clearTimeout(this._mt); this._mt = setTimeout(() => { this._msg = ''; this._render(); }, 5000); }
  }
  _hold(k, v, ms = 15000) { this._pend[k] = { v, t: Date.now() + ms }; clearTimeout(this['_h' + k]); this['_h' + k] = setTimeout(() => this._render(), ms + 50); }
  _setTarget(v, now) {
    const d = this._data(), dec = (String(d.step).split('.')[1] || '').length; v = +clamp(Math.round(v / d.step) * d.step, d.min, d.max).toFixed(dec);
    this._hold('target', v); this._render(); clearTimeout(this._tt);
    this._tt = setTimeout(() => { const id = this._e.target_temperature; id ? this._call(dom(id), 'set_value', { entity_id: id, value: v }) : this._call(dom(this._c.entity), 'set_temperature', { entity_id: this._c.entity, temperature: v }); }, now ? 0 : 700);
  }
  _setPower(on) {
    this._hold('on', on); const id = this._e.power, c = this._c.entity;
    if (id) this._call(dom(id), on ? 'turn_on' : 'turn_off', { entity_id: id });
    else if (dom(c) === 'water_heater') this._call('water_heater', on ? 'turn_on' : 'turn_off', { entity_id: c });
    else { const m = this._hass.states[c]?.attributes.hvac_modes || []; this._call('climate', 'set_hvac_mode', { entity_id: c, hvac_mode: on ? (m.includes('heat') ? 'heat' : m.find(x => x !== 'off') || 'heat') : 'off' }); }
    this._render();
  }
  _more(id) { if (!id) return; this._closeDlg(); this.dispatchEvent(new CustomEvent('hass-more-info', { bubbles: true, composed: true, detail: { entityId: id } })); }
  _act(x, val) {
    const d = this._data(), base = d.target ?? d.room ?? 20;
    if (x === 'tab') { this._tab = val; this._ask = null; this._f = null; this._k = null; this._note = ''; if (val === 'sched') { this._relT = 0; this._related(); } this._openDlg(); }
    else if (x === 'aedit') { this._note = ''; if (!this._tab) { this._tab = 'sched'; this._openDlg(); } this._tab = 'sched'; this._editAuto(val); }
    else if (x === 'tset') { this._note = ''; this._tankOpen(); }
    else if (x === 'tdone') { this._ld = null; this._ask = 'load'; this._openDlg(); }
    else if (x === 'tleft') { this._ld = this._ld === val ? null : val; this._sheet(d, true); }
    else if (x === 'tyes') this._tankLoad(val);
    else if (x === 'cset') { this._note = ''; this._ashOpen(); }
    else if (x === 'ccancel') { this._k = null; this._sheet(d, true); }
    else if (x === 'csave') this._ashSave();
    else if (x === 'cphone' && this._k) { const y = this._k.phones, i = y.indexOf(val); i < 0 ? y.push(val) : y.splice(i, 1); this._sheet(d, true); }
    else if (x === 'cdone') { this._ask = 'clean'; this._openDlg(); }
    else if (x === 'cyes') this._ashDone(val);
    else if (x === 'anim') this._animSet(val || '');
    else if (x === 'aopen') this._goto(val);
    else if (x === 'atog') { const e = this._hass.states[val]; if (e) this._call('automation', e.state === 'on' ? 'turn_off' : 'turn_on', { entity_id: val }); }
    else if (x === 'adel') { this._ask = 'del'; this._sheet(d, true); }
    else if (x === 'fcancel') { this._f = null; this._sheet(d, true); }
    else if (x === 'fsave') this._saveAuto();
    else if (x === 'fday' && this._f) { const y = this._f.days, i = y.indexOf(val); i < 0 ? y.push(val) : y.splice(i, 1); this._f.days = this._shift(y, 0); this._sheet(d, true); }
    else if (x === 'ftemp' && this._f) { this._f.temp = +clamp(Math.round((+this._f.temp + d.step * +val) / d.step) * d.step, d.min, d.max).toFixed(2); this._sheet(d, true); }
    else if (x === 'fpow' && this._f) { this._f.power = val; this._sheet(d, true); }
    else if (x === 'close') this._closeDlg();
    else if (x === 'plus') this._setTarget(base + d.step); else if (x === 'minus') this._setTarget(base - d.step);
    else if (x === 'power') { const on = !d.on; if (this._c.confirm !== false) { this._ask = on ? 'on' : 'off'; this._openDlg(); } else this._setPower(on); }
    else if (x === 'yes' && val === 'del') this._delAuto(this._f && this._f.uid);
    else if (x === 'yes') { this._setPower(val === 'on'); this._ask = null; if (this._tab) this._render(); else this._closeDlg(); }
    else if (x === 'no') { this._ask = null; if (this._tab) this._sheet(d, true); else this._closeDlg(); }
    else if (x === 'power_level' || x === 'fan') { const L = x === 'fan' ? d.fan : d.power; if (L && L.set) { this._hold(x, L.opts && L.min === undefined && L.unit !== '%' ? val : +val); L.set(val); this._render(); } }
    else if (x === 'toggle') { const e = this._s(val); if (e) { this._hold(val, e.state !== 'on'); this._call(dom(e.entity_id), e.state === 'on' ? 'turn_off' : 'turn_on', { entity_id: e.entity_id }); this._render(); } }
    else if (x === 'preset') { this._hold('preset', val); this._call('climate', 'set_preset_mode', { entity_id: this._c.entity, preset_mode: val }); this._render(); }
    else if (x === 'more') this._more(val);
  }

  /* ── Costruzione / Build ── */
  /* full | light | off: scelta del dispositivo, poi della card / device choice first, then card option */
  _anim() {
    if (window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches) return 'off'; const v = this._animDev(), a = this._c.animations; return v || (a === false || a === 'off' ? 'off' : a === 'light' ? 'light' : 'full');
  }
  _animDev() { if (this._av === undefined) { try { this._av = localStorage.getItem('stove_plus_anim') || ''; } catch (e) { this._av = ''; } } return ['full', 'light', 'off'].includes(this._av) ? this._av : ''; }
  _animSet(v) { this._av = v; try { v ? localStorage.setItem('stove_plus_anim', v) : localStorage.removeItem('stove_plus_anim'); } catch (e) { /* memoria non disponibile / storage unavailable */ } this._render(); }
  _animBox() { const T = this.T, v = this._animDev(); return `<div class="cap" style="margin-top:16px"><ha-icon icon="mdi:animation-play"></ha-icon>${T.aTitle}</div><div class="seg">${[['', T.aAuto], ['full', T.aFull], ['light', T.aLight], ['off', T.aOff]].map(([k, n]) => `<button data-a="anim" data-v="${k}" style="font-size:13px" class="${k === v ? 'on' : ''}">${n}</button>`).join('')}</div><div class="sub" style="margin:8px 0 0;font-size:12px">${T.aNote}</div>`; }
  _build() {
    const c = this._c, art = drawStove(c, this._u), [x, y, w, h] = art.win, p = (v, t) => (v / t * 100).toFixed(2) + '%', T = this.T;
    const bg = ['transparent', 'room', 'theme'].includes(c.background) ? c.background : 'dark';
    this.shadowRoot.innerHTML = `<style>${CSS}</style><ha-card class="bg-${bg}"><div class="head"><div class="nm"></div><button class="pill" data-a="tab" data-v="info"><i></i><span></span></button></div>
      <div class="main"><div class="stage"><div class="halo"></div><div class="smk">${[0, 1, 2, 3].map(i => `<i style="animation-delay:${-i * 1.25}s"></i>`).join('')}</div>${art.svg}${drawPour(art.top, art.slim, this._n(tankSet(this._hass.states[this._tankIds().set]?.state).s, 0))}<button class="hot hatch" data-a="tab" data-v="tank" aria-label="${T.tTank}"></button>
      <button class="hot pipe" data-a="tab" data-v="info" aria-label="${T.smoke}"></button>
      <button class="hot lcd" data-a="tab" data-v="temp" aria-label="${T.temp}"><b></b><span></span></button>
      <button class="hot vent" data-a="tab" data-v="air" aria-label="${T.air}"></button><div class="heat">${[8, 24, 40, 55, 70, 88].map((l, i) => `<i style="left:${l}%;animation-duration:${2.4 + i % 3 * .5}s;animation-delay:${-i * .7}s"></i>`).join('')}</div>
      <button class="hot glass ${art.arch ? 'arch' : ''}" data-a="tab" data-v="flame" aria-label="${T.flame}" style="left:${p(x, 400)};top:${p(y, 640)};width:${p(w, 400)};height:${p(h, 640)}"><canvas></canvas><canvas class="soot"></canvas></button>
      <button class="hot drawer" data-a="tab" data-v="flame" aria-label="${T.power}"></button><div class="tags"></div></div>
      <div class="panel"></div></div></ha-card><dialog><div class="sheet"></div></dialog>`;
    const R = this.shadowRoot, card = R.querySelector('ha-card');
    if (c.background === 'custom' && c.custom_background) card.style.background = c.custom_background;
    card.style.setProperty('--lb', { square: '18%', classic: '22%', slim: '19%' }[c.shape] || '14%');
    const gl = hex(c.glass_color); if (gl) R.querySelector('.glass').style.background = `repeating-linear-gradient(90deg,${mix(gl, '#000000', .3)} 0 7%,${gl} 7.6% 11%)`;
    if (hex(c.accent_color)) this.style.setProperty('--ac', hex(c.accent_color)); else this.style.removeProperty('--ac');
    card.style.setProperty('--dc', DISP[c.display_color] || DISP.amber);
    this._cl?.(true); this._cl = null; this._art = art; this._fire?.stop(); this._fire = makeFire(R.querySelector('canvas'));
    R.querySelector('dialog').onclose = () => { this._tab = null; this._ask = null; this._f = null; this._k = null; this._note = ''; this._drag = false; };
    this._built = true; this._sig = ''; this._hz = null; this._sq = -1; this._fit();
  }
  _fit() {
    const card = this.shadowRoot.querySelector('ha-card'), st = this.shadowRoot.querySelector('.stage'); if (!card || !st) return;
    const w = this.clientWidth, l = this._c.layout, none = this._c.controls === 'none', hz = !none && (l === 'horizontal' || (l !== 'vertical' && w >= 540)); card.classList.toggle('hz', hz);
    const s = clamp(+this._c.scale || 100, 40, 100) / 100;
    st.style.width = hz ? '' : `min(${Math.round(94 * s)}%,${Math.round(400 * s)}px)`; st.style.flexBasis = hz ? `${Math.round(48 * s)}%` : ''; st.style.maxWidth = hz ? Math.round(420 * s) + 'px' : '';
  }
  _seg(role, L) {
    if (!L) return ''; const T = this.T, name = role === 'fan' ? T.fan : T.power, ic = role === 'fan' ? 'mdi:fan' : 'mdi:fire';
    const val = L.opts ? (/^auto$/i.test(L.v) ? T.auto : L.v + (L.unit || '')) : L.ro ? L.v : this._n(L.v, 0) + L.unit;
    return `<div class="row"><span class="cap"><ha-icon icon="${ic}"></ha-icon>${name}</span><b>${esc(val)}</b></div>` + (L.ro ? '' : L.opts ? `<div class="seg ${L.opts.length > 7 ? 'wrap' : ''}">${L.opts.map(o => `<button data-a="${role}" data-v="${esc(o)}" class="${o === L.v ? 'on' : ''}">${/^auto$/i.test(o) ? T.auto : esc(o)}</button>`).join('')}</div>` : `<input type="range" aria-label="${name}" data-r="${role}" data-u="${esc(L.unit)}" min="${L.min}" max="${L.max}" step="${L.step}" value="${L.v}">`);
  }
  _toggles() { const T = this.T, I = { eco: 'mdi:leaf', chrono: 'mdi:calendar-clock' }; return ['eco', 'chrono'].filter(k => this._s(k)).map(k => `<button class="bt ${this._pending(k, this._s(k).state === 'on') ? 'on' : ''}" data-a="toggle" data-v="${k}"><ha-icon icon="${I[k]}"></ha-icon>${T[k]}</button>`).join(''); }
  /* Termometri e sensori aggiunti a piacere / User-added thermometers and sensors */
  _extra() {
    const x = this._c.extra, S = this._hass ? this._hass.states : {};
    return (Array.isArray(x) ? x : x ? [x] : []).map(i => typeof i === 'string' ? { entity: i } : i).filter(i => i && i.entity).map(i => {
      const e = S[i.entity], a = e ? e.attributes : {}, dc = a.device_class, tmp = dc === 'temperature' || /^°[CF]$/.test(a.unit_of_measurement || '');
      const D = { temperature: ['mdi:thermometer', '#ffa040'], humidity: ['mdi:water-percent', '#4fb0ff'], power: ['mdi:flash', '#ffd34b'], energy: ['mdi:lightning-bolt', '#ffd34b'], battery: ['mdi:battery', '#6ddc8b'], carbon_monoxide: ['mdi:molecule-co', '#ff7a70'], carbon_dioxide: ['mdi:molecule-co2', '#8ee6b0'], pressure: ['mdi:gauge', '#c3a6ff'], illuminance: ['mdi:brightness-5', '#ffd34b'], door: ['mdi:door', '#c5ccd8'], window: ['mdi:window-closed', '#c5ccd8'] }[tmp ? 'temperature' : dc] || ['mdi:information-outline', 'var(--ac)'];
      return { id: i.entity, hum: i.humidity || '', e, icon: i.icon || a.icon || D[0], col: D[1], name: i.name || a.friendly_name || i.entity, place: ['tile', 'chip', 'stove'].includes(i.place) ? i.place : tmp || dc === 'humidity' || i.humidity ? 'tile' : 'chip' };
    });
  }
  _tiles() {
    const x = this._extra().filter(i => i.place === 'tile'); if (!x.length) return '';
    return `<div class="box"><div class="cap"><ha-icon icon="mdi:home-thermometer-outline"></ha-icon>${esc(this._c.extra_title || this.T.sensors)}</div><div class="tls">${x.map(i => { const h = i.hum && this._hass.states[i.hum]; return `<div class="tl"><button data-a="more" data-v="${esc(i.id)}"><span class="tn"><ha-icon icon="${esc(i.icon)}" style="color:${i.col}"></ha-icon><span>${esc(i.name)}</span></span><b>${esc(this._fmt(i.e))}</b></button>${h ? `<button class="hm" data-a="more" data-v="${esc(i.hum)}"><ha-icon icon="mdi:water-percent"></ha-icon>${esc(this._fmt(h))}</button>` : ''}</div>`; }).join('')}</div></div>`;
  }
  _list(d, chips) {
    const T = this.T, out = [], add = (r, i, n) => { const e = this._s(r); if (e) out.push([e.entity_id, i, n, this._fmt(e)]); };
    if (d.cl && d.room !== null) out.push([this._e.room_temperature || this._c.entity, 'mdi:home-thermometer', T.room, this._n(d.room, 1) + ' ' + d.unit]);
    add('smoke_temperature', 'mdi:smoke', T.smoke); add('smoke_fan', 'mdi:fan-chevron-up', T.smokeFan); add('water_temperature', 'mdi:water-thermometer', T.water); add('pellet_level', 'mdi:grain', T.pellet); add('pump', 'mdi:pump', T.pump);
    for (const x of this._extra()) { if (chips ? x.place !== 'chip' : false) continue; const h = x.hum && this._hass.states[x.hum]; if (x.e) out.push([x.id, x.icon, x.name, this._fmt(x.e) + (h && !chips ? ' · ' + this._fmt(h) : '')]); }
    return out;
  }
  _render() {
    if (!this._c || !this._hass) return; const c = this._c, h = this._hass, T = this.T;
    if (!c.entity && !c.power && !c.status) { this.shadowRoot.innerHTML = `<style>${CSS}</style><ha-card class="bg-theme"><div class="msg">🔥 ${T.noEntity}</div></ha-card>`; this._built = false; this._e = this._e || {}; return; }
    if (c.entity && !h.states[c.entity]) { this.shadowRoot.innerHTML = `<style>${CSS}</style><ha-card class="bg-theme"><div class="msg">⚠️ ${T.notFound}: ${esc(c.entity)}</div></ha-card>`; this._built = false; this._e = this._e || {}; return; }
    if (!this._built) this._build();
    const d = this._data(), R = this.shadowRoot, $ = s => R.querySelector(s), card = $('ha-card'), hot = d.phase === 'heating', busy = ['ignition', 'cooling', 'cleaning'].includes(d.phase);
    $('.nm').textContent = c.name ?? (d.cl ? d.cl.attributes.friendly_name || '' : ''); $('.pill span').textContent = d.label;
    card.style.setProperty('--pc', { heating: '#ffb060', ignition: '#ffd166', cooling: '#7fc4ff', cleaning: '#7fc4ff', idle: '#8ee6b0', error: '#ff6b60', offline: '#aab2c0' }[d.phase] || '#c5ccd8'); card.classList.toggle('busy', busy || d.phase === 'error');
    const tgt = c.display_main === 'target', mainV = tgt ? d.target : d.room ?? d.target, lcd = $('.lcd');
    $('.lcd b').innerHTML = this._n(mainV) + '<small>°</small>'; const sec = tgt ? (d.room !== null ? `${T.room} ${this._n(d.room)}°` : '') : (d.target !== null ? `▸ ${this._n(d.target)}°` : '');
    $('.lcd span').textContent = c.show_status !== false ? (d.warn || busy || !sec ? d.label : `${sec} · ${d.label}`) : sec;
    lcd.classList.toggle('dim', ['off', 'offline'].includes(d.phase)); lcd.classList.toggle('err', d.phase === 'error'); lcd.style.setProperty('--dc', d.warn ? DISP.red : DISP[c.display_color] || DISP.amber);
    const am = this._anim(); card.classList.toggle('noan', am !== 'full'); const phase = c.flame_mode === 'always' ? 'heating' : c.flame_mode === 'never' ? 'off' : d.phase;
    const ash = this._ash(d), dq = this._dirt(ash); if (!this._cl && dq !== this._sq) { this._sq = dq; drawSoot($('.soot'), dq); }
    const tk = this._tank(d), po = $('.pour'), one = this._one > Date.now() && am !== 'off'; po.classList.toggle('has', !!tk && !tk.off); po.classList.toggle('go', one); $('.stage').classList.toggle('pouring', one); card.classList.toggle('play', one);
    this._fa = { ash: dq, phase, level: d.level, key: c.flame_color, size: clamp(+c.flame_size || 100, 30, 150) / 100, speed: clamp(+c.flame_speed || 100, 20, 250) / 100, sparks: c.sparks !== false, fuel: c.fuel, on: am !== 'off', light: am === 'light' }; if (!this._cl) this._fire.set(this._fa);
    $('.halo').style.opacity = c.glow !== false ? (phase === 'heating' ? .55 + .45 * d.level : phase === 'ignition' ? .3 : phase === 'cooling' ? .15 : 0) : 0;
    const fanOff = d.fan && d.fan.v === '0'; $('.heat').style.opacity = c.show_heat !== false && (hot || d.phase === 'cooling') && !fanOff ? .4 + .6 * (d.fan ? d.fan.frac : .6) : 0;
    $('.smk').style.opacity = c.show_smoke !== false && c.show_pipe !== false && (hot || busy) ? (d.phase === 'ignition' ? 1 : .5) : 0;
    const tag = (cls, r, ic) => { const e = this._s(r); return live(e) ? `<button class="tag ${cls}" data-a="more" data-v="${esc(e.entity_id)}"><ha-icon icon="${ic}"></ha-icon>${esc(this._fmt(e))}</button>` : ''; };
    let tags = ''; if (c.show_badges !== false) {
      tags = tag('t-smoke', 'smoke_temperature', 'mdi:smoke') + (tk && !tk.off ? `<button class="tag t-pel ${tk.low ? 'due' : ''}" data-a="tab" data-v="tank" aria-label="${T.tTank}"><ha-icon icon="mdi:sack"></ha-icon>${tk.sig && tk.pct > tk.p.w ? '!' : this._n(tk.pct, 0) + '%'}</button>` : tag('t-pel', 'pellet_level', 'mdi:grain')) + tag('t-wat', 'water_temperature', 'mdi:water-thermometer');
      if (ash) tags += `<button class="tag t-ash ${ash.due ? 'due' : ''}" data-a="tab" data-v="clean" aria-label="${T.cFull}"><ha-icon icon="mdi:broom"></ha-icon>${this._n(ash.ratio * 100, 0)}%</button>`;
      if (d.fan) tags += `<button class="tag t-fan" data-a="tab" data-v="air"><ha-icon icon="mdi:fan"></ha-icon>${esc(d.fan.opts ? (/^auto$/i.test(d.fan.v) ? T.auto : d.fan.v) : d.fan.ro ? d.fan.v : this._n(d.fan.v, 0) + d.fan.unit)}</button>`;
      if (d.power) tags += `<button class="tag lev" data-a="tab" data-v="flame" aria-label="${T.power}">${[1, 2, 3, 4, 5].map(i => { const n = d.power.opts && d.power.opts.length <= 5 && !isNaN(d.power.v) ? +d.power.v : Math.round(d.power.frac * 5); return `<i class="${i <= n && d.phase !== 'off' ? 'on' : ''}"></i>`; }).join('')}</button>`;
    }
    const px = (live(this._s('pellet_level')) || (tk && !tk.off)) && c.show_badges !== false ? 1 : 0;
    tags += this._extra().filter(x => x.place === 'stove').slice(0, 3).map((x, i) => `<button class="tag" style="left:0;top:${3.5 + (i + px) * 7}%" title="${esc(x.name)}" aria-label="${esc(x.name)}" data-a="more" data-v="${esc(x.id)}"><ha-icon icon="${esc(x.icon)}" style="color:${x.col}"></ha-icon>${x.name.length <= 8 ? esc(x.name) + ' ' : ''}${esc(this._fmt(x.e))}</button>`).join('');
    this._html($('.tags'), tags);
    let pn = ''; const pw = d.on === null ? '' : `<button class="bt ${d.on ? 'on' : ''}" data-a="power"><ha-icon icon="mdi:power"></ha-icon>${d.on ? T.turnOff : T.turnOn}</button>`;
    if (c.controls !== 'none') {
      if (d.target !== null) pn += `<div class="box row"><button class="rnd" data-a="minus" aria-label="−"><ha-icon icon="mdi:minus"></ha-icon></button><button data-a="tab" data-v="temp" style="text-align:center"><div class="cap" style="justify-content:center">${T.target}</div><div class="big">${this._n(d.target)}<small>°</small></div></button><button class="rnd" data-a="plus" aria-label="+"><ha-icon icon="mdi:plus"></ha-icon></button></div>`;
      if (c.controls === 'full') { if (d.power && c.show_power !== false) pn += `<div class="box">${this._seg('power_level', d.power)}</div>`; if (d.fan) pn += `<div class="box">${this._seg('fan', d.fan)}</div>`; }
      pn += `<div class="btns">${pw}${this._toggles()}</div>`;
      if (c.controls === 'full') { const li = this._list(d, true).filter(x => x[2] !== T.room); if (li.length) pn += `<div class="chips">${li.map(([id, i, n, v]) => `<button class="chip" data-a="more" data-v="${esc(id)}"><ha-icon icon="${esc(i)}"></ha-icon>${esc(n)} <b>${esc(v)}</b></button>`).join('')}</div>`; }
      pn += this._tankBox(d); pn += this._ashBox(d); pn += this._tiles();
      if (c.show_schedule !== false) { const au = this._autos(), adm = h.user?.is_admin !== false; pn += c.controls === 'full' ? `<div class="box"><div class="row"><button class="cap" data-a="tab" data-v="sched"><ha-icon icon="mdi:calendar-clock"></ha-icon>${T.schedule}</button><button class="rnd sm" data-a="${adm ? 'aedit' : 'tab'}" data-v="${adm ? '' : 'sched'}" aria-label="${T.add}"><ha-icon icon="mdi:plus"></ha-icon></button></div>${au.slice(0, 3).map(a => this._autoRow(a, adm)).join('')}${au.length > 3 ? `<button class="cap" style="margin-top:8px" data-a="tab" data-v="sched">+${au.length - 3}…</button>` : ''}</div>` : `<button class="bt" data-a="tab" data-v="sched"><ha-icon icon="mdi:calendar-clock"></ha-icon>${T.schedule}${au.length ? ` · ${au.filter(a => a.on).length} ${T.active}` : ''}</button>`; }
      if (this._msg) pn += `<div class="toast">⚠️ ${esc(this._msg)}</div>`;
    }
    if (!this._drag) this._html($('.panel'), pn); $('.panel').style.display = pn ? '' : 'none';
    if ($('dialog').open && !this._drag) this._sheet(d);
    this._related();
  }
  _html(el, s) { if (el._h !== s) { el._h = s; el.innerHTML = s; } }

  /* ── Finestra / Dialog ── */
  _openDlg() { const g = this.shadowRoot.querySelector('dialog'); if (!g) return; this._sheet(this._data()); if (!g.open) g.showModal(); }
  _closeDlg() { const g = this.shadowRoot.querySelector('dialog'); if (g && g.open) g.close(); }
  _sheet(d, force) {
    if ((this._f || this._k) && !force && !this._ask) return;
    const T = this.T, el = this.shadowRoot.querySelector('.sheet'), c = this._c;
    if (this._ask === 'del') return this._html(el, `<div class="ask"><ha-icon icon="mdi:delete-outline" style="--mdc-icon-size:46px;color:var(--ac)"></ha-icon><h3>${T.askDel}</h3><p>${T.delNote}</p><div class="btns"><button class="bt" data-a="no">${T.cancel}</button><button class="bt on" data-a="yes" data-v="del">${T.del}</button></div></div>`);
    if (this._ask === 'load') return this._html(el, this._tankAsk(d));
    if (this._ask === 'clean') { const a = this._ash(d), cal = a && a.ratio >= .2; return this._html(el, `<div class="ask"><ha-icon icon="mdi:broom" style="--mdc-icon-size:46px;color:var(--ac)"></ha-icon><h3>${T.cAsk}</h3>${['off', 'offline'].includes(d.phase) ? '' : `<p style="color:#ff8f86;opacity:1">⚠️ ${T.cHot}</p>`}<p>${cal ? T.cAskN : T.cAsk0}</p>${cal ? `<div class="seg wrap">${[[25, '¼'], [50, '½'], [75, '¾'], [100, '100%'], [125, T.cOver]].map(([v, n]) => `<button data-a="cyes" data-v="${v}">${n}</button>`).join('')}</div>` : ''}<div class="btns"><button class="bt" data-a="no">${T.cancel}</button><button class="bt ${cal ? '' : 'on'}" data-a="cyes" data-v="">${cal ? T.cDunno : T.cDone}</button></div></div>`); }
    if (this._ask) return this._html(el, `<div class="ask"><ha-icon icon="mdi:${this._ask === 'on' ? 'fire' : 'power'}" style="--mdc-icon-size:46px;color:var(--ac)"></ha-icon><h3>${this._ask === 'on' ? T.askOn : T.askOff}</h3>${this._ask === 'on' ? `<p>${T.askOnNote}</p>` : ''}<div class="btns"><button class="bt" data-a="no">${T.cancel}</button><button class="bt on" data-a="yes" data-v="${this._ask}">${this._ask === 'on' ? T.turnOn : T.turnOff}</button></div></div>`);
    const t = this._tab || 'temp', none = `<div class="sub" style="padding:22px 0">${T.noCtl}</div>`; let b = '';
    if (t === 'temp') {
      b = d.target === null ? none : `<div class="dial"><button class="rnd" data-a="minus" aria-label="−"><ha-icon icon="mdi:minus"></ha-icon></button><div class="v">${this._n(d.target)}<small>°</small></div><button class="rnd" data-a="plus" aria-label="+"><ha-icon icon="mdi:plus"></ha-icon></button></div><div class="sub">${T.room}: ${this._n(d.room, 1)} ${esc(d.unit)}</div><input type="range" aria-label="${T.temp}" data-r="target" data-u="°" min="${d.min}" max="${d.max}" step="${d.step}" value="${d.target}">`;
      const pm = d.a.preset_modes; if (Array.isArray(pm) && pm.length > 1) { const v = this._pending('preset', d.a.preset_mode); b += `<div class="cap" style="margin-top:10px">${T.preset}</div><div class="seg wrap">${pm.map(p => `<button data-a="preset" data-v="${esc(p)}" class="${p === v ? 'on' : ''}">${esc(this._hass.formatEntityAttributeValue ? this._hass.formatEntityAttributeValue(d.cl, 'preset_mode', p) : p)}</button>`).join('')}</div>`; }
    } else if (t === 'flame') b = (d.power ? this._seg('power_level', d.power) : none) + (this._toggles() ? `<div class="btns" style="margin-top:14px">${this._toggles()}</div>` : '');
    else if (t === 'sched') b = this._schedTab(d);
    else if (t === 'clean') b = this._cleanTab(d);
    else if (t === 'tank') b = this._tankTab(d);
    else if (t === 'air') b = d.fan ? this._seg('fan', d.fan) : none;
    else { const st = this._s('status'), li = this._list(d); b = `<button class="li" data-a="more" data-v="${esc(st ? st.entity_id : c.entity || this._e.power)}"><ha-icon icon="mdi:fireplace"></ha-icon><span>${T.status}</span><b>${esc(d.label)}</b></button>` + li.map(([id, i, n, v]) => `<button class="li" data-a="more" data-v="${esc(id)}"><ha-icon icon="${esc(i)}"></ha-icon><span>${esc(n)}</span><b>${esc(v)}</b></button>`).join('') + `<div class="sub" style="margin:12px 0 0;font-size:12px">${T.details}</div>` + this._animBox() + `<div class="sub" style="margin:10px 0 0;font-size:11px">Stove+ ${CARD_VERSION}</div>`; }
    const tabs = [['temp', this._tankOn && this._ashOn ? T.tabT : T.temp], ['flame', T.flame], ['air', T.air], ...(c.show_schedule === false ? [] : [['sched', T.sched]]), ...(this._tankOn ? [['tank', T.tk]] : []), ...(this._ashOn ? [['clean', T.clean]] : []), ['info', T.info]];
    this._html(el, `<div class="row"><div><div class="nm">${esc(c.name ?? d.cl?.attributes.friendly_name ?? '')}</div><div class="cap">${esc(d.label)}</div></div><button class="rnd" data-a="close" aria-label="${T.close}"><ha-icon icon="mdi:close"></ha-icon></button></div><div class="tabs">${tabs.map(([k, n]) => `<button data-a="tab" data-v="${k}" class="${k === t ? 'on' : ''}">${n}</button>`).join('')}</div>${b}${d.on === null || t === 'sched' || t === 'clean' || t === 'tank' ? '' : `<div class="btns" style="margin-top:18px"><button class="bt ${d.on ? 'on' : ''}" data-a="power"><ha-icon icon="mdi:power"></ha-icon>${d.on ? T.turnOff : T.turnOn}</button></div>`}${this._msg ? `<div class="toast" style="margin-top:10px">⚠️ ${esc(this._msg)}</div>` : ''}`);
  }
}
/* Su alcune app e browser Home Assistant sostituisce il registro dei componenti dopo che la card si e' gia' registrata: si registra di nuovo / HA may swap the element registry after the card has loaded: register again */
function registra(tag, K) { const f = () => { if (!customElements.get(tag)) customElements.define(tag, K); }; f(); customElements.whenDefined('home-assistant').then(f); let n = 0; const t = setInterval(() => { f(); if (++n > 150) clearInterval(t); }, 200); }
registra('stove-plus-card', StovePlusCard);
window.customCards = window.customCards || [];
if (!window.customCards.some(c => c.type === 'stove-plus-card')) window.customCards.push({ type: 'stove-plus-card', name: 'Stove+', description: TXT[(navigator.language || 'en').startsWith('it') ? 'it' : 'en'].desc, preview: true, documentationURL: 'https://github.com/alfazulu77/stove-plus-card' });
console.info(`%c STOVE+ CARD %c ${CARD_VERSION} `, 'background:#ff8a3d;color:#1c0d02;font-weight:700', 'background:#222;color:#ff8a3d');
})();
