# dxFeed candles

Chart candles from dxFeed, a market data provider, in DegenView: US stocks and ETFs from its free public demo, or anything your own dxFeed account includes. Each symbol becomes a series such as `CUSTOM:DX_SPY` that you can put on a chart, in a [watchlist](/markets/watchlists), in a [Pine](/pine/overview) script, in an [alert](/alerts/price-alerts) or in [replay](/trading/replay).

DegenView never trades on these symbols.

## Add it

Open **Settings ▸ Data Sources ▸ Add a source ▸ Add dxFeed…**.

![The Add dxFeed sheet](/images/markets/dxfeed-sheet.png)

1. Choose **Public demo**, or **My account** and type the **WebSocket address** and **Token** from your dxFeed welcome letter. The token is kept in the system's password storage.
2. Type the **Symbols**, separated by commas or spaces, as dxFeed writes them: `SPY, AAPL`, or `/ES:XCME` for a future. A symbol dxFeed does not know shows nothing.
3. Pick the **Candle length**: 1m, 5m, 15m, 1h or 1D.
4. Pick the **Hours of the market**, which says where a day starts and ends on the chart.
5. Leave **Days of history** empty for the usual for that length, or type how far back to start.
6. Press **Add**.

The public demo has US stocks and ETFs, about 15 minutes late, and needs no account.

## What you get

Each symbol is a series named `DX_` and the symbol, with anything but letters and digits turned into `_`: `BRK.B` is `CUSTOM:DX_BRK_B`. History arrives first, then live candles as they form. A source holds one candle length, and a symbol can be in only one source.

DegenView must be open to receive candles. After a lost connection it connects again and asks for the history once more, so nothing is stored twice.

The source is an ordinary [stream](/markets/your-own-data), so it appears in **Settings ▸ Data Sources**, where you can look at it, change it, turn it off or remove it.
