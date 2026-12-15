# Price alerts

A price alert tells you when a market crosses a level. DegenView checks it on your computer, so you need no account or online service.

## Create an alert

Start from any of these:

- the bell in a chart's header (**Create Price Alert**);
- a watchlist row's menu, **Create Price Alert…**;
- a right-click on the chart, **Add alert on SYMBOL at PRICE…**, which starts at the price you clicked;
- a price-line drawing's menu, **Add alert at this price**.

The sheet opens with these choices:

| Setting | Options |
| --- | --- |
| **Alert me when the price** | **Crossing**, **Above**, **Below**, **Rises**, **Falls** |
| **Target price** | The level, or a percentage for Rises and Falls |
| **Currency** | The market's own (the default), or a conversion to USD, EUR, GBP, JPY or CHF |
| **How often** | **Once** or **Every time** |
| Note | Optional text |
| **Sound alert** | Optional, plays a sound when this alert fires, see [Alert sounds](#alert-sounds) |
| **Send to webhooks** | Optional, see [Delivery and webhooks](/alerts/delivery) |

![The price alert editor](/images/alerts/alert-editor.png)

An alert is in the market's own currency unless you pick another: euros on `BTC-EUR`, yen on `USD_JPY`. Picking another currency converts the price with the current exchange rate before comparing it. Conversion is offered only for markets quoted in dollars (or a dollar stablecoin), EUR, GBP, JPY or CHF.

An alert on a [US index](/markets/symbol-search#indices) is in **Points**, with no currency to choose.

**Crossing** watches a level in both directions: it fires when the price passes the level going up and when it passes going down, so you need one alert instead of an **Above** and a **Below** on the same level.

**Rises** and **Falls** work from the current price: "rises 10%" means 10% above the price when you open the sheet. They need a fresh price. If the same alert already exists, the sheet warns you before saving a second one.

## How an alert fires

An alert fires when the price **crosses** the level, from the far side to the near side. A price that is simply sitting past the level does not fire it.

- **Once** fires, then waits in the **Triggered** tab until you re-enable it.
- **Every time** re-arms after the price crosses back, and fires on the next crossing. A **Crossing** alert has no side to wait on: it is ready again on the next price, so a price that goes back through the level fires it again at once.
- Each new price update is checked once against each alert.
- A market published late ([delayed prices](/markets/symbol-search#delayed-prices)) alerts late: the history, and `{{timenow}}` in a webhook, give when the alert fired, not when the price traded.

An alert can only fire while DegenView is watching the market. A crossing that happens while the app is closed and no [background agent](/alerts/delivery) is running is not reported afterwards.

## Alert sounds

Turn on **Sound alert** in the sheet to play a sound when this alert fires. Click the card to fold its options away or show them again; folded, it says what is chosen. Once it is on, choose:

- **Sound**: **Chime**, **Bell** or **Tick**. **Play** lets you hear the one selected.
- **Repeat**: how many times it plays in a row: 1, 2, 3 or 5 times.

![The sound options of the price alert editor](/images/alerts/alert-sound.png)

The sound replaces the notification's own chime for that alert, so you hear it once. Alerts without **Sound alert** keep the notification's chime, as set by **Sound** in **Settings ▸ Notifications**. That switch is also the master one: with **Sound** off there, no alert plays a sound, whatever you chose in the sheet.

Alerts that fire together play their sounds one after another, never on top of each other, and the same sound requested twice in a burst is heard once. On Windows and Linux the sound plays while DegenView is open, and on macOS the [background agent](/alerts/delivery) plays it after you quit. Duplicating an alert in the [Alerts center](/alerts/alerts-center) keeps its sound.

## Alert lines on the chart

Each active or paused alert is a dashed line at its level, with an arrow at the right edge of the plot.

![Alert lines with their pills](/images/alerts/alert-lines.png)

- Click the arrow to open a pill with the level and a bin. Click again to close it.
- **Drag the arrow or pill up or down** to reprice the alert. It snaps to the price tick. Dragging an **Above** or **Below** alert across the current price flips its direction; a **Crossing** alert keeps watching both. Press Esc to cancel a drag.
- A **Crossing** alert's arrow points both ways.
- Right-click for **Edit alert…**, **Pause alert** or **Resume alert**, and **Delete alert**.

Percentage alerts cannot be dragged. Alerts in a currency with no exchange rate are not drawn.

## Limits

- An AI assistant using the [MCP server](/mcp/setup) cannot create a new price alert once you already have 500.
- An AI assistant using the [MCP server](/mcp/setup) can list a **Crossing** alert and change its level, currency, frequency or note, but it cannot create one or change its direction.
- Prediction markets and CoinMarketCap indices do not support alerts.
- Alerts are not available during [replay](/trading/replay).

Manage them in the [Alerts center](/alerts/alerts-center). For Pine Script alerts, see [Script alerts](/alerts/script-alerts).
