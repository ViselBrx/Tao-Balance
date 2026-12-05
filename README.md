<div align="center">

# Tao Balance 要素

<img src="Assets/taobalance.png" alt="Tao Balance" width="250">

**A productivity extension for VS Code, inspired by the Tao of *Hell's Paradise: Jigokuraku*.**

</div>

---

## Overview

Wood, Fire, Earth, Metal, and Water shape the colors, wording, and indicators of the interface. Pick the element that suits you, then work through a focus timer, a task list, and focus statistics, each in its own tab of the sidebar.

## Features

| Tab | What it does |
| --- | --- |
| **My Tao** | Shows your chosen element, its nature, and its relationships: dominance, antithesis, and resonance. |
| **Timer** | Lets you set the duration, link a task, and pause or resume the session. Each Tao can store its own default duration. |
| **Tasks** | Handles creation, priorities, completion, and search. Shows three tasks per page, with a direct shortcut to the timer. |
| **Insights** | Shows focus time, sessions, and completed tasks over 7 or 30 days. Breaks are excluded from tracked time. |

### Highlights

- The timer keeps counting when you switch tabs.
- Tasks and focus records are stored locally.
- The interface is available in Brazilian Portuguese, English, and Spanish.

## Quick Start

1. Open the Tao Balance sidebar and choose your element.
2. Go to **Tasks** and create or pick a task.
3. Select **Use in timer** and start the session.
4. Review your progress in **Insights**.

## Commands

Open the Command Palette with `Ctrl+Shift+P` (`Cmd+Shift+P` on macOS) and search for **Tao Balance**.

| Command | ID | Description |
| --- | --- | --- |
| Open | `taoBalance.open` | Opens the sidebar on the last tab you used. |
| View My Tao | `taoBalance.viewTao` | Shows your chosen affinity and its elemental relationships. |
| Open Timer | `taoBalance.openTimer` | Opens the countdown to start, pause, or resume a session. |
| Open Tasks | `taoBalance.openTasks` | Opens the task list with priorities, search, and pagination. |
| View Insights | `taoBalance.openInsights` | Shows focus time, sessions, and task completions for the last 7 or 30 days. |
| View Elemental Cycle | `taoBalance.viewCycle` | Opens an enlarged diagram of the five elements and their relationships. |
| Change Language | `taoBalance.changeLanguage` | Switches between Brazilian Portuguese, English, Spanish, or the VS Code language. |
| Reset Tao | `taoBalance.resetTao` | Lets you choose a different element after confirmation. |

> Command names are shown in the language selected for the extension.

## Languages

Tao Balance supports **Brazilian Portuguese**, **English**, and **Spanish**. By default it follows the VS Code display language. Use **Tao Balance: Change Language** to override it.

## Data and Privacy

Tasks and focus records are saved locally on your machine.

## Companion Theme

Tao Balance pairs with **Hells Paraside Theme**:

- [Visual Studio Marketplace](https://marketplace.visualstudio.com/items?itemName=hellsparadise.hells-paraside-theme)
- [Open VSX](https://open-vsx.org/extension/hellsparadise/hells-paraside-theme)

## Packaging

To build the `.vsix` package, run this from the project root:

```cmd
vsce package
```

## License

This project is licensed under the MPL 2.0. See the [LICENSE](/LICENSE) file for details.

---

<div align="center">

# Enjoy this extension:3

</div>
