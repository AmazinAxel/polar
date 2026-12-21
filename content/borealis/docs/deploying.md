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

## nsp

`nsp` is like `nix-shell -p` except it runs on a build host and is faster! It temporarily installs a program.

```fish
nsp ripgrep -c rg TODO
```

Or you can just run `nsp <app>` to enter a shell with that program!
