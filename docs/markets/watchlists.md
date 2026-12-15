# Watchlists

A watchlist is a list of markets you follow, with live prices beside each one. The watchlist sidebar sits at the right of a chart tab, and one click on a row opens that market.

## Show the sidebar and pick a list

Click the sidebar button in the toolbar (**Show Watchlists** or **Hide Watchlists**). Whether it is open is remembered per tab. The title at the top of the sidebar is a dropdown of your lists. Its menu has **Create New Watchlist…**, **Rename Watchlist…**, **Make a Copy…** and **Delete Watchlist…**.

**Favorites** is built in. You can rename it, but not delete it. You can have up to 200 lists with up to 5,000 rows each.

![Watchlist sidebar beside four charts](/images/markets/watchlist.png)

## Add markets

1. Click **+** (**Add Symbol**) in the sidebar header. The sheet is titled **Add to** and the list name.
2. Search, select a result and click **Add**. See [Adding charts](/markets/adding-charts).

Other ways: click the star in a chart header to add it to **Favorites**, or right-click the star to tick any list under **Add to Watchlist**.

## Work with rows

Click a row to open it. Drag rows to reorder them. Delete or Backspace removes the selected row. Right-click a row, or click its **…** button, for:

- **Open in Focused Chart**, **Add as New Chart**, **Open in New Tab**
- **Move to Section**, **Set Flag** and **Clear Flag**
- **Create Price Alert…** (not offered for prediction markets or CoinMarketCap)
- **Copy Symbol**, **Copy Qualified Symbol**, **Remove from Watchlist**

Flags (red, orange, yellow, green, blue, purple) belong to the market, not the list, so a flag shows in every list that holds it.

## List options

The **…** button in the header opens **Watchlist options**.

![Watchlist options menu](/images/markets/watchlist-menu.png)

| Item | What it does |
| --- | --- |
| **Add Section…** | Groups rows under a heading you can collapse. |
| **Sort By** | Manual, Symbol, Last, Change, Change %, Volume, Extended hours, and Descending. Column headings sort too. |
| **Columns** | Last, Change, Change percent, Volume, [Extended hours](#pre-market-and-post-market-prices), Exchange, Market status. |
| **Symbol Display** | *(Newer builds)* Choose **Company Name** (default) or **Ticker Symbol** to show only tickers on rows instead of company names. Saved per list. |
| **Filter by Flag** | Shows only one flag colour. **Show All** clears it. |
| **Show Details** | A panel under the list with price, volume, status, last update and the lists that hold the selected row. |
| **Import Symbols…**, **Export to File…**, **Copy as Text** | Move a list in or out. |

The magnifier button filters the list by name (**Filter symbols**).

The details panel shows the market's logo and the day's volume against its 30-day average. For a US stock it also shows [company figures](/markets/us-stocks#in-the-watchlist).

## Pre-market and post-market prices

While the US stock market's regular session is shut, a stock has two prices:

- **Last** and the change on the row are the regular session's close and its move that day. A dot beside the name says a newer price exists: orange before the open, blue after the close.
- A line under **Last** gives that price, after a sun before the open or a moon after the close (point at it to read which session it is), and its change since the close sits under the **Chg%** column. With **Show Symbol Subtitle** off, rows have no room for it and show the dot alone.
- The details panel adds that price under the close, with its change since the close, **Pre-market** or **Post-market**, and when it traded.
- To line those changes up and sort by them, tick **Columns ▸ Extended hours**. The **Ext** column shows each stock's change since the close, and the percentage then shows there instead of under **Chg%**. A market with no extended price has an empty cell and sorts last.

![Watchlist rows with pre-market prices and changes under the day's figures](/images/markets/watchlist-ext-column.png)

Its chart shows the same price as a second tag on the price axis, marked **Pre** or **Post**, and the badge beside the name. The candles cover the regular session unless the chart shows [extended or overnight hours](/charts/charts#extended-and-overnight-hours), where the candles carry the price themselves and there is no second tag.

US exchanges also trade at night, from Sunday evening to Friday evening New York time. A price traded between 20:00 and 04:00 New York has a purple moon and a purple dot, is marked **Overnight** on the price axis, and its change is counted from the last regular close.

The extended price comes from the consolidated US feed and is 15 minutes late. It works with a free Alpaca account. Price alerts and paper trading do not use it.

## Daily change since the previous close

A crypto or forex row's change is, by default, the source's own: the move over the last 24 hours. In newer builds, **Settings ▸ Appearance ▸ Watchlist ▸ Daily change** can switch it to **Since the previous close**, as TradingView measures it, so the percentages match its watchlist:

| Market | The day it follows |
| --- | --- |
| Binance, Coinbase, OKX, Kraken, Bybit, Bitget, KuCoin, Gate.io, MEXC, Bitvavo, Bitstamp, Hyperliquid and the [crypto market caps](/markets/symbol-search#crypto-market-caps) | The UTC day: the move since 00:00 UTC. |
| Oanda and Tiingo forex | The forex trading day: the move since 17:00 New York. On Monday and over the weekend it is measured from Friday's close. |

Stocks already change from the previous close, so they do not change. CoinGecko, DEX and prediction-market rows keep their own measure. The choice shows everywhere the same change does: tab titles, the details panel and the [MCP server](/mcp/setup), and hovering a change names the measure in use. Just after a day turns, a row shows the source's figure until the new day's reference arrives. The choice stays on this computer.

## Import format

Use one market per line as `SOURCE:SYMBOL`, for example `BINANCE:BTCUSDT` or `COINBASE:ETH-USD`. A perpetual is written `BINANCE:BTCUSDT.P` or `BYBIT:BTCUSDT.P`. Bitget is written `BITGET:BTCUSDT` or `BITGET:BTCUSDT.P`. A KuCoin market is written `KUCOIN:BTC-USDT`, and a Moscow Exchange share `MOEX:SBER`. A Bitvavo market is written `BITVAVO:BTC-EUR`, and in newer builds a Bitstamp market `BITSTAMP:BTCUSD`. [Hyperliquid](/markets/data-sources#hyperliquid) is written `HYPERLIQUID:BTC`, `HYPERLIQUID:xyz:SP500` or `HYPERLIQUID:PURR/USDC`, with its capitals and small letters kept. Forex is written `OANDA:EUR_USD`, `TIINGO:EURUSD` or, in newer builds, `BIQUOTE:EURUSD`. The [crypto market caps](/markets/symbol-search#crypto-market-caps) are written `CRYPTOCAP:TOTAL`, `CRYPTOCAP:TOTAL2`, `CRYPTOCAP:TOTAL3`, `CRYPTOCAP:BTC.D`, `CRYPTOCAP:ETH.D` and `CRYPTOCAP:USDT.D`. A line starting with `###` becomes a section. Sources are BINANCE, COINBASE, OKX, KRAKEN, BYBIT, BITGET, KUCOIN, GATEIO, MEXC, BITVAVO, BITSTAMP (newer builds), HYPERLIQUID, COINGECKO, DEXSCREENER, CRYPTOCAP, ALPACA, YAHOO, MOEX, OANDA, TIINGO, BIQUOTE (newer builds), POLYMARKET, KALSHI and CMC. A comma-separated TradingView-style line also works. Unsupported markets are skipped and reported.

## Prices

Prices load only for rows you can see, so a closed sidebar or hidden tab does no work. A row that cannot refresh is marked stale instead of showing zero. Stock quotes come from Yahoo Finance, or from Alpaca with your keys, and forex quotes need your Tiingo token or Oanda account. CoinMarketCap rows have no quotes.

A Tiingo row shows its change over 24 hours. For when it reads **Stale** or **Market closed**, see [Forex](/markets/forex#stale-and-market-closed).

::: info Windows
**Open File…** in the import sheet and **Export to File…** need a file dialog, which Windows builds do not have yet. You can still paste symbols into the import box, and **Copy as Text** works. See [Platforms](/reference/platforms).
:::
