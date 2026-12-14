# Writing scripts

Pine Studio has a script picker, a code editor and a preview chart that re-runs your script as you type. A drawer under the preview shows the script's inputs, report, problems and logs.

Every script needs a `//@version=6` line, normally the first. See [What Pine supports](/pine/language).

## Create and manage scripts

1. Press ⌘N (Ctrl+N on Windows and Linux), or open the script picker and click **New Script**.
2. Type a name. It cannot be empty, start with a period, contain `/`, `\` or `:`, or match another script.
3. Write code in the editor, then press ⌘S (Ctrl+S on Windows and Linux) or click **Save**.

## The script picker

Click the script's name in the toolbar, or press ⌃⌘S (Ctrl+B), to open the picker. It is the same one charts use for [indicators](/charts/indicators), and it marks the script in the editor with **In editor**. It starts on **My scripts**, then reopens on the sidebar entry you chose last. The large picker is in builds newer than the last release; earlier builds show a drop-down list.

![The script picker in Pine Studio](/images/pine/script-picker.png)

- The sidebar has **Favorites**, **Recents**, **My scripts**, **Indicators**, **Strategies** and **Libraries**, then **Overlays** and **Separate pane** for the bundled indicators, **Discover**, **All scripts** and the families.
- Search looks through names and code.
- Click a script and then **Open**, double-click it, or press Return.
- The [bundled indicators](/charts/indicators#the-built-in-indicators) are listed too. They are read only, so **Edit a copy** saves a copy among your scripts and opens it. While you have not changed that copy, the button reads **Open your copy**.
- The star adds a script to **Favorites**; press F to do the same.

Right-click a script of yours for **Favorite**, **Rename**, **Duplicate**, **Show in Finder**, **Export…**, **Add to Chart**, **Create Alert** and **Delete**. Delete asks first, then moves the file to the Trash (on Windows and Linux, a Trash folder inside DegenView's data folder). **Export…** works on macOS only. **Add to Chart** and **Create Alert** are not offered for libraries. See [Script alerts](/alerts/script-alerts) to monitor signals from the saved script or the code in the editor.

## The editor

The editor shows a status line under the code: whether the script compiles, how many lines changed since the last save (+N −N), and **Save**. Click a coloured mark in the gutter to see, compare or restore a change. If you close the tab with unsaved edits, DegenView asks first.

| Action | macOS | Windows and Linux |
| --- | --- | --- |
| Find, next, previous | ⌘F, ⌘G, ⇧⌘G | Ctrl+F, F3, Shift+F3 |
| Comment or uncomment | ⌘/ | Ctrl+/ |
| Move line | ⌥↑ / ⌥↓ | Alt+↑ / Alt+↓ |
| Duplicate line | ⌥⇧↑ / ⌥⇧↓ | Shift+Alt+↑ / ↓ |
| Completion list | ⌃Space or ⌥Esc | Ctrl+Space |
| Go to definition | ⌃⌘J or F12 | F12 |
| Rename a name everywhere | ⌃⌘E or F2 | F2 |
| Select next occurrence | ⌘D | Ctrl+D |
| Select all occurrences | ⌥F3 | Alt+F3 |
| Add cursor above / below | ⌃⇧↑ / ⌃⇧↓ | Ctrl+Alt+↑ / ↓ |

Click a name with ⌘ (Ctrl) held to jump to where it is declared. Option-click (Alt-click) adds a cursor. Find has no replace. Open the [script picker](#the-script-picker) with ⌃⌘S (Ctrl+B), and show or hide the preview chart with ⌥⌘P (Ctrl+Shift+P). The **Left of Code**, **Above Code** and **Below Code** menu moves the preview.

The editor shows a colour swatch next to fixed colours such as `color.red` or `#FF8800`. Click it to open a picker that rewrites the code.

## The preview chart

The preview starts on Binance BTCUSDT, 1D. Use the market picker to choose another crypto or stock market; stocks need Alpaca keys (see [Data sources](/markets/data-sources)). The preview refreshes every few seconds and never sends alerts.

The preview runs your script over the newest 500 bars. The history button beside the timeframe changes that to 5,000, 20,000 or 99,000 bars, and bars that open while it is up are then added to them. Older bars load a few thousand at a time and the script runs again as they arrive, so a long range takes a while to fill. Some sources hold less than you ask for (see [Charts & navigation](/charts/charts)); the [report](/pine/strategy-reports) shows the dates and the number of bars it covered. A heavy script over a long range can run out of time, which the **Problems** tab says.

## The drawer

| Tab | What it shows |
| --- | --- |
| **Inputs** | A control for each `input.*` in your script. Changes re-run it at once. Values are saved per script. |
| **Report** | For strategies: figures, equity curve, trade list and a Monte Carlo simulation of how far the result could move. Also alerts. See [Strategy reports](/pine/strategy-reports). |
| **Problems** | Errors and warnings. Click one to jump to its line. |
| **Logs** | Output of `log.info()`, `log.warning()` and `log.error()`, with search and filters. |
| **Profile** | Where the script spends its time. See [Debugger and profiler](/pine/debugger-profiler). |

Use the arrow at the right of the tabs to hide the drawer.

## If a file changes outside DegenView

You can edit `.pine` files in another editor. DegenView picks up changes within a couple of seconds. If you have unsaved edits too, a banner offers **Reload from disk** or **Keep my version**. A coding agent can do the same: see [Vibe-code with your own agent](/pine/overview#vibe-code-with-your-own-agent).

## Editor appearance

Choose a theme and font in **Settings ▸ Pine Studio**: Automatic, Dark, Light, Dracula or your own. See [Settings](/settings/reference).

![The editor theme page in Settings](/images/settings/pinestudio.png)

The theme editor lets you change every syntax colour and the editor surfaces.

![Editing a custom editor theme](/images/pine/themes.png)
