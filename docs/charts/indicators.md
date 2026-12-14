# Indicators

Indicators add context to a chart without changing the price data. DegenView has 25 built in: five native ones and 20 that are Pine scripts bundled with the app. You can also add your own with [Pine scripts](/pine/using-scripts).

## The built-in indicators

Five are native to the chart:

| Indicator | What it shows |
| --- | --- |
| **Volume** (**Vol** on the chart) | Turnover per candle, as bars along the bottom. Only for markets that report volume. |
| **RSI** | Momentum from 0 to 100 in its own pane, with guides at 30 and 70. |
| **EMA** | An exponential moving average of the closes, on the price scale. Periods 9, 20, 50, 100 or 200 (20 by default). |
| **Bollinger Bands** | A 20-period average with bands two standard deviations either side. |
| **Trend Flips** | Bullish and bearish markers from a 10-period ATR × 3 trend line. They appear after the candle closes and can whipsaw in sideways markets. |

::: info Newer builds
Volume colours are not in the latest release yet.
:::

The volume bars follow the candle colours. Open **Chart settings ▸ Indicators**: while **Volume Bars** is on, two rows under it let you pick a colour for **Rising volume** and for **Falling volume**, and **Reset** returns one to following the candles. **Color based on previous close** below it, which colours a bar by its close against the previous close instead of its own open.

Each native indicator can be added once per chart. RSI needs more than 14 candles, so zoom out or pick a longer timeframe if it looks empty.

The other 20 are ordinary Pine scripts that ship inside DegenView. They are always available, never appear in your scripts folder, and have inputs and styles like any script:

| Family | Indicators |
| --- | --- |
| **Trend** | Ichimoku Cloud, Parabolic SAR, Moving Average Ribbon, Linear Regression Bands, ADX / DMI, Aroon |
| **Momentum** | MACD, Stochastic, Stochastic RSI, CCI, Williams %R, Awesome Oscillator |
| **Volatility** | Donchian Channels, Keltner Channels, ATR |
| **Volume & Flow** | VWAP, Chaikin Money Flow, Money Flow Index, OBV |
| **Structure** | Williams Fractals |

Ichimoku, Parabolic SAR, the channels, the ribbon, VWAP, Williams Fractals and Linear Regression Bands draw on the price. The rest get a pane of their own. You can add a bundled indicator more than once, for example two MACDs with different lengths. VWAP needs volume.

## How to add one

1. Click a chart to focus it, then click **Indicators** in the toolbar. The picker opens.
2. Type in the search box, or browse the sidebar. Searching looks through every section and also matches aliases, so "stoch rsi" finds **Stochastic RSI**.
3. Click a card to see its preview and description, then click **Add to chart**. Return adds the selected one and closes the picker. Shift+Return adds it and keeps the picker open.

![The indicator picker](/images/charts/add-indicator.png)

The sidebar groups the list:

- **Yours**: **Favorites**, **Recents**, **My scripts** (your saved Pine scripts) and **Open Pine Studio**.
- **Built-in**: **Overlays** and **Separate pane**.
- **Library**: **Discover**, a popular row followed by the rest in a shuffled order (click **Shuffle** for another), and **All indicators**.
- **Families**: Trend, Momentum, Volatility, Volume & Flow and Structure.

Each card shows a small preview chart drawn on made-up bars. The detail panel has the description, the author and licence, and whether the indicator draws on the price (**Overlay**) or in its own pane (**Separate pane**). An indicator already on the chart says **On chart**, and its button reads **Remove from chart** (native ones) or **Add another copy** (scripts and bundled ones). The star next to **Add to chart** adds the indicator to your **Favorites**; press F to do the same from the keyboard. Arrow keys move through the list and Esc, or **Done**, closes the picker.

The picker reopens on the sidebar entry you chose last, also after a restart (in builds newer than the last release).

**Recents** lists what you used last, newest first: what you added to a chart or opened in [Pine Studio](/pine/writing-scripts). Pine Studio's script picker shows the same Favorites and Recents. Favorites [sync with iCloud](/settings/icloud-sync); Recents stay on each computer. Recents is in builds newer than the last release.

The button is greyed out when no market chart is focused. On a line chart only Volume is offered of the native indicators, and scripts are not.

## Pine scripts

Your saved indicators and strategies are listed under **My scripts**. Everything added from the picker, native or script, is one step for undo.

## The legend

Each indicator on a chart has a row: under the title for what draws on the price, and at the top of its own pane for the rest. A row shows the name, the settings it is computed with and its values in the colours it draws with. The values are those of the bar under the pointer, or of the last bar; **∅** means the indicator has none there.

Hover a row for its buttons:

- The eye hides or shows the indicator and keeps its settings. A hidden indicator keeps its row, and a script keeps its pane.
- **Settings** opens the options. Only EMA and Pine scripts have it; for EMA you pick the period.
- **Source code** opens a script you saved yourself in [Pine Studio](/pine/writing-scripts). Bundled indicators have no such button.
- **Remove** takes it off the chart.
- **More** opens a menu: also **Visual order**, **EMA period**, **Reset points…**, **Pine logs** and **Object tree**, where they apply.

Click a row, or one of the indicator's lines on the chart, to select the indicator, and double-click the row to open its settings. A selected script's [times and prices](/pine/using-scripts#set-inputs-by-clicking-the-chart) can be dragged on the chart.

The small arrow under the price chart's rows folds the whole legend away, on every pane. Folded, it shows how many rows the price chart has, when there is more than one. With no row on the price chart there is no arrow, and the panes' rows stay visible.

You can also remove an indicator where it is drawn: middle click one of its lines, marks, labels or columns, on the price chart or in its own pane. Backgrounds, shaded areas between lines and tables do not count, a drawing on top is deleted first, and a line hidden behind a candle cannot be reached there. ⌘Z (Ctrl+Z on Windows and Linux) brings the indicator back.

Right-click a row to choose what is written: **Chart values**, **Bar change values**, **Indicator titles**, **Indicator inputs** and **Indicator values**. The same switches are on the **Status line** tab of the chart settings. Inputs follow the names: while **Indicator titles** is off, **Indicator inputs** is greyed out.

## In front of or behind the candles

Indicators on the price chart are drawn behind the candles, so they do not cover the price.

- **Point** at an indicator's line, mark or box to bring the whole indicator to the front. It goes back when you move away. Pointing at a candle does the same for the candles.
- **Click** it to select it. A selected indicator stays in front until you click somewhere else or press Esc.

A [Pine script](/pine/using-scripts) can ask to be drawn in front with `behind_chart = false`, and you can change the order yourself: open **More** on the script's row and choose **Bring to front** or **Send behind chart** under **Visual order**. Tables and a strategy's trade markers are always in front.

## Panes

A Pine script or bundled indicator that does not draw on the price, such as MACD, Stochastic or ATR, gets a pane of its own under the candles. The panes share the chart's time axis and crosshair, and each has its own price scale. On a line chart there are no panes: every script draws over the line.

Hover a pane to show its buttons in its top right corner:

- **Move pane up** and **Move pane down** change the order of the panes. This is also the order of the scripts in **Chart settings ▸ Scripts**.
- **Collapse pane** folds it to its title strip; **Expand pane** opens it again. The script keeps running.
- **Maximize pane** gives it the whole chart but the time axis; **Restore pane** brings the candles back.
- **Remove script from the chart** removes it.

In **Chart settings ▸ Canvas**, **Buttons ▸ Pane** chooses when the buttons show, and **Pane separators** styles the line above each pane.

### Resize a pane

Drag the line above a pane up or down. Over the line the pointer becomes a resize arrow.

- The line under the candles trades height between the candles and the pane below it.
- A line between two panes trades height between those two panes. The candles and the other panes keep their size.
- A pane never gets smaller than its title strip and a few rows, and the candles keep room of their own, so a drag stops there.

Each pane's height is saved with its script, as a share of the chart's height. It stays after a restart, grows and shrinks with the window, and moves with the pane when you change the order. Panes you have never dragged split 30 % of the chart between them; a pane added later starts at that size and takes its room from the candles.

Undo and redo of adding or removing a script leave the panes' heights and folded state as they are, and a script that comes back after a removal has the height it had. Collapsed and maximized panes have no line to drag, and the lines do nothing during **Select portion** or while you pick bars for a replay start or for Pine logs.

## Use the settings sheet instead

Open **Chart settings** (click the market name) and choose the **Indicators** tab. It lists the five native indicators with a switch each, and the EMA period picker.

![Indicators page in chart settings](/images/charts/settings-indicators.png)

The same sheet has a **Scripts** tab for Pine scripts on the chart. To remove several at once, right-click the chart and choose **Remove N indicators**.

## Limits

Prediction-market and CoinMarketCap charts are lines, and have no volume bars. CoinMarketCap charts have no indicators or scripts at all. On other line charts the picker offers no Pine scripts.
