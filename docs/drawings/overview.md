# Drawing tools overview

DegenView has 86 drawing tools in six menus on the left of the chart, plus a Ruler. Use them to mark levels, trends, ideas and notes on the price chart.

## The tool strip

The strip runs down the left of each chart. The top tile is **Crosshair**, which puts any active tool down. Each menu tile shows the last tool you used from its menu. Open the full menu with the small corner mark, a right-click, or the Right arrow key.

| Tile | Menu sections | Details |
| --- | --- | --- |
| Lines | Lines, Channels, Pitchforks | [Lines, channels, Fibonacci & Gann](/drawings/lines-fibonacci) |
| Fibonacci and Gann | Fibonacci, Gann | [Lines, channels, Fibonacci & Gann](/drawings/lines-fibonacci) |
| Patterns | Chart patterns, Elliott waves, Cycles | [Patterns, forecasting & measuring](/drawings/patterns-forecasting) |
| Forecast | Forecasting and measurement, Volume-based, Measurers | [Patterns, forecasting & measuring](/drawings/patterns-forecasting) |
| Brushes, arrows and shapes | Brushes, Arrows, Shapes | [Text, notes, images & posts](/drawings/text-notes) |
| Text and notes | Text and notes, Content | [Text, notes, images & posts](/drawings/text-notes) |

![The six tool menus: lines, Fibonacci and Gann, and patterns](/images/drawings/menus-1.png)

![The forecast, brushes and shapes, and text and notes menus](/images/drawings/menus-2.png)

Below the menus are the **Ruler** and **Zoom in**, then the drawing options:

| Option | What it does |
| --- | --- |
| **Ruler** | Measures percent, price, time and bars between two points. It is temporary: it is not saved and not listed in the Object tree. |
| **Zoom in** | Drag a rectangle to zoom to it. See [Charts & navigation](/charts/charts). |
| **Magnet** | Cycles Off, Weak and Strong. Strong snaps to the open, high, low or close of the nearest bar. Weak snaps only when you are within 20 pixels. Hold ⌘ (Ctrl on Windows and Linux) to flip it for one placement. It does not affect brush strokes or moving a whole drawing. |
| **Keep drawing** | Off by default: after a drawing the tool is put down and the cursor comes back. Turn it on to stay on the tool and draw several in a row. |
| **Sync new drawings** | The globe. Sets how drawings you make from now on are [shared between charts](#sync-drawings-between-charts): click to cycle **in layout**, **globally** and **no sync**. |
| **Lock all drawings** | Locks every drawing on the chart. |
| **Hide all drawings** | Hides every drawing. This is not saved, so drawings reappear after a restart. |

**Zoom out** appears under **Zoom in** once there is a zoom to go back from.

## Measuring with Shift

You can measure without picking the **Ruler**. With the pointer on **Cross**, **Dot** or **Arrow**, do either of these on an empty part of the chart:

- Hold Shift and drag from the first point to the second, then let go.
- Shift-click the first point, move the pointer, and click the second. You can let go of Shift after the first click.

You see the same box as with the **Ruler**: percent and price change, bars and time. The points follow the **Magnet**. The measurement is temporary: it is not saved, not an undo step and not listed in the Object tree, though a picture of the chart shows it.

To remove it, click the chart, drag the chart, press Esc or right-click. Shift-click an empty spot to start the next one. It also goes when you pick another tool, change the market or timeframe, or click another chart.

Over a drawing, a Shift-click selects several drawings. A Shift-drag over a drawing that is not selected measures, and a Shift-drag on a selected one [moves it](#shift-while-drawing).

::: info Newer builds
Measuring over a drawing is newer than the last release candidate. Older builds move the chart instead.
:::

## Favorite tools

Star the tools you use most and keep them one click away. Every row in the six menus has a star at its right end. Click it to add the tool to your favorites, and click it again to remove it. The menu stays open, and the star does not pick the tool.

![A tool menu with starred rows](/images/drawings/favorites-menu.png)

The first star you add makes a small bar appear over the chart, with one button for each favorite. They start in the order you starred them.

![The favorites bar](/images/drawings/favorites-bar.png)

- Click a button to pick that tool, exactly as if you had chosen it from its menu. The tool in use is lit, and it stays in step with the strip. Click it again to put the tool down.
- Drag a button along the bar to change the order. A line shows where it will go. Let go away from the bar, or press Esc, to leave the order as it was.
- Drag the dotted grip on the left to move the bar. You can put it anywhere in the window below the tabs. It stays inside when you resize the window, and DegenView remembers where you left it.
- Right-click the bar and choose **Hide favorites toolbar** to put it away. Your stars are kept, and starring another tool shows the bar again.
- Press Esc with the bar's menu open to close the menu. It does not cancel a drawing you are making.
- Taking a star off the tool you are using does not put the tool down.

Favorites and their order are the same in every tab and window. They sync with [iCloud Sync](/settings/icloud-sync) as part of your preferences, but the bar's position and whether it is hidden stay on each Mac. The Crosshair, Ruler and Zoom in have no menu row, so they have no star.

## How to draw

1. Pick a tool from a menu. Hover a tile for about a quarter of a second to see its name.
2. Place it on the chart.
3. Press Esc to abandon a drawing in progress.

How you place a drawing depends on how many points it needs.

| Tool type | Placement |
| --- | --- |
| Two points | Drag, or click twice. |
| Three or more points | Drag places the first two, then click once per remaining point. Backspace removes the last point. |
| Polyline and Path | Click each vertex (up to 5,000). Double-click, Return, Esc or right-click to finish. Clicking the first vertex closes a Polyline. |
| Brush and Highlighter | Press, drag, release. |

### Shift while drawing

- Hold Shift to keep a **Rectangle** or **Ellipse** square, and to keep **Fib circles** round.
- Hold Shift to keep a line (trend line, ray, info line, extended line, trend angle, arrow, arrow marker) or the first edge of a channel (**Parallel channel**, **Flat top/bottom**, **Disjoint channel**) level, upright or at 45°. This works while you place the second point and while you drag either of those two ends. The other points of a channel stay free.
- Hold Shift while you drag a selected drawing by its body to move it along one direction only, across or up and down, whichever the pointer has gone further.

Pitchforks and the regression trend are not held to an angle.

::: info Newer builds
Shift on channels, on a dragged end and on a dragged drawing is newer than the last release candidate.
:::

A point lands on the candle under the pointer, in the empty space past the newest candle too, while its price follows the pointer. A drawing you drag whole moves candle by candle. Brush and Highlighter strokes take their points on candles too and are drawn as a smooth curve.

Some tools have a shortcut with ⌥ (Option on Mac, Alt on Windows and Linux): **⌥T** trend line, **⌥H** horizontal line, **⌥J** horizontal ray, **⌥V** vertical line, **⌥C** crossline, **⌥F** Fib retracement. The shortcut shows in the menu row. ⌃⌥H (Ctrl+Alt+H on Windows and Linux) hides or shows all drawings. See [Keyboard shortcuts](/reference/shortcuts).

## Select and edit

Picking and moving work as in TradingView.

- Press a drawing's line, border, handle, label or text to select it. You can drag it in the same motion.
- ⌘-click (Ctrl+click on Windows and Linux) to select several, which then move, lock, hide, duplicate and delete together.
- Drag with ⌘ (or Ctrl) held to move a copy and leave the original in place.
- The inside of a filled shape is not part of it until it is selected: dragging there moves the chart. Once a Rectangle, Circle or Ellipse is selected, you can drag it by its inside.
- A locked drawing can be selected but not moved. Dragging it moves the chart.
- Drawings cannot be selected or moved while a drawing tool is in use.
- Click an empty spot to clear the selection.

A floating toolbar appears next to it with colours, thickness, line style, text, settings, lock, hide, duplicate and delete (red).

![A selected line with its floating toolbar](/images/drawings/selected-line.png)

The **Settings** button, or a double-click, opens the properties dialog. Its tabs depend on the tool: Style, Text, Coordinates and Visibility are common. Coordinates edit price and a UTC date and time. Visibility turns the drawing on or off per timeframe. Changes show live; **OK** keeps them and **Cancel** discards them.

![The properties dialog of a trend line](/images/drawings/properties.png)

Right-click a drawing for its menu: **Settings…**, **Copy**, **Duplicate**, **Copy style**, **Paste style**, **Lock**, **Hide**, the three [sync modes](#sync-drawings-between-charts), the four order commands (**Bring forward** to **Send to back**), vertex commands where they apply, and **Delete**.

![The drawing context menu](/images/drawings/context-menu.png)

### Templates and defaults

The **Template** button in the dialog saves a tool's style as a template, applies one, makes the current style the default for new drawings of that tool, or resets it. Templates are per tool and carry style only. Saving under a name that is already taken asks whether to replace that template with the current style, so you can correct a template without deleting it first. They are separate from [chart templates](/charts/settings-templates).

### Copy, paste and undo

- ⌘C and ⌘V (Ctrl+C and Ctrl+V on Windows and Linux) copy and paste drawings, up to 500 at a time. ⌘D duplicates.
- Pasting works as in TradingView, wherever the pointer is. On another chart of the same market the drawing keeps its times and prices. On the chart you copied from it lands a little higher. On another market it keeps its place on screen.
- A copy stays locked, hidden and synced as the original is.

- Delete or Backspace deletes the selection.
- A middle click on a drawing deletes it, with any tool or the Eraser selected. On a selected drawing it deletes the whole selection. Click a line or an edge: the inside of a filled shape does not count, and a locked drawing stays. Undo brings deleted drawings back, except a ruler measurement. Where there is no drawing, a middle click [removes the indicator](/charts/indicators) under the pointer.
- ⌘Z undoes (Ctrl+Z on Windows and Linux). Redo is ⇧⌘Z, or Ctrl+Y off Mac. One batch of changes is one undo step.

## Sync drawings between charts

Each drawing has one of three modes, as in TradingView:

| Mode | The drawing shows on |
| --- | --- |
| **No sync** | The chart you drew it on, while that chart shows the market. |
| **Sync in layout** | Every chart of the same market in the [layout](/workspace/layouts). |
| **Sync globally** | Every chart of the same market, in every tab and layout, and on your other Macs with [iCloud Sync](/settings/icloud-sync). |

The market includes the exchange: BTCUSDT on Binance and on Bybit are two markets, and so are spot and perpetual.

- New drawings are **Sync in layout** unless you change that with the globe in the tool strip. The choice, like the magnet, holds in every open tab and window.
- To change one drawing, right-click it, on the chart or in the Object tree, and pick a mode. The Object tree marks synced drawings.
- Switching a drawing to **No sync** leaves it on the chart where you did it.
- A group has one mode. Changing one drawing of a group changes them all.
- Changes to a synced drawing are saved at once, even in a layout with Autosave off.
- [Import from TradingView](/drawings/object-tree) keeps the mode each drawing had there. Globally synced drawings you imported before are not added a second time.
- Removing a synced drawing removes it from every chart. **Remove all drawings** says how many that is.
- AI clients connected over [MCP](/mcp/setup) see each drawing's mode. Drawings they add take your mode for new drawings, and the [approval](/mcp/permissions#approvals) to delete says when synced drawings are among them.

### Object tree

Right-click an empty part of the chart and choose **Object tree**. It lists the chart's symbol, indicators and scripts, then its drawings, topmost first. A filter field narrows the list. Click to select, double-click for settings, and use the row buttons to hide, lock or delete. To name drawings, group them and change several at once, see [Organizing drawings](/drawings/object-tree).

## Limits

- Drawings live on the main price pane only, not in indicator panes.
- Drawings follow the price, so they stay put on any [price scale](/charts/price-scale) mode.
- Drawings are saved with the layout and sync with [iCloud Sync](/settings/icloud-sync).
