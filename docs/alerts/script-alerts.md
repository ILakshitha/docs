# Script alerts

A script alert monitors a market for signals from a Pine script. It saves the source, imported libraries, input values, market, timeframe, trading session and bar settings. It keeps monitoring those settings when you close the chart, switch markets or edit the script in Pine Studio.

## Create a script alert

You can start from a chart, Pine Studio or the Alerts window.

- **On a chart.** Open **More** on the script's legend row and choose **Create Alert**. The sheet starts with the chart's market and the applied script's inputs.
- **In Pine Studio.** Choose **Create Alert** from the script's menu. You can use the current code in the editor, including unsaved edits that compile.
- **In the Alerts window.** Click **Create Script Alert**, then choose a script from the library. The editor opens in its own window over the Alerts window, which waits until you save or cancel. Editing an alert opens it the same way.

1. Click the symbol to change markets. Pick a **Timeframe** or choose **Custom** and type an interval such as `22m`.
2. Select a **Condition**. If the script offers one condition, the sheet selects it for you.
3. Expand **Script inputs** to change input values for this alert. Expand **Notifications** to choose how you hear about it.
4. Click **Create**.

![The Create Script Alert sheet with a named condition on Binance BTCUSDT](/images/alerts/script-alert.png)

## Choose a condition

A script needs an `alertcondition()` or `alert()` call.

- **Named conditions.** Choose an indicator's `alertcondition()` by title. If two conditions have the same title, the sheet shows their line and column. The default **Frequency** is **Once per bar close**. You can also choose **Only once**, **Once per bar** for the first matching update in each bar, or **Every update** for each matching live update. Edit **Message** to replace the condition's default text. The message preview shows how available [placeholders](/alerts/delivery#message) are filled.
- **Any alert() function call.** The alert listens for all of the script's `alert()` calls. Each call sets its own message and frequency.

Strategies can send signals with `alert()`. Simulated order fills cannot trigger a script alert.

## Delivery and expiration

Enter an optional **Alert name** and set **Expiration** to stop monitoring after one, seven or thirty days. On macOS, **Desktop notifications** and **Play sound** use your settings in **Settings ▸ Notifications**. Use **Send to webhooks** to choose any endpoints for the alert. See [Delivery, background and webhooks](/alerts/delivery).

Alerts watch live data. On [delayed markets](/markets/symbol-search#delayed-prices), signals arrive when the data does, and bars can confirm later than their scheduled close. DegenView records the actual trigger time.

On macOS, the background agent can keep alerts running after you quit DegenView. On Windows and Linux, keep DegenView open. Signals from historical bars, replay or times when monitoring was unavailable are not sent later.

## Manage an alert

Find script alerts in the [Alerts window](/alerts/alerts-center), where **Scripts** shows just these alerts and **History** shows their triggers.

- **Edit…** changes the condition, inputs, market or delivery settings.
- **Update Script…** loads the saved source from Pine Studio. Check the condition and click **Save** to use it. If a selected condition is missing or ambiguous, choose it again before saving.
- **Pause**, **Resume** or **Re-enable** control monitoring. To resume an expired alert, set a new expiration or select **No expiration**.
- **Duplicate** opens a copy of the alert's settings. **Open Chart** opens the alert's market. **Delete…** removes the alert and keeps its history.

If an alert says **Review required**, choose **Review…** and check its saved configuration before starting it. If a script cannot compile or stops with an error, the alert card shows the error and its source line.
