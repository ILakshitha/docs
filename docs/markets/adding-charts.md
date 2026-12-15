# Adding charts

A chart follows one market: a crypto pair, a US stock, a forex pair, a prediction market or a market-wide index. You add charts from the **Add Chart** sheet, which searches several data providers at once.

## How to add a chart

1. Click **Add Chart** at the top right of a tab. On an empty tab (**Start a new chart**) you can also click the big search box.
2. Pick a section: **Crypto**, **Stocks**, **Indices**, **Forex**, **Predictions**, **CoinMarketCap** or **Portfolio**.
3. Type in the search box, or click one of the suggestions shown while it is empty.
4. Select a result, then click **Add**. Return selects the first result, and Return again adds it. Double-clicking a result adds it straight away.

![Add Chart sheet before typing, showing crypto suggestions](/images/markets/add-chart-start.png)

Crypto search asks Binance, Coinbase, OKX, Kraken, Bybit, Bitget, KuCoin, Gate.io, MEXC, Bitvavo, Bitstamp (newer builds), Hyperliquid, DEXScreener and CoinGecko together and groups the results by provider. The same symbol from two providers stays two separate charts, so you can keep a Binance chart and a Kraken chart of the same coin side by side.

![Add Chart sheet with search results grouped by provider](/images/markets/add-chart.png)

Markets you picked before show up under **Recent**. Use **Clear**, or right-click a row and choose **Remove from Recent**.

## What each section does

| Section | Notes |
| --- | --- |
| **Crypto** | Pairs and on-chain tokens. No key needed. |
| **Stocks** | US stocks and ETFs from Yahoo Finance, or from Alpaca with free keys, and [Canadian listings](/markets/symbol-search#canadian-stocks-and-etfs) from Yahoo Finance, and [Russian shares and ETFs](/markets/symbol-search#russian-shares-and-etfs) from the Moscow Exchange, 15 minutes late: see [Data sources](/markets/data-sources). |
| **Indices** | [US indices](/markets/symbol-search#indices) from Yahoo Finance, and index CFDs from Tiingo or Oanda. |
| **Forex** | Currency pairs, metals and index CFDs from Tiingo or Oanda. Needs a token or account: see [Forex](/markets/forex). Newer builds also list [biquote](/markets/data-sources#biquote), with no key. |
| **Predictions** | Polymarket and Kalshi. Use the provider dropdown to switch. |
| **CoinMarketCap** | Four market-wide charts: Altcoin Season and Fear & Greed, each as a history chart or a current gauge. |
| **Portfolio** | Adds a portfolio card instead of a market chart. See [Overview & holdings](/portfolio/overview). |

### Several outcomes on one chart

Prediction results are grouped by event. Tick several choices of one event, or tick the box on the event heading to select them all, to get one chart with a coloured line per choice. You can only combine choices from the same event. Such a chart is saved with your layout, but it cannot be stored in a watchlist.

## Changing a chart instead

To point an existing chart at another market, use the symbol button at the left of the toolbar (or ⌘K) rather than adding a second chart. See [Changing a chart's symbol](/markets/symbol-search).

## Timeframe

The timeframe button in the toolbar applies to every chart in that tab. Click it to open the picker:

- Choose a length under **Seconds**, **Minutes**, **Hours** or **Days and up**.
- Or type any other, such as `22m`, `3h` or `2D`, and press Return. Shift+Return also adds it to the picker.

Not every data source can draw every length. The picker warns when the charts on the tab cannot.

![The timeframe picker with 15m, 1h and 1D starred and shown in the toolbar](/images/markets/timeframe-picker.png)

### Favorite timeframes

Click the star on a timeframe to get a button for it in the toolbar. Once you have favorites, the toolbar shows only them, with the current timeframe highlighted, followed by an arrow that opens the picker. Click the star again to remove it. The star appears when you point at a timeframe. A timeframe you typed gets its star in the **Chart 22m** row, which adds it to the picker and to the toolbar in one click. In a narrow window, favorite buttons are the first to be left out.

### Customize the list

Click **Customize** at the top right of the picker to open the sidebar, and **Done** to close it.

- Every timeframe, the built-in ones too, gets a cross. Click it to take the timeframe out of the picker (and off the toolbar). A removed timeframe stays in the grid, dimmed, with a plus to bring it back. **Restore removed defaults** brings them all back.
- Under **New timeframe**, enter a number, choose a unit (seconds, minutes, hours, days, weeks or months) and click **Add timeframe**. **Add to favorites** also puts it in the toolbar. You can also type the unit in the number field, such as `22m`, and press Return to add it.
- **Custom timeframes** lists the ones you added, each with a star and a bin.

You can also right-click a timeframe for **Add to favorites** and **Remove**.

![The timeframe picker with the Customize sidebar open](/images/markets/timeframe-customize.png)

## Next steps

- [Watchlists](/markets/watchlists) keep the markets you follow, and can add charts too.
- [Charts & navigation](/charts/charts) explains what is on a chart.
