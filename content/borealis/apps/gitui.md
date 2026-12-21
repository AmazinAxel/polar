# gitui and git

## Shell

| Command             |                                                  |
| ------------------- | ------------------------------------------------ |
| `g [project]`       | gitui in `~/Projects/<project>` if given         |
| `ga`                | `git add -A`                                     |
| `gc` / `gcm msg`    | commit / commit with message                     |
| `gac` / `gacm msg`  | add everything then commit / commit with message |
| `gp` / `gl` / `glr` | push / pull / pull with rebase                   |
| `gsy`               | pull with rebase then push only if ahead         |
| `gs` / `gsp`        | stash / stash pop                                |
| `gd` / `gdh`        | diff / diff against head                         |
| `gu`                | unstage everything                               |
| `guc`               | undo the last commit and keep the changes        |

Press ctrl+G in Helix to open gitui on the current repo!

## gitui

| Keys              | Action                                                  |
| ----------------- | ------------------------------------------------------- |
| 1–5               | Status, Log, Files, Stashing, Stashes tabs              |
| Tab / Shift + Tab | Next / previous tab                                     |
| ↑↓ / ←→           | Move / switch pane                                      |
| Enter             | Stage or unstage (status), open (log)                   |
| a                 | Stage all                                               |
| D                 | Discard changes                                         |
| c                 | Commit (opens Helix with `Ctrl + E` in the message box) |
| p / Shift + P     | Push / force push                                       |
| f / Shift + F     | Pull / fetch                                            |
| b                 | Branches                                                |
| ?                 | Every key in the current view                           |
| Esc / q           | Back / quit                                             |
