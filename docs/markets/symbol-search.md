# Changing a chart's symbol

The symbol button at the top left of the toolbar shows the market of the chart you are working on, named the way its exchange names it: `BTCUSDT` on Binance, `BTC-USD` on Coinbase, `AAPL` for a stock. Click it to swap that chart to another market without adding a new one.

![The toolbar with the symbol button at its left end](/images/markets/toolbar-symbol.png)

## Change the symbol

1. Click a chart to focus it, then click the symbol button, or press **⌘K** (Windows and Linux: **Ctrl+K**).
2. The search opens already looking for the market the chart shows, with the text selected. Type to replace it, or pick one of the rows right away.
3. Press **Return** or click a row. The focused chart now shows that market. Its settings, indicators, drawings and place in the tab stay, and the candles reload.

![The symbol picker searching for btc across crypto and stocks](/images/markets/symbol-picker.png)

With no chart on the tab, the same search adds one.

## Finding the right market

Search for an asset ("btc"), a market ("BTCUSD", "btc/usd" and "BTC-USD" all mean the same thing) or a company ("apple"). You can also type a [formula](/markets/formulas) such as `ETHUSDT/BTCUSDT`.

Every dollar market of the asset (USD, USDT, USDC and the other dollar coins) comes first, from every exchange that lists it, so you can pick Binance's `BTCUSDT` or Coinbase's `BTC-USD` at a glance. Markets that merely include the asset in another currency, such as `BTCTRY`, follow below them, and unrelated names come last.

A [perpetual](/markets/data-sources#perpetual-futures), such as `BTCUSDT.P`, is listed right after its spot pair and labelled **Perpetual**.

- **All, Stocks, Crypto, Forex, Watchlists** (and [**ETFs**](#etfs), [**Indices**](#indices), [**Futures**](#futures-and-currency-pairs) and [**Options**](#options)): the tabs narrow the results. **All** searches crypto, stocks and forex together. **Forex** lists [Tiingo and Oanda](/markets/forex) markets, Yahoo Finance's [currency pairs](#futures-and-currency-pairs), and the currencies and metals of [biquote](/markets/data-sources#biquote). **Watchlists** lists the crypto and stock markets of your [watchlists](/markets/watchlists), grouped by list; type to filter them. Press **Tab** to move between the tabs.
- **All venues**: choose one exchange to see only its markets.
- **A check** marks a market that is already on a chart in this tab. A **+** on the highlighted row adds the market as a new chart instead of replacing the current one.
- With nothing typed, the list shows markets you picked recently, or a few popular ones if you have none yet.

![The picker before typing, listing popular markets](/images/markets/symbol-picker-popular.png)

Stocks are searched on Yahoo Finance with no setup, and on Alpaca with your free keys. Until Alpaca's are set, a card at the bottom of the list says **Get deeper stock history with Alpaca** and offers **Open Settings**; Yahoo results work without it. Yahoo lists US stocks and ETFs, [Canadian listings](#canadian-stocks-and-etfs) and [US indices](#indices). The Moscow Exchange lists [Russian shares and ETFs](#russian-shares-and-etfs), also with no setup. See [Data sources](/markets/data-sources).

![The Alpaca card at the bottom of the list](/images/markets/symbol-picker-alpaca.png)

## ETFs

::: info Newer builds
The **ETFs** tab is not in the latest release yet.
:::

The **ETFs** tab lists exchange-traded funds such as `SPY`, `QQQ` and `GLD`; **Stocks** lists company shares only. **All** and [**Options**](#options) show both. With nothing typed, the tab lists the funds you picked recently, or a few well-known ones. Funds come from Yahoo Finance, the [Moscow Exchange](#russian-shares-and-etfs) and, with your keys, from Alpaca, and **All venues** narrows the list to one of them. A fund's row says **ETF** where a stock's says **Stock**.

Yahoo Finance also lists exchange-traded funds on European exchanges, found by their ticker suffix: `.PA` (Paris), `.AS` (Amsterdam), `.BR` (Brussels), `.DE` (Xetra), `.MI` (Milan), `.MC` (Madrid), `.VI` (Vienna) and `.SW` (Zurich), such as `IWDA.AS` or `SXR8.DE`. A fund is listed only when Yahoo prices it in its exchange's currency (euros, or Swiss francs for `.SW`), and its price shows that currency. Shares on those exchanges are not listed, nor are funds in London, and a European fund has no options, company events or financials.

Yahoo Finance says which of its results are funds. Alpaca does not, so DegenView checks Alpaca's results against the Nasdaq Trader symbol lists, which it downloads once a day. If that download fails, Alpaca's funds appear under **Stocks** until it works again. A fund you picked before this tab existed also stays under **Stocks** until you pick it again.

## Canadian stocks and ETFs

Yahoo Finance lists shares and ETFs on the Toronto Stock Exchange (`.TO`) and the TSX Venture Exchange (`.V`), with no key: for example `RY.TO`, `ENB.TO` or `VDY.TO`. Search by company name or ticker, or type `TSX:RY` or `TSXV:` and a ticker as TradingView writes them. A class or unit is written with a hyphen, as in `BBD-B.TO`.

![The symbol picker listing Royal Bank of Canada in Toronto above its US listing](/images/markets/symbol-picker-canada.png)

Prices are in Canadian dollars; US dollar units such as `DLR-U.TO` are in US dollars. Charts follow Toronto's session, 9:30 to 16:00 Eastern, with its own holidays and its early close on 24 December. There is no pre or post market, no options, company events or financials, and Cboe Canada (`.NE`) is not listed.

A [portfolio](/portfolio/overview) holds these listings in Canadian dollars and converts them to the currency it shows, which can be the Canadian dollar.

## Saudi stocks

Yahoo Finance lists shares and funds on the Saudi Exchange (Tadawul) under the suffix `.SR`, with no key: for example `2222.SR` (Saudi Aramco), `1120.SR` (Al Rajhi Bank) or `2010.SR` (SABIC). Search by company name or by the four-digit code, or type `TADAWUL:2222` as TradingView writes it.

- Prices are in Saudi riyals.
- The exchange trades Sunday to Thursday, 10:00 to 15:00 Riyadh time. Charts have no bars on Fridays and Saturdays, weekly candles start on Sunday as on TradingView, and a price reads as live only in those hours. The exchange's holidays are not taken into account.
- Candles come in 1m, 5m, 15m, 30m and 1D; other lengths are built from them. Candles of 2, 3 or 4 hours are cut from midnight in Riyadh, not from the 10:00 open.
- There is no pre or post market, no options, no company events or financials, and a [portfolio](/portfolio/overview) cannot hold them yet, because it cannot convert riyals.

## Russian shares and ETFs

The Moscow Exchange (MOEX) lists the shares, depositary receipts and ETFs of its main board, with no key. They are under **Stocks**, **ETFs** and **All**, grouped as **Moscow Exchange**. Search by ticker or by company name, in Latin or Russian letters: `sber`, `gazprom` or `Сбербанк`. A watchlist imports one as `MOEX:SBER`.

- Prices are in roubles, and 15 minutes late. DegenView [marks them as delayed](#delayed-prices).
- Candles come in 1m, 10m, 1h, 1D, 1W, 1M and 3M; other lengths are built from them. Days, weeks and months are cut on the Moscow clock, and weekends are drawn because the exchange trades on them. Older history loads as you scroll back: daily candles reach 2007, shorter ones late 2011.
- The market reads as open on weekdays from 06:50 to 23:50 and on Saturdays and Sundays from 09:50 to 19:00, Moscow time, with short breaks on weekdays. The exchange's holidays are not taken into account. A chart refreshes about every 20 seconds while it is open; there is no live stream.
- Units of open mutual funds, which the board names by ISIN, are not listed.
- Indices such as IMOEX and RTSI, bonds and futures cannot be charted.
- A share is priced in roubles, so it cannot be added to a [portfolio](/portfolio/transactions). It has no options, company events or financials.

## Indices

The **Indices** tab lists these US indices from Yahoo Finance before you type anything. No key is needed.

| Symbol | Index | Volume |
| --- | --- | --- |
| `^GSPC` | S&P 500 | yes |
| `^NDX` | Nasdaq 100 | below daily only |
| `^IXIC` | Nasdaq Composite | yes |
| `^DJI` | Dow Jones Industrial Average | yes |
| `^RUT` | Russell 2000 | no |
| `^NYA` | NYSE Composite | no |
| `^SOX` | PHLX Semiconductor | no |
| `^OEX` | S&P 100 | no |
| `^MID` | S&P MidCap 400 | no |
| `^SP600` | S&P SmallCap 600 | below daily only |
| `^VIX` | Cboe Volatility Index, [on its own hours](#vix-hours) | no |

![The Indices tab listing US indices, with the S&P 500 previewed](/images/markets/symbol-picker-indices.png)

Search by name or by the usual ticker: `SPX` finds `^GSPC`, `US100` finds `^NDX`. Typing also finds the index CFDs of [Oanda and Tiingo](/markets/forex), if you have them set up. The tab also lists the [crypto market caps](#crypto-market-caps) under a second heading, **Crypto market cap**. Indices also show under **All**. A coin with the same ticker is listed first there, so use the **Indices** tab for `SPX`.

An index is a number, not something you own:

- Its price has no currency sign, and a [price alert](/alerts/price-alerts) on it is set in **Points**.
- It cannot be added to a [portfolio](/portfolio/transactions).
- It has no company events, financials or pre and post market price.
- Where there is no volume, **Volume Bars** and **Volume candles** are unavailable.
- Candles cover 09:30 to 16:00 New York, except for the VIX. Other Cboe indices such as `^VIX9D` and `^VXN`, Treasury yields and indices outside the US cannot be charted.

A watchlist imports one as `YAHOO:^GSPC`.

### VIX hours

The VIX is calculated for longer than stocks trade, so its chart is cut differently:

- Candles run from 03:15 to 16:15 New York, and to 13:15 on a half day.
- Intraday candles are counted from 03:15, and again from 09:30. On a 1-hour chart the 09:15 candle therefore ends at 09:30.
- There are no candles on exchange holidays.
- The watchlist and search show the market as open during those hours.
- **Session statistics** on intraday candles use only those that reach into 09:30 to 16:00.

## Crypto market caps

The crypto market as TradingView counts it under `CRYPTOCAP`: the 125 coins of the greatest market cap, so wrapped, staked and bridged tokens are left out. The figures are made from CoinMarketCap's data, so today's are within about 0.1 % of TradingView's. The **Indices** tab lists them under **Crypto market cap** before you type, and search finds them in **All**, **Crypto** and **Indices**. No key is needed.

| Symbol | What it is | Unit |
| --- | --- | --- |
| `TOTAL` | The market cap of the top 125 coins | US dollars |
| `TOTAL2` | The same without Bitcoin | US dollars |
| `TOTAL3` | The same without Bitcoin and Ether | US dollars |
| `BTC.D` | Bitcoin's share of `TOTAL` | percent |
| `ETH.D` | Ether's share of `TOTAL` | percent |
| `USDT.D` | Tether's share of `TOTAL` | percent |

Type the ticker (`TOTAL`, `BTC.D`) or the start of a word of the name (`dominance`, `tether`); `CRYPTOCAP:TOTAL` works too. They are listed above DEXScreener's tokens and CoinGecko's coins that carry the same name, and a coin such as `btc` still lists its own markets first, then its dominance, then the caps that only name it (`TOTAL2` is "excluding BTC"). A cap is written in thousands, millions, billions or trillions of dollars (`1.729T`), a dominance as a percent with two decimals.

- The data is CoinMarketCap's website data, not an official feed, so it can change or stop without notice. The chart says so under its title.
- The past is CoinMarketCap's whole market, scaled by the share the top 125 coins have of it today. TradingView recalculates its own past when its list of coins changes, so before about 2025 the two can differ by 1 to 3 %.
- Candles come in any length that is a whole number of 5 minutes, from **5m** up. **1m** and seconds are not offered.
- Each candle is built from the finest readings that cover it, never from two kinds: candles of up to about six days (a day, 4 hours) from 5-minute readings for the newest week or two, candles up to about eleven weeks (a week, a month) from hourly readings, and quarters, years and anything older from CoinMarketCap's daily snapshot reading or readings of that UTC day, so an old day's high and low come from few samples. A candle keeps how it was built while it is open, when it closes and after a restart, so its high and low do not change at the close. The first picture of a long chart takes a few seconds, as the site is asked about once a second.
- There is no volume, and the charts refresh slowly: the site is asked about once a second at most.
- They take indicators and [price alerts](/alerts/price-alerts), and can be put in a [watchlist](/markets/watchlists). They cannot be traded on [paper](/trading/paper-trading) or added to a [portfolio](/portfolio/transactions).
- A watchlist imports one as `CRYPTOCAP:TOTAL`, and an import from TradingView offers `CRYPTOCAP:TOTAL`, `TOTAL2`, `TOTAL3`, `BTC.D`, `ETH.D` and `USDT.D` as **Not the same figure**: both count the same 125 coins, but from different data, and DegenView scales the past by today's share, so recent levels agree closely, older ones can differ by a few percent, and a drawing placed on one can land a little off on the other. Its other tickers, such as `USDC.D`, are not matched.
- [Scripts can read them](/pine/language#crypto-market-caps-and-exchange-prefixes) as `CRYPTOCAP:TOTAL` or just `TOTAL`.

## Futures and currency pairs

Yahoo Finance charts these with no key. The **Futures** tab lists the futures, and the currency pairs are under **Forex**.

| Group | Symbols | Trading hours (New York) |
| --- | --- | --- |
| Metals and energy | `GC=F` gold, `SI=F` silver, `HG=F` copper, `PL=F` platinum, `PA=F` palladium, `CL=F` WTI crude, `BZ=F` Brent crude, `NG=F` natural gas | Sunday 18:00 to Friday 17:00, closed 17:00 to 18:00 each day |
| Index futures | `ES=F` S&P 500, `NQ=F` Nasdaq 100, `YM=F` Dow, `RTY=F` Russell 2000 | The same |
| US Treasuries | `ZT=F` 2-year, `ZF=F` 5-year, `ZN=F` 10-year note, `ZB=F` 30-year bond | The same |
| Grains | `ZC=F` corn, `ZW=F` Chicago wheat, `KE=F` KC wheat, `ZS=F` soybeans, `ZM=F` soybean meal, `ZL=F` soybean oil | Sunday to Friday, 20:00 to 08:45 and 09:30 to 14:20 |
| Currency pairs | All 28 pairs of USD, EUR, GBP, JPY, CHF, AUD, NZD and CAD, written the usual way round: `EURUSD=X`, `GBPJPY=X`, `AUDNZD=X` | Sunday 17:00 to Friday 17:00 |

Type the symbol, the name or the usual ticker: `gold`, `ES`, `corn`, `EURUSD`. Other futures, pairs and single contract months are not listed.

- A future is the front month, which Yahoo rolls to the next contract by itself.
- **Futures prices arrive about 10 minutes late**, and are [marked](#delayed-prices) as such. A future also reads as open, and its bar countdown runs, for 10 minutes after the market shuts.
- Grains are priced in US cents, except soybean meal, which is in dollars.
- Treasury prices are written as decimals to five places, not in thirty-seconds: `105.84375` is 105 and 27/32.
- Around the time Yahoo moves a future to its next contract month, its daily candles can stay on the old month for a few weeks while the intraday candles and the price are already on the new one. The two then differ.
- Intraday candles are counted from the time the session opens. Exchange holidays are not taken into account.
- Index, metal, energy and Treasury futures and currency pairs have Yahoo's own 1h candles, so their 1h, 2h and 4h charts reach back about two years. Shorter ones reach back about 59 days. Grains build their hours from 30 minutes, so those reach back about 59 days too. On a future, the volume of the hour after the daily break (18:00 New York) is only known for the last 59 days, so older 2h and 4h candles that open then show less volume.
- Currency pairs have no volume. Grains have it on intraday candles only.
- A currency pair's daily candle is Yahoo's own, which starts at midnight UTC in winter, not at 17:00 New York.
- They have no company events or pre and post market price, and cannot be added to a [portfolio](/portfolio/transactions).

A watchlist imports one as `YAHOO:GC=F`.

## Options

Yahoo Finance and Alpaca list options on US stocks and ETFs. Yahoo Finance needs no key; Alpaca needs [your keys](/markets/data-sources#set-up-alpaca-for-stocks-optional). Open the search and choose the **Options** tab.

1. Pick a stock or ETF: one of the popular rows, or type a ticker or company name. **Return** shows its options. The row you pick says which source the options come from: the popular rows are Yahoo Finance's unless you choose Alpaca in the pull-down at the right of the tabs.
2. The pull-down at the right of the tabs sets the **expiry date**; each date says how long is left, and the bar above the table says it for the date on screen ("Expires in 5 days"). The table lists one row per strike, the **Calls** at the left of the strike and the **Puts** at the right. Type a number to filter the strikes. The shaded halves are in the money, and a line across the table marks the stock's price.
3. Move over a call or a put to choose it: its figures appear in the panel at the right. Press **Return** to put it on the chart, or **+** to add it as a new one. **←** and **→** switch between the call and the put of a strike. **Esc** goes back to the stock.

![The Options tab showing the chain of a stock, with calls and puts either side of the strikes](/images/markets/symbol-picker-options.png)

The sheet grows wider while a chain is open. Each side shows, from the outside in, **Delta**, **Breakeven**, **IV** (implied volatility), **Last**, **Bid**, **Ask**, **Distance** (how far the strike is from the stock's price), **Volume** and **Open int.** A narrow window leaves some columns out, the less useful first; the panel at the right lists the chosen contract's figures whatever the width. Under the volume is the volume divided by the open interest, and a bar under the open interest shows its share of the largest on that date.

**Delta**, **Breakeven** and the panel's **Theo price** are worked out by DegenView, since neither source sends them. It uses the Black–Scholes model with the contract's **IV**, the stock's price and the time left until the market closes on the expiry date (counted from the last close while the market is shut), assuming a 4% interest rate and no dividends. The **Theo price** is the model's price for the contract, **Breakeven** is the strike plus it for a call and minus it for a put, and they are empty for a contract with no **IV**. Other platforms assume other rates and work out their volatility their own way, so their figures differ a little.

The **IV** shown is the one the middle of the bid and ask implies, the same model and time as the figures above, so it follows the prices in the row. A contract with no usable bid and ask (none, or a crossed pair) shows its source's own **IV** when it sends one. Before the market opens Yahoo has no bid or ask, so those are empty, many rows have no **IV**, and open interest may read 0. Alpaca's figures come from its free indicative feed: its bid and ask are estimates, not the exchanges' own quotes.

A contract is a market like any other: it can go on a chart, a [watchlist](/markets/watchlists) or a [price alert](/alerts/price-alerts). It is named by its option symbol, `AAPL261218C00200000` for the Apple call with a 200 strike that expires on December 18, 2026. Opening the search on its chart shows its chain again.

- **Prices are delayed** and [marked](#delayed-prices) as 15 minutes late.
- From Yahoo Finance, intraday candles reach back about 30 days and daily candles to the contract's first trade. Alpaca's option history starts in February 2024. A contract that rarely trades has gaps, and may have no intraday candles at all.
- A [paper account](/trading/paper-trading) trades whole contracts of 100 shares. It does not settle a position when the contract expires, so close it yourself.
- A contract cannot be added to a [portfolio](/portfolio/transactions), and has no company events or pre and post market price.
- **Delta** is the only greek shown, and options on indices and on markets outside the US are not listed.

## Delayed prices

Yahoo Finance publishes some markets late: the indices `^RUT`, `^NYA`, `^OEX`, `^MID` and `^VIX` by about 15 minutes, and its [futures](#futures-and-currency-pairs) by about 10. [Options](#options) and [Russian shares and ETFs](#russian-shares-and-etfs) are marked as 15 minutes late too. DegenView marks them, here with the 15 minutes of an index:

- the chart title says **15 min delayed**, or shows **D** where there is no room, and **D** stands beside the last price;
- [watchlists](/markets/watchlists) show **D** beside the name, **Delayed** in the **Status** column, and the delay in the details card;
- the search preview shows **D** beside the price;
- the price alert sheet says **15 min delayed** where it says **Live** for other markets, and the alerts list shows **D**.

![The Russell 2000 on a chart and in the watchlist, marked as 15 minutes delayed](/images/markets/delayed-index.png)

A chart hides its marks during [replay](/trading/replay). [Price alerts](/alerts/price-alerts) and [script alerts](/alerts/script-alerts) on these markets fire when the late price arrives, so 10 or 15 minutes after the market traded it. A [paper account](/trading/paper-trading) fills an order at the late price. Other markets carry no mark. That includes [Alpaca](/markets/us-stocks), whose label already names its feed.

## The detail panel

The panel on the right (it hides in a narrow window) shows the highlighted market's last price and change, whether it is trading, and where it is listed. **Also trades as** lists the same asset's dollar markets on other exchanges. Click one to switch the chart straight to it. Hyperliquid spot pairs and the markets other teams list there show no such list and appear in none, because anyone can list them under any name.

![Stock results with the market state and price on the right](/images/markets/symbol-picker-stocks.png)

The **Watchlists** tab shows your own lists:

![The Watchlists tab with two lists](/images/markets/symbol-picker-watchlists.png)

## Keys

| Key | Does |
| --- | --- |
| ↑ ↓ | Move through the results |
| Return | Replace the chart's market with the highlighted one |
| ⇧Return | Add the highlighted market as a new chart |
| ⌥Return (Alt+Enter) | Draw the highlighted market over the chart as a [comparison](/charts/compare) and close |
| Tab | Switch between the tabs |
| Esc, or a click outside the sheet | Close. In an [option chain](#options), Esc first goes back to the stock |

To add prediction markets, CoinMarketCap charts or portfolio cards, use [Add Chart](/markets/adding-charts).
