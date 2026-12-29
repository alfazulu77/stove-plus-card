# Guida a Stove+ card

[🇬🇧 English guide](GUIDE.md) · [Torna al README](README.md)

1. [Primo avvio](#1-primo-avvio)
2. [Leggere la card](#2-leggere-la-card)
3. [Accendere e spegnere](#3-accendere-e-spegnere)
4. [Temperatura, potenza e ventola](#4-temperatura-potenza-e-ventola)
5. [Programmare gli orari](#5-programmare-gli-orari)
6. [Pulizia e cenere](#6-pulizia-e-cenere)
7. [Livello del pellet](#7-livello-del-pellet)
8. [Termometri e altri sensori](#8-termometri-e-altri-sensori)
9. [Personalizzare l'aspetto](#9-personalizzare-laspetto)
10. [Animazioni e tablet lenti](#10-animazioni-e-tablet-lenti)
11. [Entità e stati particolari](#11-entità-e-stati-particolari)
12. [Aggiornare la card](#12-aggiornare-la-card)
13. [Problemi comuni](#13-problemi-comuni)

## 1. Primo avvio

1. Installa la card come spiegato nel [README](README.md#installazione-con-hacs) e ricarica la pagina.
2. Apri la plancia, tocca la **matita** e poi **Aggiungi scheda**.
3. Cerca **Stove+** e selezionala.
4. In **Stufa (termostato)** scegli l'entità `climate` o `water_heater` della stufa.
5. Premi **Salva**.

La card cerca da sola potenza, ventola, stato, fumi e gli altri dati dello stesso dispositivo. Se la stufa ha solo un interruttore, passa all'editor di codice e indica `power: switch.la_mia_stufa` al posto di `entity`.

## 2. Leggere la card

| Dove tocchi | Cosa si apre |
|---|---|
| Etichetta di stato in alto a destra, tubo | **Info**: stato, sensori, animazioni, versione |
| Display | **Temperatura** |
| Griglia | **Aria**: ventola |
| Vetro, parte bassa della stufa, pallini | **Fiamma**: potenza, eco e crono |
| Etichetta con il sacco, botola | **Pellet** |
| Etichetta con la scopa | **Pulizia** |
| Etichetta di un sensore | Dettagli e storico in Home Assistant |

- **Display**: il numero grande è la temperatura ambiente, quello con ▸ è la temperatura impostata. In **Display → Numero principale** puoi scambiarli.
- **Fiamma**: segue lo stato della stufa e cresce con la potenza.
- **Pallini sotto il vetro**: livello di potenza.
- **Display rosso**: allarme o pellet in esaurimento. In allarme il display lampeggia.

Le schede e i pulsanti compaiono solo se la tua integrazione mette a disposizione quel comando.

## 3. Accendere e spegnere

1. Tocca **Accendi** o **Spegni**.
2. Conferma nella finestra che si apre.

Prima di accendere controlla che il braciere sia pulito, lo sportello chiuso e che nessuno stia lavorando sulla stufa. Per togliere la conferma: editor → **Comandi e disposizione → Chiedi conferma**.

## 4. Temperatura, potenza e ventola

- **Temperatura**: usa **+** e **−**, oppure tocca il display e sposta il cursore. Il comando parte dopo l'ultimo tocco.
- **Programma** (se disponibile): nella stessa scheda, sotto il cursore.
- **Potenza**: tocca un livello nel riquadro **Potenza** o nella scheda **Fiamma**.
- **Ventola**: tocca un livello nel riquadro **Ventola** o nella scheda **Aria**.
- **Eco** e **Crono**: pulsanti accesi quando la funzione è attiva. *Crono* è il programma interno della stufa, diverso dagli orari creati dalla card.

Limiti e passo della temperatura arrivano dalla stufa. Puoi cambiarli in **Comandi e disposizione**.

## 5. Programmare gli orari

Serve un utente **amministratore**.

### Creare un programma

1. Nel riquadro **Programmazione** tocca **+**.
2. Attiva **Accendi alle**, **Spegni alle** o entrambi e scegli l'ora.
3. Scegli i **giorni**.
4. Se vuoi, attiva **Imposta la temperatura** e scegli la **Potenza**.
5. **Accendi solo se in casa è più freddo della temperatura scelta** evita accensioni inutili.
6. Tocca **Salva**.

Se lo spegnimento è prima dell'accensione (per esempio 22:00 → 06:00), avviene il giorno dopo.

### Modificare, fermare o eliminare

- **Interruttore a destra**: ferma o riattiva il programma senza cancellarlo.
- **Tocca il programma**: lo modifichi; da lì puoi anche toccare **Elimina**.
- **Altre automazioni che usano la stufa**: automazioni già presenti. Le attivi o disattivi da qui, ma si modificano in Home Assistant.

Ogni programma è una vera automazione, visibile in **Impostazioni → Automazioni**. Se la modifichi lì, la card non può più aprirla nel suo modulo.

> La stufa si accende da sola all'ora scelta: braciere pulito, sportello chiuso e pellet nel serbatoio. Se anche il crono interno è attivo, i due programmi possono sovrapporsi.

## 6. Pulizia e cenere

![Pulizia e cenere](images/cleaning.png)

La card stima la cenere nel cassetto dalle ore di accensione e dalla potenza, ti avvisa quando è ora di pulire e intanto sporca vetro e braciere nel disegno.

### Attivare il calcolo

1. Con un utente **amministratore** tocca **Attiva il calcolo della cenere**, poi di nuovo il pulsante nella scheda **Pulizia**.
2. Controlla i dati (tabella sotto).
3. In **Quanto è pieno adesso** scrivi 0 se hai appena pulito, altrimenti una stima.
4. Scegli i **telefoni da avvisare**. Compaiono quelli con l'app di Home Assistant collegata.
5. Tocca **Salva**.

La card crea quattro aiutanti e un'automazione. Il conteggio avanza **ogni 10 minuti** mentre la stufa lavora, anche a plancia chiusa, ed è uguale su tutti i dispositivi.

### Dati per il calcolo

Si cambiano quando vuoi da **Pulizia → Dati per il calcolo**.

| Dato | Iniziale | Dove trovarlo |
|---|---|---|
| Consumo a potenza minima | 0,83 kg/h | scheda tecnica della stufa |
| Consumo a potenza massima | 1,94 kg/h | scheda tecnica della stufa |
| Cenere del pellet | 0,7 % | scritto sul sacco |
| Capienza del cassetto | 2 litri | lunghezza × larghezza × altezza in cm, diviso 1000 |
| Peso di un litro di cenere | 400 g | valore ipotizzato: pesa un litro di cenere **fredda** |
| Correzione dalle pulizie | × 1 | si aggiorna da sola |
| Quanto è pieno adesso | 0 % | per correggere il livello a mano |
| Avvisa quando è pieno al | 90 % | a scelta |
| Avvisa comunque dopo | 0 giorni (mai) | per pulire a intervalli fissi |
| Ora del promemoria | 18:00 | a scelta |

Sotto i dati leggi subito quanti kg di pellet e quante ore servono per riempire il cassetto.

**Esempio**: 10 ore a potenza massima = 10 × 1,94 = 19,4 kg di pellet. Con lo 0,7 % di cenere sono circa 136 g. Un cassetto da 2 litri ne contiene circa 800 g, quindi è pieno al 17 %.

### Quando arriva l'avviso

- L'etichetta con la scopa e la barra diventano rosse.
- Arriva una notifica in Home Assistant e sui telefoni scelti.
- L'avviso si ripete ogni giorno all'ora del promemoria, finché non segni la pulizia.

### Segnare la pulizia

1. Spegni la stufa e aspetta che sia **fredda**.
2. Svuota il cassetto, pulisci braciere e vetro.
3. Tocca **Ho pulito**.
4. Indica quanto era pieno davvero il cassetto: le stime successive si correggono. Con **Non lo so** riparte solo il conteggio.

Subito dopo la card torna sulla stufa: lo sportello si apre, l'aspirapolvere toglie la cenere, poi lo straccio pulisce il vetro.

![Pulizia e caricamento del pellet](images/animations.png)

La domanda compare quando la stima è almeno al 20 %. Puoi toccare **Ho pulito** anche nella notifica del telefono: azzera il conteggio, ma senza correzione.

> ⚠️ Metti la cenere in un contenitore di metallo chiuso: può nascondere braci. Il calcolo è una stima e non sostituisce i controlli e la manutenzione indicati nel manuale.

### Regolare o togliere

- **Quanto si sporca il disegno**: editor → **Pulizia e cenere**, da 0 (sempre pulito) a 150 %.
- **Togliere l'animazione**: editor → **Pulizia e cenere**, togli **Animazione quando hai pulito**. Con le animazioni **Spente** non parte.
- **Nascondere la pulizia**: togli **Mostra la pulizia**. Il conteggio e gli avvisi continuano.
- **Mettere in pausa**: disattiva l'automazione *… · cenere e pulizia*.
- **Eliminare tutto**: cancella quell'automazione e i quattro aiutanti in **Impostazioni → Dispositivi e servizi → Aiutanti**. I loro identificativi iniziano con `stove_plus_`.
- **Se cambi le entità della stufa** (stato, accensione o potenza): riapri **Dati per il calcolo** e tocca **Salva**, così l'automazione si aggiorna.

Con il combustibile **Gas** la pulizia non compare. Con la **legna** inserisci i consumi e la cenere della tua stufa.

## 7. Livello del pellet

![Livello del pellet](images/pellet.png)

La card stima quanto pellet resta nel serbatoio e per quante ore basta. Quando sta per finire ti avvisa; quando registri il caricamento, nel disegno la botola si apre e un sacco versa il pellet.

### Attivare il livello

1. Riempi il serbatoio.
2. Con un utente **amministratore** tocca **Attiva il livello del pellet**, poi di nuovo il pulsante nella scheda **Pellet**.
3. Controlla i dati e scegli i telefoni da avvisare.
4. Tocca **Salva**.

La card crea due aiutanti e un'automazione. Il livello scende **ogni 10 minuti** mentre la stufa lavora, anche a plancia chiusa.

| Dato | Iniziale | Dove trovarlo |
|---|---|---|
| Consumo a potenza minima e massima | 0,83 e 1,94 kg/h | scheda tecnica; vale anche per la cenere |
| Correzione dai caricamenti | × 1 | si aggiorna da sola |
| Capienza del serbatoio | 18 kg | scheda tecnica |
| Peso di un sacco | 15 kg | scritto sul sacco |
| Quanto è pieno adesso | 100 % | per correggere il livello a mano |
| Avvisa quando resta il | 20 % | a scelta |

### Quando arriva l'avviso

- Alla soglia scelta e di nuovo al 5 %, in Home Assistant e sui telefoni.
- Anche quando la stufa stessa segnala il pellet in esaurimento, se la tua integrazione lo comunica con gli stati `low_pellet`, `end_pellet` o `error_no_pellet`.
- L'etichetta con il sacco e la barra restano rosse finché non registri il caricamento.

### Registrare un caricamento

1. Carica il pellet seguendo il manuale della stufa e richiudi bene la botola.
2. Tocca **Ho caricato**.
3. Se lo sai, indica quanto ne restava davvero: le stime successive si correggono. La domanda compare dopo aver consumato almeno un quarto di serbatoio.
4. Scegli **½ sacco**, **1 sacco** o **Pieno**: la card torna sulla stufa e il sacco versa il pellet nella botola.

Il pulsante **Ho riempito il serbatoio** nella notifica del telefono riporta il livello al 100 %.

> ⚠️ Se la stufa è accesa non appoggiare il sacco sulle parti calde.

### Regolare o togliere

- **Solo l'animazione**: editor → **Livello del pellet**, togli **Animazione del sacco quando carichi**. Con le animazioni **Spente** non parte.
- **Nascondere tutto**: togli **Mostra il livello del pellet**. Conteggio e avvisi continuano.
- **Mettere in pausa**: disattiva l'automazione *… · livello del pellet*.

Il livello compare solo con il combustibile **Pellet**.

## 8. Termometri e altri sensori

1. Editor → **Termometri e altri sensori**.
2. Aggiungi una voce e scegli l'**entità**.
3. Facoltativi: nome, icona e umidità dello stesso termometro.
4. Scegli **dove mostrarla**:
   - **Riquadro**: valore grande, con umidità sotto
   - **Etichetta piccola**: insieme agli altri sensori
   - **Sulla stufa**: accanto al disegno, al massimo tre
5. Premi **Salva**.

Funziona con qualsiasi entità, non solo con i termometri.

## 9. Personalizzare l'aspetto

Apri la plancia, tocca la **matita**, poi **Modifica** sulla card. L'anteprima cambia subito.

| Per cambiare | Sezione |
|---|---|
| Forma, colori principali, vetro, maniglia, sfondo, decorazione, grandezza | **Aspetto** |
| Scritta sulla stufa | **Marca e modello** |
| Maniglia, cornice, griglia, tubo, interno | **Colori dei singoli pezzi** |
| Combustibile, colore, altezza e velocità della fiamma, fumo, scintille | **Fiamma e animazioni** |
| Colore e contenuto del display | **Display** |
| Verticale o orizzontale, comandi, riquadri visibili | **Comandi e disposizione** |

- Per un colore a scelta imposta **Personalizzato** e poi il colore accanto.
- La decorazione **Automatico** mostra il Natale dall'8 dicembre al 6 gennaio.
- **Comandi → Compatti** mostra solo i comandi principali; **Nessuno** lascia solo la stufa, che resta toccabile.

## 10. Animazioni e tablet lenti

Tocca lo stato in alto a destra. In **Animazioni su questo dispositivo** scegli **Complete**, **Ridotte** o **Spente**. Vale solo per il dispositivo che stai usando; **Predefinite** torna alla scelta della card.

Se nel dispositivo è attiva la riduzione dei movimenti, le animazioni restano spente.

## 11. Entità e stati particolari

- **Dato mancante o sbagliato**: editor → **Entità**, scegli quella giusta.
- **Nascondere un dato riconosciuto da sola**: nel codice YAML scrivi per esempio `pump: false`.
- **Stato non riconosciuto**: associa i valori della tua stufa.

```yaml
states:
  ignition: ['2', 'FASE 1']
  heating: ['5']
  cooling: ['7']
```

Stati possibili: `off`, `ignition`, `heating`, `idle`, `cooling`, `cleaning`, `error`, `offline`. L'elenco completo delle opzioni è nel [README](README.md#opzioni--options).

## 12. Aggiornare la card

1. In **HACS** apri **Stove+ card** e scarica l'aggiornamento.
2. Chiudi e riapri l'app, o ricarica la pagina.
3. Controlla la versione in fondo alla scheda **Info**.

Le impostazioni e il conteggio della cenere restano.

## 13. Problemi comuni

| Problema | Cosa fare |
|---|---|
| La versione non cambia | Chiudi del tutto l'app e riaprila; nel browser svuota la cache |
| «Entità non trovata» | L'entità è stata rinominata o l'integrazione non è attiva: scegline un'altra nell'editor |
| Mancano potenza o ventola | Impostale in **Entità**; se non esistono, l'integrazione non le offre |
| «Comando non riuscito» | Prova lo stesso comando dalla pagina dell'entità: se non va, il problema è nell'integrazione |
| Non posso creare programmi | Entra con un utente amministratore |
| La cenere resta a 0 | La card deve mostrare **In funzione** o **Accensione**; aspetta 10–20 minuti e controlla che l'automazione sia attiva |
| «Conteggio in pausa» | Riattiva l'automazione *… · cenere e pulizia* o *… · livello del pellet* |
| «Manca l'automazione del conteggio» | Apri **Dati per il calcolo** e tocca **Salva** |
| Nessun avviso sul telefono | In **Dati per il calcolo** controlla che il telefono sia selezionato e che l'app possa inviare notifiche |
| Telefono assente dall'elenco | Apri l'app di Home Assistant su quel telefono, consenti le notifiche e riavvia Home Assistant |
| La stima è lontana dalla realtà | Correggi capienza e consumi; a ogni pulizia indica quanto era pieno il cassetto |

Serve altro aiuto? [Apri una segnalazione](https://github.com/alfazulu77/stove-plus-card/issues) con versione della card, elenco delle entità e loro stati.
