# Stove+ card guide

[🇮🇹 Guida in italiano](GUIDA.md) · [Back to the README](README.md)

## 1. First steps

1. Install the card as described in the [README](README.md#install-with-hacs) and reload the page.
2. Open the dashboard, tap the **pencil**, then **Add card**, and pick **Stove+**.
3. Under **Stove (climate)** choose your `climate` or `water_heater` entity and press **Save**.

The card finds power, fan, status and flue gas entities of the same device. If your stove only has a switch, use the code editor and set `power: switch.my_stove` instead of `entity`.

## 2. Reading the card

| Touch | Opens |
|---|---|
| Status label at the top right, pipe | **Info**: status, sensors, animations, version |
| Display | **Temperature** |
| Grille | **Air**: fan |
| Glass, lower part, dots | **Flame**: power, eco, schedule mode |
| Bag label, lid | **Pellets** |
| Broom label | **Cleaning** |
| Sensor label | Details and history in Home Assistant |

The large number is the room temperature and ▸ is the target; swap them in **Display → Main number**. The dots show the power level. A red display means an alarm or low pellets. Controls appear only if your integration provides them.

## 3. Turning on and off

Tap **Turn on** or **Turn off**, then confirm. Before starting, check that the burn pot is clean, the door is closed and nobody is working on the stove. You can remove the confirmation in **Controls and layout → Ask for confirmation**.

## 4. Temperature, power and fan

- **Temperature**: use **+** and **−**, or tap the display and move the slider.
- **Power** and **fan**: tap a level on the card or in the **Flame** and **Air** tabs.
- **Eco** and **Schedule**: highlighted when active. This *Schedule* button is the stove's own timer, not the schedules created by the card.

## 5. Schedules

An **administrator** is required.

1. In the **Schedule** box tap **+**.
2. Turn on **Turn on at**, **Turn off at** or both, and choose times and days.
3. Optionally set temperature and power, or start only if the room is colder than the chosen temperature.
4. Tap **Save**.

If the off time is earlier than the on time, it applies to the next day. Use the switch to pause a schedule, or tap it to edit or delete it. Each schedule is a real automation; if you edit it in Home Assistant, the card can no longer open it in its form.

> The stove starts by itself at the chosen time: clean burn pot, door closed, pellets in the hopper.

## 6. Cleaning and ash

![Cleaning and ash](images/cleaning.png)

### Turning it on

1. As an **administrator** tap **Turn on the ash estimate**, then the button in the **Cleaning** tab.
2. Check the values below and enter how full the drawer is now.
3. Choose the phones to notify and tap **Save**.

The card creates four helpers and one automation, which counts **every 10 minutes** while the stove runs, even with the dashboard closed.

### Estimate settings

| Value | Initial | Where to find it |
|---|---|---|
| Use at minimum / full power | 0.83 / 1.94 kg/h | stove data sheet |
| Pellet ash | 0.7 % | on the bag |
| Drawer capacity | 2 litres | length × width × height in cm, divided by 1000 |
| Weight of one litre of ash | 400 g | assumed value: weigh one litre of **cold** ash |
| Correction from cleanings | × 1 | updates by itself |
| How full it is now | 0 % | to correct the level by hand |
| Alert when full at | 90 % | your choice |
| Alert anyway after | 0 days (never) | for cleaning at fixed intervals |
| Reminder time | 18:00 | your choice |

**Example**: 10 hours at full power burn 19.4 kg of pellets. With 0.7 % ash that is about 136 g, or 17 % of a 2-litre drawer.

### Alert and cleaning

The alert appears in Home Assistant and on the chosen phones, and repeats every day until you record the cleaning.

1. Turn the stove off and wait until it is **cold**.
2. Empty the drawer and clean the burn pot and glass.
3. Tap **I cleaned it** and say how full the drawer really was, so the next estimates improve. The question appears when the estimate is at least 20 %.

The drawing then opens the door, vacuums the ash and wipes the glass.

![Cleaning and pellet refill](images/animations.png)

The button in the phone notification resets the count without the correction.

> ⚠️ Put ash in a closed metal container: it can hide embers. This is an estimate and does not replace the checks and maintenance in your stove manual.

### Adjusting or removing it

- **How dirty the drawing gets**: editor → **Cleaning and ash**, 0 to 150 %.
- **No animation**: turn off **Animation when you have cleaned**.
- **Hide it**: turn off **Show cleaning**. Counting and alerts continue.
- **Pause it**: turn off the *… · ash and cleaning* automation.
- **Remove it**: delete that automation and the four helpers whose IDs start with `stove_plus_`.
- **After changing the stove's status, on/off or power entities**: open **Estimate settings** and tap **Save** to update the automation.

Cleaning is not shown for **gas**. For **wood**, enter your own consumption and ash values.

## 7. Pellet level

![Pellet level](images/pellet.png)

1. Fill the hopper.
2. As an **administrator** tap **Turn on the pellet level**, then the button in the **Pellets** tab.
3. Check consumption, hopper capacity (18 kg), bag weight (15 kg) and alert level (20 %), choose the phones and tap **Save**.

The card creates two helpers and one automation, which counts **every 10 minutes** while the stove runs. You are alerted at the chosen level, again at 5 %, and when the stove itself reports `low_pellet`, `end_pellet` or `error_no_pellet`.

After loading tap **I refilled it**, say how much was really left if you know, and choose **½ bag**, **1 bag** or **Full**: the lid opens and a bag pours the pellets in. The button in the phone notification sets the level to 100 %.

> ⚠️ Follow your stove manual. If the stove is running, keep the bag off hot parts and close the lid properly.

You can turn off the bag animation or hide the level in the editor under **Pellet level**.

## 8. Extra sensors

In the editor open **Thermometers and other sensors**, add an entity and, if you like, name, icon and humidity. Show it as a **tile**, a **small label** or **on the stove** (up to three).

## 9. Appearance

Pencil → **Edit** on the card. Shape, colours and background are in **Appearance**; the text on the stove in **Brand and model**; fuel and flame in **Flame and animations**; visible boxes in **Controls and layout**. Choose **Custom** to pick any colour. The **Automatic** decoration shows Christmas from 8 December to 6 January.

## 10. Animations

Tap the status label. Under **Animations on this device** choose **Full**, **Reduced** or **Off**. This applies only to the device you are using.

## 11. Entities and unusual states

Set wrong or missing entities in **Entities**. To hide one, write for example `pump: false` in YAML. Map unusual status values with `states`:

```yaml
states:
  ignition: ['2', 'PHASE 1']
  heating: ['5']
```

Available states: `off`, `ignition`, `heating`, `idle`, `cooling`, `cleaning`, `error`, `offline`. See all [options](README.md#opzioni--options).

## 12. Troubleshooting

| Problem | What to do |
|---|---|
| Version does not change | Close and reopen the app, or clear the browser cache |
| “Entity not found” | It was renamed or the integration is not running: choose another one |
| Power or fan missing | Set them in **Entities**; otherwise the integration does not provide them |
| Cannot create schedules | Sign in as an administrator |
| Ash stays at 0 | The card must show **Heating** or **Starting**; wait 10–20 minutes and check that the automation is on |
| “Counting automation is missing” | Open **Estimate settings** and tap **Save** |
| No phone alert | Check that the phone is selected and the app may send notifications |
| Estimate is off | Correct capacity and consumption, and answer how full the drawer was at each cleaning |

More help? [Open an issue](https://github.com/alfazulu77/stove-plus-card/issues) with the card version, entities and their states.
