# MetaTrader 5 prices

Chart the prices of your MetaTrader 5 terminal in DegenView: the forex pairs, metals, indices and stocks your broker offers, including the ones no other source has. Each one becomes a symbol such as `CUSTOM:EURUSD` that you can put on a chart, in a [watchlist](/markets/watchlists), in a [Pine](/pine/overview) script, in an [alert](/alerts/price-alerts) or in [replay](/trading/replay).

MetaTrader has no public data service, so the **DegenView MT5 Bridge**, a small program, takes the candles out of the terminal and sends them to DegenView's [push API](/markets/push-data). It works on Windows, on the same computer as both programs.

DegenView never trades on these symbols, and the bridge never places an order.

## Set it up

1. In DegenView, open **Settings ▸ Data Sources ▸ Add a source ▸ Add a push source…**, name it, keep **adding symbols** on and copy the token.
2. Start MetaTrader 5 and log in to your account. A demo account works.
3. Download `DegenViewMT5Bridge.exe` from the [MT5 Bridge releases](https://github.com/degenview/mt5-bridge/releases/latest) and run it. It is one file with nothing to install.
4. Paste the token into **Push token** and press **Start**.

DegenView must be open for the whole time: it listens only on this computer, and only while it runs. If it is closed, the bridge keeps trying and sends what it missed when DegenView opens again.

Windows may say the app comes from an unknown publisher, because the file is not signed. Compare its SHA-256 with the `.sha256` file next to it in the release if you want to be sure.

Your settings and a log (`bridge.log`) are kept in `%APPDATA%\DegenViewMT5Bridge`. With a token saved, the window starts sending as soon as you open it.

## Tell it your broker's clock

MetaTrader stamps every candle with the **broker's clock**, not UTC, and the terminal does not say which clock that is. A wrong answer moves every candle by hours, so the window asks under **Broker clock**:

| Choice | Meaning |
| --- | --- |
| **Detect automatically** | Reads the clock from a live price. The market must be open. |
| **New York based** | GMT+2 in winter, GMT+3 in summer, switching on the US dates. Most forex brokers. |
| **Europe based** | GMT+2 in winter, GMT+3 in summer, switching on the European dates. |
| **UTC** | The broker uses UTC. |

If your broker keeps another clock, ask it, or compare a chart's newest candle with a clock set to UTC while the market is open. The window warns when a live price and your computer's clock disagree.

## What you get

- **Symbols.** Every symbol in the terminal's **Market Watch**, or only the ones you type in **Symbols**. A broker name becomes a code of letters, digits and `_` in capitals: `EURUSD.r` is `CUSTOM:EURUSD_R`, `#AAPL` is `CUSTOM:AAPL`. The code is the symbol's identity, so saved charts and alerts keep it.
- **Timeframes.** The bridge sends one-minute candles, and DegenView builds every longer timeframe from them.
- **History.** The first time, the newest 50,000 one-minute candles the terminal holds, about 70 days of forex. The terminal's own limit is **Tools ▸ Options ▸ Charts ▸ Max bars in chart**. Afterwards only what is missing is sent.
- **Volume.** The number of price changes (tick volume), which is all that forex has.
- **Prices are your broker's.** They are CFD prices with your broker's spread, not an exchange's, and they differ from other sources of the same pair.

Under **Advanced** you can change the **DegenView address**, the **Name prefix** (`MT5_` keeps these symbols apart from your other `CUSTOM:` ones) and the **terminal64.exe** to use. Leave that path empty unless you run several MetaTrader 5 programs at once.

## If it does not work

- **It cannot connect to MetaTrader 5.** Log in to an account in the terminal first, and leave the terminal64.exe field empty.
- **It cannot reach DegenView.** Open DegenView, check that the push source is enabled, and that the address under **Advanced** is the one in the source's settings.
- **The token is refused.** Copy it again, or use **More ▸ New token…** on the source.
- **Candles are hours off.** The **Broker clock** is wrong. Change it, then use **More ▸ Clear data…** on the push source and press **Start** again: candles already sent keep their old times, and the bridge sends the history again.
- **Nothing is sent.** Check that the symbols are in **Market Watch** and that the terminal shows their prices.

## Without the window

The same bridge also runs as an Expert Advisor inside the terminal, or as a Python script beside it. Both are in the [MT5 Bridge repository](https://github.com/degenview/mt5-bridge), with their steps.
