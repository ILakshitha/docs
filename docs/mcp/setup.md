# MCP server setup

DegenView can run a small server on your computer so an AI assistant, such as Claude, can look at your charts and, if you allow it, act on them. The standard it speaks is called MCP. You stay in control: the server is off until you turn it on, and each assistant gets its own credential with limited permissions.

![The MCP Server page in Settings](/images/mcp/settings.png)

## How to turn it on and connect an assistant

1. Open **Settings ▸ MCP Server**.
2. Turn on **Enable MCP Server**. **Status** changes to **Running**.
3. Copy the **Endpoint**. By default it is `http://127.0.0.1:8765/mcp`. That address only works on your own computer. To change the port, edit **Port** (1024 or higher) and click **Apply**.
4. Under **Credentials**, type a client name, for example "Claude Desktop", and click **Generate**.
5. Click **Copy Connection Details** and paste the result into your assistant's MCP settings. **Copy Credential** copies the token alone.

The token is shown once. DegenView keeps only a hash of it, so write it down or paste it now. You can generate up to 16 credentials, one per assistant.

## What to put in the assistant

Most assistants take an entry like this one. The name and exact fields vary by app, so follow its own instructions for adding a remote MCP server with a header.

```json
{
  "mcpServers": {
    "degenview": {
      "type": "http",
      "url": "http://127.0.0.1:8765/mcp",
      "headers": {
        "Authorization": "Bearer <YOUR_TOKEN>"
      }
    }
  }
}
```

Some apps only start servers from a command, not from a web address. For those, a bridge such as `mcp-remote` is needed. DegenView was tested with Claude Code and that bridge, but not with the Claude Desktop app itself.

## What the assistant can do at first

A fresh setup allows reading chart data only. To let an assistant do more, raise **Maximum permissions** first, then open the assistant under **Clients** and switch on what it needs. See [Permissions, approvals and activity](/mcp/permissions).

## Company data for US stocks

::: info Newer builds
Reading company data over MCP is in builds newer than the last release.
:::

An assistant allowed to read markets can also look up a US stock's company data: the figures the [Financials window](/markets/us-stocks#financials-window) shows. It can ask for the latest figures, the income statement, balance sheet, cash flow, ratios, results releases with their earnings per share and revenue, dividends and splits, and the newest SEC filings, each for the last few quarters or years.

It uses the same data as the window, so the same things apply:

- It needs [Alpaca keys](/markets/data-sources#set-up-alpaca-for-stocks) for dividends and splits, and your email address under **Settings ▸ SEC EDGAR** for everything else. Without them the assistant is told which one is missing and where to add it.
- Only US stocks charted through Alpaca have company data. Asking for a crypto or forex market is refused.
- A figure that was not reported comes back empty, never as zero. The SEC's figures can trail a company's filings, and the answer says how far they reach.
- The first look at a company downloads from the SEC and Alpaca and can take several seconds. If something is still loading, the assistant is told to ask again.

No new permission is needed: it is part of **Markets**.

## Fear & Greed Index

An assistant allowed to read markets can read CoinMarketCap's Crypto Fear & Greed Index, the figure the CoinMarketCap gauge on a chart shows. It gets the current value from 0 (extreme fear) to 100 (extreme greed), what CoinMarketCap calls it, when the reading was taken, how it compares with yesterday, last week and last month, and the daily readings of the last 30 days, or up to a year if it asks for more.

- It works without a CoinMarketCap key. A [key](/markets/data-sources#coinmarketcap-key-optional) saved in Settings is used when there is one, and raises the limits.
- The index changes about once a day, and DegenView keeps an answer for an hour, so asking again straight away gives the same numbers.
- If CoinMarketCap cannot be reached, or refuses, the assistant is told why instead of getting an empty answer.

No new permission is needed: it is part of **Markets**.

## Working with Pine scripts

Every Pine tool identifies a script by its **script ID**, not by its name, because two scripts can share a name. An assistant gets the ID from the script list, which also shows each script's name. You can simply tell it a script's name: it can ask the list for scripts whose name contains that text and pick the match. If two scripts match, a good assistant asks you which one you mean.

## Security basics

- The server listens on your own computer only, unless you switch on remote connections.
- Every request needs a valid credential. Failed sign-ins are rate-limited.
- Revoke a credential any time from its entry under **Clients**. It stops working at once.
- Treat the token like a password. Anyone who has it can do what its permissions allow.
- On Windows, and on Linux without a Secret Service, DegenView warns that saved credentials cannot be protected against edits to its database.

::: info Remote connections are unverified
They have not been tried from another machine.
:::
