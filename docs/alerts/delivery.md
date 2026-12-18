# Delivery, background and webhooks

When an alert fires, DegenView can show a banner, play a sound, send a macOS notification and post to your own server. You set the first three in **Settings ▸ Notifications**, and webhooks in **Settings ▸ Webhooks**. Each price alert can also pick its own [sound](/alerts/price-alerts#alert-sounds).

## Notifications

![The Notifications page in Settings](/images/alerts/settings-notifications.png)

| Switch | What it does |
| --- | --- |
| **Price Alert Delivery** | Turns price alert monitoring and delivery on or off, and controls desktop delivery for script alerts |
| **Sound** | Plays a sound when an alert is delivered: the notification's chime, or the sound you chose for that alert. Turn it off to silence every alert |
| **In-App Banners** | Shows price and script alert banners while DegenView is open |
| **macOS Notifications** | Sends alerts through Notification Center, even in the background (macOS only) |

An alert banner goes away after six seconds or when you click its ✕. A newer banner replaces the current one. Script alerts can send macOS notifications and webhooks, and their triggers appear in **History** in the [Alerts window](/alerts/alerts-center).

## Background agent (macOS)

On macOS, the background agent keeps price and script alerts running, including notifications and webhooks, **after you quit DegenView**. The **Background agent** section of the page shows its status, notification permission and last heartbeat, with **Retry Registration**, **Login Items Settings** and **Notification Settings** buttons.

If the status says **Needs approval in Login Items**, switch DegenView on in System Settings. **Foreground only** means the agent is switched off. **Agent not embedded** means this build has none.

::: warning Windows and Linux
Keep DegenView open to monitor alerts on Windows or Linux. Both types of alert can show in-app banners and send webhooks, and a price alert can play its sound. Recorded triggers appear in **History**. Desktop notifications are available on macOS.
:::

## Webhooks

A webhook posts an alert's message to a web address you choose, for example a chat channel or a trading bot. Open **Settings ▸ Webhooks**.

![The Webhooks page in Settings](/images/alerts/settings-webhooks.png)

1. Click **Add Webhook**.
2. Enter a **Name** and the **Webhook URL**. It must start with `http://` or `https://`.
3. Choose the method, **POST** or **PUT**. Add headers if you need them.
4. Turn on **Enabled**, then click **Add Webhook**.
5. Click **Test** on the row to send a test message.

In the alert editor, use **Send to webhooks** to choose which endpoints receive the alert. Turning an endpoint off pauses sends to that endpoint for every alert.

### Message

The alert's message is sent as the body. Valid JSON goes out as `application/json`, anything else as `text/plain`. The default price-alert message is `{{ticker}} alert: {{close}}`. You can use these placeholders:

| Alert | Placeholders |
| --- | --- |
| Price alerts | `{{ticker}}` `{{exchange}}` `{{close}}` `{{timenow}}` |
| Script alerts from `alertcondition()` | `{{ticker}}` `{{exchange}}` `{{open}}` `{{high}}` `{{low}}` `{{close}}` `{{volume}}` `{{time}}` `{{timenow}}` `{{interval}}` |

In a price alert, `{{close}}` is the price that triggered it. A price alert watches the price and not a chart's bars, so it has no value for the other placeholders and sends them as you typed them. A script's `alert()` call sends its text as written: placeholders in it are not filled.

### Secrets

Put a token in the URL or a header with **Use secret…** instead of typing it in. It is stored in your Keychain on macOS, Windows Credential Manager on Windows or the Secret Service on Linux, and is not synced. It cannot be part of the host name.

### What to expect

- Each alert makes **one attempt** per webhook, with a 3 second limit. There are no retries and no redirects.
- A price alert is not posted if more than a minute has passed since it fired.
- Local and private addresses are allowed.
- Endpoints and secrets never sync to other Macs.

::: info Windows
Windows Credential Manager keeps at most 2560 bytes per secret. An ordinary token fits; a very long one, such as a long secret of non-English characters, is refused with an error when you save it.
:::
