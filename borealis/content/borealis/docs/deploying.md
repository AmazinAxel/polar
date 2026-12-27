# Deploying

`nde` deploys one or more hosts from your flake, it's more optimized and efficient as compared to `nixos-rebuild`.

```fish
nde [-a] [-s] [-r] [-u] [-n] [hosts...]
```

With no hosts it deploys the one that you are on!

| Flags |                                                                           |
| ----- | ------------------------------------------------------------------------- |
| `-a`  | every host in [`borealis.deploy`](/docs/borealis/options#borealis-deploy) |
| `-s`  | switch                                                                    |
| `-r`  | reboot                                                                    |
| `-n`  | never reboot                                                              |
| `-u`  | Pull flake & update inputs first                                          |

If you don't declare `-s` or `-r` it will just use the `borealis.deploy` option for that host.

Hosts that are offline or already up to date are skipped! If a deploy gets cut off halfway, just run `nde` again and it will finish it.

## nsp

`nsp` is like `nix-shell -p` except it runs on a build host and is faster! It temporarily installs a program.

```fish
nsp ripgrep -c rg TODO
```

Or you can just run `nsp <app>` to enter a shell with that program!

If your build host had to build it itself (so it's not from the official NixOS cache) it will ask you before running it.
