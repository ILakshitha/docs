# Using scripts on charts

Once a script is saved, you can run it on any chart, alongside the built-in indicators. You can add the same script more than once, with different inputs.

## Add a script to a chart

Pick whichever is nearest:

1. **From the indicator picker.** Click a chart, then **Indicators** in the toolbar. Your saved indicators and strategies are under **My scripts**, or search for one by name. Click it, then **Add to chart**. Libraries are not listed, and line charts offer no scripts. A script already on the chart shows **On chart**, and its button reads **Add another copy**. See [Indicators](/charts/indicators).
2. **From chart settings.** Open **Chart settings ▸ Scripts**. Switch a script on under **Available** (**Your scripts** while none runs yet). Scripts already running are under **On this chart**.
3. **From Pine Studio.** Right-click a script in the [script picker](/pine/writing-scripts#the-script-picker) and choose **Add to Chart**. It goes to the chart you have focused.

![The Scripts page of chart settings, before any script is saved](/images/charts/settings-scripts.png)

::: warning A chart keeps the source it was added with
If you edit and save a script later, charts already running it do not change, and nothing tells you they are out of date. Remove the script from the chart and add it again to pick up the new version.
:::

## The script on the chart

Each script on a chart gets a row in the [legend](/charts/indicators#the-legend). Its menu, behind **More** on the row, has:

| Item | What it does |
| --- | --- |
| **Hide** / **Show** | Hides or shows the script on this chart. |
| **Settings…** | Opens the inputs and style popover. |
| **Pine logs** | Opens the script's log messages on the chart. |
| **Create Alert** | Opens the script alert editor with this chart's market and the script's inputs. |
| **Reset points…** | For scripts with time or price inputs: click them on the chart again. |
| **Remove** | Takes the script off this chart. |

In **Chart settings ▸ Scripts**, right-click a row for more: **Visual Order** (in front of or behind the candles), **Add Another Copy**, **Move Up** and **Move Down**.

## Inputs and style

**Settings…** opens a popover with two pages. **Inputs** has the script's controls. **Style** lets you show or hide each plot, and change its colour and line width. Nothing changes until you click **Apply**; **Cancel** discards your edits, and **Reset Style** returns to the script's own look.

![The Inputs page of a script's popover](/images/pine/popover-inputs.png)

![The Style page, with one plot's width, colour and visibility](/images/pine/popover-style.png)

The popover grows with the window, so a script with many inputs needs little scrolling. Turn on **Compact** at the bottom of the **Inputs** page to fit more: inputs become slim rows, and one with a description gets an info icon. Rest the pointer on the icon or the name to read it. DegenView remembers the choice on this computer.

![The Inputs page with Compact turned on](/images/pine/popover-compact.png)

### Apply as you go, move it, or dock it

By default the script reruns only when you click **Apply**. Turn on **Auto apply** at the bottom of the popover and each edit reaches the chart as you make it; the buttons become a single **Close**. DegenView remembers the choice on this computer.

Drag the popover by its title to move it away from the chart. Once moved it points at nothing and stays open when you click elsewhere, until you press Esc or its **✕**.

The pin next to the title docks the settings as a panel beside the charts, as TradingView does. A docked panel always applies edits as you make them, and when you open another script's **Settings…** it switches to that script. Drag its left edge to resize it; click the pin again to undock.

## Set inputs by clicking the chart

Some scripts, such as a fixed range or an anchored study, mark time or price inputs with `confirm = true`. Adding one asks you to click each point on the chart; the message at the bottom says which. If the script has other inputs marked `confirm`, a **Confirm Inputs** sheet follows, and the script starts after it. Pressing Esc while picking removes the script again; during **Reset points…** it keeps the old values.

![A script asking for its anchor time on the chart](/images/pine/pick-inputs.png)

To change them later, click the script's name in the legend and drag its markers, or choose **Reset points…** from its menu.

![A selected script with draggable markers for its level and time](/images/pine/script-points.png)

Undo also reverts changing a script's settings, hiding, reordering or removing it.

## Pine logs

If a script calls `log.info()`, `log.warning()` or `log.error()`, choose **Pine logs** from its menu to read the messages next to the chart. You can search, filter by level and jump to the bar or source line that wrote one. The same view is the **Logs** tab in [Pine Studio](/pine/writing-scripts). It keeps the last 10,000 historical messages and 50,000 live ones.

![The Logs view with search and level filters](/images/pine/logs.png)

## Strategies

A strategy places simulated trades on the chart's bars. Its results appear in **Chart settings ▸ Scripts**, under **Backtest**: figures, an equity curve and the trade list. The numbers come from candles only. There is no margin model, so a strategy is never margin-called. The Report tab in Pine Studio goes further, with a Monte Carlo simulation of the trades. See [Strategy reports](/pine/strategy-reports) and [What Pine supports](/pine/language).

## Alerts

Choose **Create Alert** from the script's legend menu to monitor its signals. The alert keeps the script and chart settings you save in its editor. See [Script alerts](/alerts/script-alerts).
