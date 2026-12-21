# Claude

Claude Code preconfigured with a really nice statusline, managed settings and a few skills and Caps Lock as a Claude button (`claude-caps`)!

Launchers run with `--dangerously-skip-permissions`: commands run without prompts and without a sandbox, so we prioritize efficiency where you're working in a safe project.

## Shell

| Command              |                                                                            |
| -------------------- | -------------------------------------------------------------------------- |
| `c [project] [args]` | New session, in `~/Projects/<project>` or in your current dir if not given |
| `cr [project]`       | Resume a Claude session                                                    |
| `cq [project]`       | Quick session where we use Haiku, only Bash/Read/Edit/Write.              |
| `cqr [project]`      | Resume a quick session                                                     |

## In Claude Code

Learn and practice every keybind on the [keybinds page](/keybinds#claude)!

**WE DO NOT USE AUTO-COMPACT!!** Please, please [start new sessions](/keybinds#claude) as often as you can for efficiency. You should learn how to manage context.

## Skills

| Command     | Does                                                                        |
| ----------- | --------------------------------------------------------------------------- |
| `/handoff`  | Writes the session state to a per-project file so you can continue it later |
| `/next`     | Continues from the last handoff (to be used in a new session)               |
| `/optimize` | Full repo audit: security, bugs, structure, performance, etc.               |

## Caps Lock (`claude-caps`) for long horizon sessions

The caps lock LED on your keyboard (most laptops have this) shows your sessions waiting for your reply! This is really helpful for when you give Claude some work and refocus yourself on some other task - aka long horizon jobs. Then, Claude will notify you if it finishes or needs your input. It appears off for none, on for one, blinking for two or more. You must use this in tmux and just focusing a session's tmux pane will clear it! If you are actively working in a tmux session with that Claude Code session, it will not notify you.

The key itself jumps to the oldest waiting session, otherwise the last one prompted. With modifiers it [starts and resumes sessions](/keybinds#caps).

Caps lock as its original functionality will no longer work after you enable this. Personally, I find this a lot more useful.
