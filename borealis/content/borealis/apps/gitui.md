# gitui and git

## Shell

| Command             |                                                  |
| ------------------- | ------------------------------------------------ |
| `g [project]`       | gitui in `~/Projects/<project>` if given         |
| `gcl url`           | clone without old file versions so it's much faster (they download when you need them) |
| `ga`                | `git add -A`                                     |
| `gc` / `gcm msg`    | commit / commit with message                     |
| `gac` / `gacm msg`  | add everything then commit / commit with message |
| `gp` / `gl` / `glr` | push / pull / pull with rebase                   |
| `gsy`               | pull with rebase then push only if ahead         |
| `gs` / `gsp`        | stash / stash pop                                |
| `gd` / `gdh`        | diff / diff against head                         |
| `gu`                | unstage everything                               |
| `guc`               | undo the last commit and keep the changes        |

You can also open gitui on the current repo from Helix!
