# US stock events & financials

For US stocks and ETFs charted through Alpaca, DegenView can mark company events on the chart and show a company's financial statements.

## What you need

- [Alpaca keys](/markets/data-sources#set-up-alpaca-for-stocks), for dividends, splits and prices.
- Your email address under **Settings ▸ SEC EDGAR**, for earnings, statements and filings. The SEC asks automated requests to say who to write to. DegenView sends the address to sec.gov with each request and nowhere else, and keeps it on this computer. No account or key is needed. Until it is saved, nothing is asked of the SEC.

## Events on the chart

| Marker | What it marks |
| --- | --- |
| **D** | A dividend |
| **S** | The day the shares first traded split |
| **E** | The day a company's results became public |

![AAPL chart with earnings and dividend markers and an open earnings popover](/images/markets/stock-events.png)

Point at a marker for a short preview. Click it to keep it open; buttons there lead into the Financials window. Press Esc or click elsewhere to close it.

Each chart can switch markers off in **Chart settings ▸ Events**. During [replay](/trading/replay), nothing later than the newest bar shown is marked.

There are no upcoming earnings dates and no analyst estimates, so an **E** does not show whether results beat expectations.

## Financials window

Open it with **Financials…** in the chart's right-click menu, from a marker, or from the watchlist panel. It has these pages: **Overview**, **Statements** (income statement, balance sheet and cash flow), **Statistics** (ratios), **Earnings**, **Dividends** and **Filings**.

![The Statements page of the Financials window for AAPL](/images/markets/financials.png)

A figure that was not reported shows as a dash, never as zero. The SEC's figures can trail a company's filings by weeks or longer; the window then says how far they reach.

An AI assistant connected through [MCP](/mcp/setup#company-data-for-us-stocks) can read the same figures.

## In the watchlist

With a US stock selected, the panel under the [watchlist](/markets/watchlists) shows key figures, quarterly earnings per share, dividends and statement charts. Drag the panel taller or scroll it to see the rest.

![Watchlist sidebar with AAPL key figures and quarterly earnings per share](/images/markets/stock-watchlist.png)

## Stock candles

- Candles are adjusted for splits only, not for dividends.
- On Yahoo Finance, 1h, 2h and 4h charts of a stock reach back about two years, from 09:30 New York as on TradingView. Charts that show pre and post market, and Toronto and European listings, build their hours from 30 minutes and reach back about 59 days. Volume of an hour older than 59 days can be short for a thinly traded stock.
- On US half days, nothing after the 1 p.m. close is drawn or counted.
- Before the market opens, the day change is measured from the last close.
- Times before the first or after the last candle skip nights and weekends.
