# Your own data

Bring your own numbers into DegenView and chart them like any market: a spreadsheet export, a web API, a live feed, a database or values your own program sends. Each series becomes a symbol such as `CUSTOM:MY_FUND`. Search for it, put it in a watchlist, [compare](/charts/compare) it with Bitcoin, read it from [Pine](#in-pine-scripts) or set an [alert](#alerts) on it.

Everything is set up under **Settings ▸ Data Sources**. With no sources yet the page shows one card for each kind of source; once there is one, **Add a source** offers the same kinds. Your data stays on this computer: it is not uploaded and not synced with iCloud. A custom symbol can never be traded.

![The Data Sources page with three file sources](/images/markets/own-data-sources.png)

## Chart a file

CSV, JSON, JSON Lines and Parquet.

1. **Add a source ▸ Add a file…**, then **Choose file…**.
2. **Columns:** check what DegenView read from the file: what the data is, which column holds the time and how it is written, and the time zone for times that name none. The preview shows the first rows as they will be stored. Where a JSON file holds several lists, **Rows are in** picks the one to read.
3. **Symbols:** choose the symbol and a name, then **Add**. The symbol cannot be changed later; the name can.

Turn on **Follow changes to the file** and rows added to it appear on the chart a few seconds later. The file is only read, never changed.

![Choosing what the columns mean](/images/markets/own-data-columns.png)

The data can be:

| The data is | Needs | Chart opens as |
| --- | --- | --- |
| **Candles** | open, high, low, close, volume if you have it | candles of that length or longer; shorter ones are never made up |
| **Trades** | price, size | a line |
| **Prices** | one price | a line |
| **Bid and ask** | bid, ask | a line of the middle; add `.BID`, `.ASK` or `.SPREAD` to the symbol for another |
| **Other numbers** | any columns | a line of the first column; add `.NAME` for another |

Trades and prices also make candles of any length: change the chart type. Values can be negative. Where there is no data there is no candle: nothing is filled in.

A symbol trades around the clock unless you choose other **Trading hours**, such as **US stock sessions**. Intraday charts then leave out what arrives while that market is closed.

### Figures published late

An inflation figure describes January but is published in February. Under **Advanced options**, choose the **Publication time column** or **Published days after the date**. Charts, scripts, alerts and replay then show each value only from the day it was known, so a backtest cannot use a figure before it existed. A later revision shows from the day of the revision.

## Chart a web API

1. **Add a source ▸ Add a web API…** and paste the address. It may answer with JSON, JSON Lines or CSV.
2. Choose the **Sign-in** if the API needs one. Keys are kept in your system's password storage and sent only to that server.
3. **Test request**, then map the columns and symbols as for a file. If the answer holds several lists, such as prices beside volumes, choose one under **Rows are in**; add the address again for another.

`{since}` in the address is replaced with the time of the newest value you already have, so only new data is asked for. **Advanced options** has pages, headers, a request body and how often to check.

If a long history comes in pages and the oldest rows come first, turn on **Oldest rows come first**: a read that is interrupted then goes on where it stopped. Leave it off for an API that gives the newest first.

![A web API request with a key in a header](/images/markets/own-data-web-api.png)

DegenView does not see a correction the server makes to older rows: use **More ▸ Clear data…** to read everything again.

## Chart a live stream

**Add a source ▸ Add a stream…** connects to a WebSocket that sends JSON messages. Give it the address, the sign-in, and any message to send once connected, then **Test stream**.

If the stream has a web address for past data, enter it as the **History address**: DegenView asks it when it connects and after each interruption. Without one, whatever was sent while there was no connection is missing, and **Details** counts the interruptions.

Some servers close a connection when the client says nothing for a while (dxFeed's does after a minute). Under **Advanced options**, type the message that keeps it open, such as `{"type":"KEEPALIVE"}`, as **Message to send now and then**, and how many seconds apart to send it (30 unless you change it). Leave it empty for servers that do not need one.

## Chart a database

**Add a source ▸ Add a database…** reads a SQLite file or a PostgreSQL server with one query of your own:

```sql
SELECT time, price FROM trades WHERE time >= {since} ORDER BY time
```

DegenView only ever reads. Even so, give it a database user that may only read. Outside your own computer the connection is encrypted unless you allow otherwise.

## Send data from your own programs

A script or bot can send values to DegenView while the app is open. See [Send data from your programs](/markets/push-data).

## Look after a source

Each source shows its state, symbols, how much it holds and any rows it could not read.

- **Details** lists coverage, gaps, revised values, the latest observations and why rows were refused.
- **Enabled** stops and starts it.
- **More** has **Edit…**, **Duplicate…**, **Export setup…**, **Clear data…** and **Remove…**.

**Export setup…** saves the columns and symbols without your file's path or any key, to use on another file or computer with **Use a saved setup…**.

**New data expected every** (under **Advanced options**) marks a chart **Stale** when updates stop. **Keep data for (days)** removes older data.

## In a formula

Your symbols work in [formula charts](formulas.md#your-own-data-in-a-formula), such as `CUSTOM:GOLD/BINANCE:BTCUSDT`.

## In Pine scripts

A script on a custom chart works as on any chart, and any script can read your data:

```pine
//@version=6
indicator("Price against my sentiment")
sentiment = request.security("CUSTOM:BTC_SENTIMENT", timeframe.period, close)
plot(sentiment)
```

To try or backtest a script on your data in Pine Studio, open the market button above the chart and choose **Your data**.

Strategies run on price series, not on other numbers. For late-published figures `barmerge.lookahead_on` is ignored.

## Alerts

Price alerts work on your symbols, including levels at zero or below. Only current values count: importing history or correcting an old value fires nothing.

While DegenView is closed, the [background agent](/alerts/delivery) still reads the files, web APIs, streams and databases that feed your active alerts. Data your programs send needs the app open.

## Limits

- A custom symbol is local to this computer. A synced layout opened on another Mac says no series of that name is set up there.
- Parquet: files only, with flat columns.
- Streams: text JSON messages only.
- PostgreSQL: no client certificates or Unix sockets.
