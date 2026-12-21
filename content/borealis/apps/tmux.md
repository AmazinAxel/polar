# tmux

Terminal multiplexer!
A simple way to remember the keybinds of tmux is basically like a mini Sway in your terminal. It just uses **Alt** inside tmux just like what **Super** does in sway. Panes act like sway windows and tmux windows act like workspaces!

## Shell

| Command      |                               |
| ------------ | ----------------------------- |
| `t`          | New session                   |
| `t name`     | Attach to `name` or create it |
| `tk name...` | Kill sessions                 |

## Panes

| Keys                    |                                      |
| ----------------------- | ------------------------------------ |
| Alt + Enter             | Split                                |
| Alt + ←↓↑→ / H J K L    | Focus pane                           |
| Alt + Shift + direction | Swap with the pane in that direction |
| Alt + Q                 | Close pane                           |
| Alt + F                 | Zoom pane                            |
| Alt + R                 | Resize mode                          |

## Windows

| Keys                           | Action                                    |
| ------------------------------ | ----------------------------------------- |
| Alt + 1–9                      | Go to window or create it if missing      |
| Ctrl + Alt + ←↑ / H K          | Previous window                           |
| Ctrl + Alt + →↓ / L J          | Next window                               |
| Ctrl + Alt + Shift + direction | Move the pane to the previous/next window |
| Alt + scroll                   | Previous/next window                      |
| Ctrl + Alt + scroll            | Move the pane to the previous/next window |
| Alt + Tab                      | Last window                               |

## Sessions and popups

| Keys            | Action                                           |
| --------------- | ------------------------------------------------ |
| Alt + Space     | Pick a session/window from a tree                |
| Alt + ,         | Rename session                                   |
| Alt + =         | Scratch session in a popup (press again to hide) |
| Alt + N         | yazi in a popup                                  |
| Alt + Shift + N | root yazi in a popup                             |

## Copy mode

**Alt + V** enters vi copy mode where `v` starts a selection and `y` copies it to the clipboard and leaves - also mouse selection works too!!
