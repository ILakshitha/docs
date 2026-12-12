# Network, proxy and DNS

If your connection goes through a proxy, for example a VPN client in "system proxy" mode, DegenView can follow it. It can also look up host names through an encrypted DNS server: [DNS over HTTPS](#dns-over-https). Open **Settings ▸ Network**. Changes save as you make them.

## Modes

| Mode | What it does |
|---|---|
| **System** | The default. Follows the `ALL_PROXY`, `HTTPS_PROXY` and `HTTP_PROXY` environment variables (lowercase works too), then the proxy your operating system is set to. |
| **Manual** | Uses the server you type on the page. |
| **Off** | Connects directly, whatever the system or the environment says. |

The badge at the top of the page says what DegenView is doing now, for example **Using 127.0.0.1:7890 from the system**, **Connecting directly**, **Proxy off** or **No proxy server set**.

In **System** mode DegenView checks again every half minute or so, so a VPN that switches its proxy on or off is followed without a restart.

### Where the system proxy comes from

- **Windows:** **Settings ▸ Network & internet ▸ Proxy**. An automatic setup script (PAC) is not followed.
- **macOS:** **System Settings ▸ Network**, the proxy of your active connection.
- **Linux:** there is no system setting, so only the environment variables and **Manual** apply.

## Manual proxy

Choose **Manual**, then fill in the **Server** section:

- **HTTP** (a proxy that allows `CONNECT`, as most do) or **SOCKS5**.
- **Host** and **Port**, for example `127.0.0.1` and `7890`.
- Under **Sign in**, a **User name** and **Password**, only if the proxy asks for them. The password is kept in your system's secret storage (see [Platforms](/reference/platforms)), never in DegenView's files. **Remove password** deletes it.

Nothing is used until both host and port are valid. A proxy that cannot be used is reported on the page instead of silently falling back to a direct connection.

## Skip the proxy

Under **Hosts that connect directly**, list hosts that should not use the proxy, separated by commas.

- A name also covers its subdomains: `example.com` covers `api.example.com`.
- `*.corp.test` and `192.168.1.*` work as patterns. Address ranges such as `10.0.0.0/8` are not accepted.
- `<local>` stands for every name without a dot, such as `intranet`.

Local addresses never use the proxy: `localhost`, `*.local`, `10.*`, `172.16.*` to `172.31.*`, `192.168.*`, `169.254.*` and the IPv6 equivalents. This list is not shown for **Off**.

## What goes through the proxy

Market data, live price feeds, updates, link previews, webhooks, AI requests, chart sharing and live trading.

Live price feeds and live trading streams can run through an HTTP proxy or a SOCKS5 proxy. SOCKS4 and `https://` proxies work for ordinary requests but not for live feeds, and DegenView says so. A live feed reconnects by itself when you change the setting.

Not covered:

- [iCloud Sync](/settings/icloud-sync) uses the system's own networking and proxy handling.
- PAC scripts and per-host proxy rules beyond the list above.

On macOS, the [background alert agent](/alerts/delivery#background-agent-macos) picks up a change within a few seconds.

::: info Not tried everywhere
The proxy support has been tested against simulated proxies. It has not yet been tried with a real Windows system proxy or a VPN client end to end. If a chart stays empty behind a proxy, see [Troubleshooting](/reference/troubleshooting#data-does-not-load-behind-a-proxy-or-vpn).
:::

## DNS over HTTPS

Before it can connect to a market data provider, DegenView has to look up the provider's host name. Normally your system does that, so your network or internet provider can see, block or redirect those lookups. With **Use DNS over HTTPS** on, DegenView asks an encrypted DNS server instead. It is off by default and changes nothing for other apps.

![The DNS over HTTPS settings with Google chosen and the server's answer time](/images/settings/network-dns.png)

Choose **Cloudflare**, **Google**, **OpenDNS** or **Custom**. DegenView reaches the three named servers without asking your system's DNS at all. Under **Custom**, enter an `https://` address under **DNS server URL**; with an IP address in place of a name, your system is not asked for it either.

The page tests the server and says how fast it answered, or what is wrong. **Test again** repeats the test. If the server stops answering, DegenView cannot look up names until it does or you turn the setting off: it never falls back to your system's DNS behind your back.

A custom server must accept HTTP/1.1. Some, Quad9 among them, require HTTP/2 and cannot be used.

### Names your system still looks up

An outside server cannot know the names inside your network, so your system looks these up as before:

- local names, such as `nas`, `printer.local` or `server.lan` (also `.internal`, `.home.arpa`, `.home`, `.corp`, `.intranet`, `.private` and `.localdomain`);
- names in your hosts file;
- hosts listed under **Hosts that connect directly**;
- your proxy's own name.

For other private names, such as a company's `corp.example.com`, list them under **Names your system looks up**, separated by commas. A name also covers its subdomains.

### What it does not cover

- While a proxy is in use, the proxy looks up the names, not DegenView.
- Live trading requests still use your system's DNS.
- [iCloud Sync](/settings/icloud-sync) uses the system's own networking.
- DNS over HTTPS hides your lookups, not your connections: your network can still see which servers you connect to. It is not a VPN.
