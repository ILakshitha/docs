# Pine Screener

The **Screener** tab runs one Pine indicator over every market of a watchlist and lists the values the indicator leaves on each market's last bar. Filter the rows by what a plot or an alert condition says, then open any market in its own tab.

Open it with the **Screener** button in the toolbar, or from the **View** menu on macOS. There is one Screener tab; opening it again brings it to the front.

## Set up a screen

The bar at the top has, from left to right:

- **Watchlist.** The list whose markets are scanned. Portfolio cards in a list are skipped.
- **Indicator.** Any indicator you have saved, or a bundled one. A strategy or a library is refused, and so is a script with no plot and no alert condition: there is nothing to list.
- **Timeframe.** 1, 5, 15, 30, 60, 120 and 240 minutes, 1D, 1W or 1M.
- **Inputs.** The script's inputs. `input.symbol`, `input.timeframe` and `input.time` keep their defaults.
- **Scan** runs the screen. While it runs the button reads **Stop scanning**, and the row count shows the progress.

Each market is read over its newest 500 bars of the chosen timeframe, in regular trading hours, with standard candles. Markets are fetched a few at a time, so a long list does not hold up your charts.

## The table

One column per plot, in the plot's own colour, plus one per alert condition. A plot drawn with `display.none` is not a column at first, but you can add it. Before a scan every cell shows **—**. Click a column header to sort.

- A shape or character plot shows a check mark when it fired on the last bar.
- An alert condition shows a check mark when it was true on the last bar.
- A market that could not be read, or has no candles, shows why instead of values.

Double-click a row, or select it and press Return, to open the market in a new tab. Right-click for **Open in New Tab** and **Copy Symbol**.

## Filters

Each plot and alert condition gets a pill under the bar. Click **+** to add one, and a pill to edit it. A condition is one of:

**Above**, **Above or equal**, **Below**, **Below or equal**, **Above %**, **Below %**, **Crosses**, **Crosses up**, **Crosses down**, **Between**, **Outside**, **Equal**

compared with a **Value** you type, or with the **Price**, **High**, **Low**, **Open** or another plot. The percent conditions compare against one of those targets rather than a typed value. **Crosses** means the previous bar was at or below the target and the last bar is above it (the reverse for **Crosses down**).

The **…** menu has **Reset All Filters**, **Remove Inactive Filters** and **Remove All Filters**.

Filters apply to the rows you already have, so changing one never starts a new scan. The screen needs a new scan only when the watchlist, indicator, inputs or timeframe change; the bar says **Out of date: scan again**.

## Keep the results

The **…** menu on the bar has:

- **Download Results as CSV…** saves the rows you see, with their columns.
- **Save Results as Watchlist** makes a new watchlist of the markets that pass the filters.

Results are not kept when you quit. The watchlist, indicator, timeframe, inputs, filters and columns are, on this computer.
