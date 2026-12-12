# Alerts center

The Alerts window brings price alerts, script alerts and their trigger history together.

## Open it

Click the bell in the tool sidebar (**View Price Alerts**). A red count on the bell shows alerts that fired since you last looked. Use **Create Script Alert** to set up a [script alert](/alerts/script-alerts) from the window. To create a [price alert](/alerts/price-alerts), use the bell on a chart.

## Tabs

| Tab | What it shows |
| --- | --- |
| **All** | Every price and script alert |
| **Active** | Alerts set to monitor a market, including alerts waiting for data |
| **Triggered** | Once-only alerts that fired and can be re-enabled |
| **Paused** | Alerts you switched off |
| **Scripts** | All script alerts, including expired alerts and alerts that need review |
| **History** | Recorded triggers for price and script alerts |

Type in **Search asset or name** to filter the current tab.

On macOS, **Background agent active** or **Background monitoring available** means alerts can keep running after you quit. **Foreground evaluation only** means DegenView must stay open. See [Delivery and webhooks](/alerts/delivery).

## Alert cards

A price alert card shows its condition, current price and distance from the target. A script alert card shows its market, timeframe, selected condition and any problem with the script or market data. The card's menu has **Edit…**, **Pause** or **Resume**, **Duplicate** and **Delete…**. Script alerts also offer **Update Script…** when they have a saved script and **Open Chart** for their market.

With iCloud Sync on, a price alert's menu also has **Watch on This Mac** or **Stop Watching on This Mac**. See [iCloud Sync](/settings/icloud-sync).

## History

**History** shows when alerts fired. Script entries include the message and desktop notification status. Where webhooks were sent, the entry shows how many posts reached their endpoints.

Use **Clear History** to remove all trigger entries, including ones hidden by the current search. Deleting an alert keeps its trigger history.
