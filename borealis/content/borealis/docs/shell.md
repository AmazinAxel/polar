# Shell & terminal

If you're coming from a distro or operating system that isn't as terminal-centric, you'll need to adjust!!

`fish` is the shell for Borealis! Foot is the desktop terminal. We use [tmux](/docs/borealis/tmux) for organized terminal use.

Below are aliases in Fish that you should get to know! They are suuuuper useful:

## Projects

| Alias                               |                                       |
| ----------------------------------- | ------------------------------------- |
| `cdp [project]`                     | cd into `~/Projects/<project>`        |
| `h [project]`                       | Helix there   |
| `g [project]`                       | [gitui](/docs/borealis/gitui) there   |
| `c` / `cr` / `cq` / `cqr [project]` | [Claude](/docs/borealis/claude) there |

If you don't specify a project it will just use either your current directory or the Projects directory.

## Nix

| Alias                    |                                                              |
| ------------------------ | ------------------------------------------------------------ |
| `n`                      | `nix` (use it for other commands these aliases don't provide!) |
| `nb`                     | `nix build`                                                  |
| `nd`                     | `nix develop`                                                |
| `nfu`                    | `nix flake update` (with your `gh` login if you have one, so GitHub doesn't rate limit you) |
| `nfc`                    | `nix flake check`                                            |
| `nsp pkg... -c cmd args` | See ([deploying#nsp](/docs/borealis/deploying#nsp))        |
| `nde [flags] [host...]`  | See ([deploying](/docs/borealis/deploying))                |

## System

| Alias                           | Does                                                                              |
| ------------------------------- | --------------------------------------------------------------------------------- |
| `fetch`                         | System summary/fetch script (we don't use Neofetch) (you probably don't need this) |
| `m`                             | [System monitor](/docs/borealis/m)                                                |
| `t [name]` / `tk name`          | Attach or create / kill a tmux session                                            |
| `sudo persist-prune`            | List what in `/persist` nothing uses anymore so you can clean up your system!     |
| `dns-portal` / `dns-portal off` | Relax strict DNS-over-TLS for 15 minutes so a captive portal loads                |
| `mesh-*`                        | Mesh management, see [mesh](/docs/borealis/mesh)                                  |
