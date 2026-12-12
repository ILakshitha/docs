# Troubleshooting

Quick answers to common problems. Each one links to the page with the full story.

## A chart does not load, or shows a warning pill

If a refresh fails, DegenView keeps the last data on screen and shows a pill such as **Couldn't refresh · showing the last result**, or **Binance rate limit reached · showing the last result** with the provider's name. Free data sources limit how often you can ask. Wait, and DegenView tries again by itself. See [Data sources](/markets/data-sources).

## Data does not load behind a proxy or VPN

Open **Settings ▸ Network** and read the badge. **Connecting directly** while your VPN or network needs a proxy means DegenView found none: choose **Manual** and enter the proxy's host and port, or start DegenView with `HTTPS_PROXY` set. If a local service stops working, add its host under **Hosts that connect directly**. Live price feeds need an HTTP or SOCKS5 proxy. See [Network and proxy](/settings/network).

## Nothing loads after turning on DNS over HTTPS

Open **Settings ▸ Network** and read the line under **DNS over HTTPS**. If the server cannot be reached, choose another one or turn **Use DNS over HTTPS** off. If only a name inside your company or home network fails, add it under **Names your system looks up**. See [DNS over HTTPS](/settings/network#dns-over-https).

## A chart from Bybit, Gate.io or another exchange says it is unavailable

A few exchanges refuse requests from some countries, and the chart shows a warning instead of candles. Try a different exchange for the same coin, or a VPN or proxy that exits elsewhere (see [Network and proxy](/settings/network)). Kraken allows one request every few seconds, so its charts refresh slowly between live updates. See [Data sources](/markets/data-sources).

## I cannot add a stock chart

US stocks and ETFs need free Alpaca API keys. Open **Settings ▸ Alpaca**, enter your **API Key ID** and **Secret Key**, and click **Save**. Without keys, the stocks tab says **Set up Alpaca before adding a stock chart.** See [Data sources](/markets/data-sources).

## A forex chart is empty or stops short

Tiingo needs a token in **Settings ▸ Tiingo**, and its free plan allows only so many requests. A chart with saved history still draws it when a download fails, without a warning. Wait for the limit to free up, or click **Test Connection** after fixing the token or the network. There are no charts shorter than 30m. See [Forex](/markets/forex#history-kept-on-your-computer).

## My price alert did not fire

Check that the alert is **Active**, not **Paused**, and that **Price Alert Delivery** is on in **Settings ▸ Notifications**. An alert fires when the price crosses your level, not when it already sits beyond it. DegenView can only check while it is running, except on macOS with the background agent. See [Delivery](/alerts/delivery) and [Price alerts](/alerts/price-alerts).

## My script alert did not fire

Open **Scripts** in the Alerts window and check its status. Resume a paused alert, review one marked **Review required**, or open an expired alert to choose a new expiration. If it is waiting for data, check the market and data source. If an alert still runs the source it was created with, choose **Update Script…** to use the saved source. On macOS, check the background agent if you expect alerts while DegenView is closed. See [Script alerts](/alerts/script-alerts).

## My API keys are not saved on Windows

DegenView keeps keys in Windows Credential Manager. If Settings says a key could not be saved, check that you are signed in to a normal Windows account and that the secret is under 2560 bytes, the most Credential Manager keeps per item. A key that was saved shows under Control Panel ▸ Credential Manager ▸ Windows Credentials. As a fallback, set Alpaca, CoinMarketCap or Tiingo keys as environment variables. See [Platforms](/reference/platforms).

## I cannot add alerts or orders during replay

While a replay is open, the right-click items for alerts and orders read **Not available during replay**. Close the replay, then add them. See [Replay](/trading/replay).

## An assistant cannot connect over MCP

Check that **Enable MCP Server** is on and **Status** says **Running**. The address and port in the assistant must match **Endpoint**, and the token must be pasted whole, as `Bearer` followed by the token. If it connects but is refused, the assistant may only have read access, so see its sheet under **Clients**. A request that needs your approval also waits in a window in DegenView. See [MCP server setup](/mcp/setup) and [Permissions](/mcp/permissions).

## DegenView cannot update itself

If the button says **View Release**, the app is in a folder you cannot write to, runs from the disk image, or is a Flatpak. Move it to a folder you own, or download the new version from the release page. In a Flatpak, run `flatpak update` if you installed from the DegenView repository. See [Updates](/settings/updates).
