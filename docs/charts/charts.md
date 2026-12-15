# Charts & navigation

Every chart is a card in your tab. This page covers what is on a card and how to move around it.

## What is on a chart

The top of each card is its header, left to right:

- A grip to drag the card to a new place.
- The source logo and the market name. Click either to open **Chart settings**.
- Beside the market name or the price, the change in percent across the bars you see.
- On the right: a star for **Favorites**, a camera for [snapshots](/charts/snapshots) and a bell for [price alerts](/alerts/price-alerts). Prediction-market and CoinMarketCap charts have no bell.

The change follows the title, like `+7.60 (+2.94%)`: how far one bar closed from the close before it. It reads the last bar, or the bar under the pointer while you hover, and takes that bar's colour; on line and area charts it is green when the price rose and red when it fell. On a narrow card it moves under the title, beside the price. Prediction-market and CoinMarketCap charts show the percent alone, for the leading outcome where there are several.

The chart type and the indicator picker are not in the header. They are buttons in the toolbar above the cards, and they act on the focused chart.

Under the header is the plot, with the price axis on the right and the time axis at the bottom ([pick how its dates and times read](/charts/settings-templates#dates-and-times)). Indicators are listed at the top left of the plot, in a [legend](/charts/indicators#the-legend). A line of open, high, low and close values stands above them, for the bar under the pointer or else the last one. A **Replay** badge appears in the header during [replay](/trading/replay). Right-click anywhere for the menus described in [Chart settings & templates](/charts/settings-templates).

## The toolbar

The toolbar runs across the top of every chart tab.

![The toolbar](/images/charts/toolbar.png)

From the left:

- The **timeframe** button, showing the current one such as **1D**, sets the candle size for every chart in the tab, or for the selected chart alone while [Sync timeframe](/charts/linked-charts#different-timeframes) is off. Your [favorite timeframes](/markets/adding-charts#favorite-timeframes) sit beside it.
- The **chart-type** button opens the [chart type](/charts/chart-types) menu.
- **Indicators** opens the [indicator picker](/charts/indicators).
- **Replay** starts and stops [historical replay](/trading/replay). While a replay is open it is lit.
- **Undo** and **Redo** step back and forward through changes to drawings, indicators, scripts and zooms. They are greyed out when there is nothing to undo or redo. The keyboard shortcuts do the same (see [Keyboard shortcuts](/reference/shortcuts)).

At the right, the layout menu shows the layout name (see [Layouts](/workspace/layouts)), followed by [**Chart grid**](/workspace/layouts#pick-a-grid), **Chart settings**, **Portfolio Tracker**, **Pine Studio**, the watchlist button and **Add Chart**.

Chart type, **Indicators** and **Chart settings** act on the focused chart, the one with the highlighted frame. Click a chart to focus it. They are greyed out when there is no market chart to act on, for instance in an empty tab. When the window is narrow, **Indicators**, **Replay** and **Add Chart** drop their labels and keep their icons.

## Move and zoom

| Do this | Result |
| --- | --- |
| Drag the plot | Pans. Dragging up or down also moves the price range and turns autoscale off. |
| Mouse wheel | Zooms the bars. The newest bar stays where it is, so you zoom in on the latest candles. |
| ⌘ + wheel (Ctrl + wheel on Windows and Linux) | Zooms the bars around the pointer. The candle under the pointer stays under it. |
| Pinch on a trackpad | Same as ⌘ + wheel: zooms around the pointer. Spread your fingers to show fewer bars. |
| Wheel, ⌘ + wheel or pinch over the price axis | Stretches the price range, like dragging the axis. The time is left alone. |
| Swipe sideways on a trackpad | Scrolls through time. |
| Drag the price axis | Stretches the price range. |
| Drag the time axis | Stretches the bars. The newest bar stays put. |
| Double-click the price axis | Turns autoscale back on. |
| Double-click the time axis | Jumps to the newest bars at default spacing. |
| Esc during a drag | Puts the view back where the drag started. |

A chart shows at least 20 bars, so zooming in stops there. Zooming around the pointer also moves the right edge of the chart. In [linked charts](/charts/linked-charts) that syncs position, the other charts follow it. There are no keyboard shortcuts for panning or zooming.

⌥R (Alt+R on Windows and Linux) resets the chart view of the focused chart: the newest candles at the normal spacing, with the price scale fitted again. Right-click the plot and choose **Reset chart view** for the same.

::: tip Zoom on one gesture
Hold ⌘ (Ctrl on Windows and Linux) and scroll to zoom on the candle you are looking at. Without the key, the wheel always zooms toward the newest bars.
:::

You can pan further right than the newest candle, until only two candles are left on screen.

When you scroll back, the price axis and script panes fit what is on screen.

## Navigation buttons

Five small buttons sit at the bottom left of the plot: **Zoom in**, **Zoom out**, **Scroll to the left**, **Scroll to the right** and **Reset chart view**. Like the time axis, they zoom around the newest bar. The scroll buttons stop at the newest bar; only dragging goes on into empty space. Show or hide them with the **Navigation** row in **Chart settings ▸ Canvas ▸ Buttons** (**Always visible**, **Visible on mouse over** or **Never visible**). They show on mouse over by default. Hiding them does not disable the wheel, the pinch or the trackpad.

## Scroll to the most recent bar

When you scroll back and the newest bar leaves the screen, a **»** button appears at the bottom right of the plot, in the row of the navigation buttons. Click it, or press ⌥⇧→ (Alt+Shift+→ on Windows and Linux), to jump back to the newest bar. The zoom and the price range stay as they are. It follows the same **Navigation** setting as the buttons above, and it moves away from a Pine table sitting in that corner.

## Older history

Scroll back toward the oldest bar and DegenView loads 1,000 more candles at a time, up to 100,000. Binance, Coinbase, OKX, Bybit, Bitget, KuCoin, Gate.io, MEXC, Bitvavo, Bitstamp (newer builds), Hyperliquid, Alpaca, the Moscow Exchange, Oanda and Tiingo do this. Tiingo reaches back to January 2020. Gate.io reaches back about 8,900 candles, Hyperliquid about 5,000, and Kraken has only its newest 720. DEXScreener does it on 1H only, and CoinGecko, prediction markets and CoinMarketCap do not.

New live bars move the view only if the newest bar is on screen. If you are looking at older bars, they stay put.

## Extended and overnight hours

An intraday chart of a US stock can show trading outside the regular session.

1. Click **RTH** in the bottom right corner of the chart, where the price axis meets the time axis. You can also right-click the chart or the time axis and open **Trading session**.
2. Pick the hours:

![The session menu of a Yahoo chart, with Extended selected](/images/charts/session-menu.png)

| Session | New York time | Data from |
| --- | --- | --- |
| **Regular** | 09:30 to 16:00 | any stock source |
| **Extended** | 04:00 to 20:00 | Alpaca, Yahoo |
| **24 hours** | 20:00 to 20:00 | Alpaca |
| **23 hours** | 21:00 to 20:00 | Alpaca |

On a Yahoo chart, **24 hours** and **23 hours** are marked **Alpaca**: picking one switches the chart to Alpaca, or opens the Alpaca settings if you have not added a key. Drawings belong to the data source, so those made on the Yahoo chart stay with it; Undo takes you back.

The button then reads **ETH**, **24h** or **23h**, and the bars outside the regular session get a tinted background: orange before the open, blue after the close, purple at night.

![A stock chart showing extended hours, tinted before the open and after the close](/images/charts/extended-hours.png)

- Each chart keeps its own choice.
- Daily and longer timeframes always show the regular session, and have no button.
- Point at a session in the menu to see its hours.
- Yahoo reports no volume outside regular hours, and has no night.
- A compared market follows the chart's hours. One with no night, such as a Yahoo stock on a **24 hours** chart, shows its pre-market and after-hours.
- On Alpaca's free plan, bars outside regular hours are 15 minutes late.
- The night of **24 hours** comes from Blue Ocean, one overnight venue; the night of **23 hours** is the exchanges' own trading. Prices and volume at night differ between the two.
- A [Pine script](/pine/using-scripts) on such a chart sees the same bars. `syminfo.session` reads `extended`, `24h` or `23h`, and daily and longer requests are the regular session's.
- A [script alert](/alerts/script-alerts) keeps its own session. To monitor different trading hours, edit the alert in the Alerts window.
- A day starts with the session: with **24 hours** at 20:00 the evening before. Event markers for dividends, splits and earnings sit on the bar they belong to, before the open or after the close included.
- Session statistics count 09:30 to 16:00 only. On bars longer than 30 minutes they ask for the regular session.

## Crosshair

The pointer draws a crosshair. In a tab with several charts the others show its vertical line too, as [Linked charts](./linked-charts.md#the-shared-crosshair) describes. Right-click the plot and choose **Lock vertical cursor line by time** to pin a line at that time while you move the pointer elsewhere. The lock is not saved with your layout.

The vertical line jumps from candle to candle and stands in the middle of each, in the empty space past the newest candle too. The horizontal line follows the pointer freely.

Hovering an indicator pane shows the vertical line and its time across the chart.

**Zoom in tool.** Click the magnifier on the left tool strip, under the ruler, then drag a rectangle on the chart to zoom to it on both axes. A drag under 8 points tall zooms time only, and Esc cancels. While the chart has a zoom to go back from, a **Zoom out** tile appears under it and steps back up to 8 zooms. Both are undo steps (⌘Z, or Ctrl+Z on Windows and Linux).

![Zoom rectangle dragged over example candles](/images/charts/zoom-in.png)

The candles shown are made-up examples.
