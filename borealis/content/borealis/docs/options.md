# Options

## borealis.user _(REQUIRED! - text)_

Your login username

## borealis.flake _(text)_

Defaults to `/home/<user>/Projects/flake`, this is where your flake source is locally so [`nde`](/docs/borealis/deploying) can build it

## borealis.deploy

Default `{ }`, this is what `nde` does for each host when you don't give `-s` or `-r`. You can declare `"boot"`, `"switch"` or `"reboot"` and `nde -a` will deploy every single host in this list!

```nix
borealis.deploy = { desktop = "switch"; server = "boot"; pi = "reboot"; };
```

I recommend having lesser capable devices (ones with less than 2 gigs of memory) use either "boot" or "reboot"

## borealis.buildHost _(text)_

Set this to a powerful compute machine in your mesh! It will cache and keep builds very fast. Otherwise it will evaluate and build locally whenever you deploy.

## borealis.buildHostCaches

List of extra cache URLs other than the build host (default `[ ]`)

## borealis.persistKeep

Paths to persist where persist-prune should never delete, so you can store things otherwise not persisted or bind-mounted.

## borealis.sshKeys

The keys in `~/.ssh` to keep across reboots (default `[ "id_ed25519" ]`), each with its `.pub`. Only these and `known_hosts` stay, everything else in `~/.ssh` is gone after a reboot!

## borealis.appFolders

Some [apps are contained](/docs/borealis/apps#contained-apps) and can only see a few of your folders. Use this to give them more:

```nix
borealis.appFolders = { kicad = [ "Projects/board" ]; };
```

Works with `aseprite`, `flashprint`, `kicad`, `libreoffice`, `libresprite` and `thunderbird`.

## borealis.usbGuard

For laptops (default `false`). USB devices that get plugged in while your screen is locked won't work until you unlock it, so nobody can plug in a sketchy USB stick or fake keyboard while you're away! Anything plugged in before you locked keeps working.

## borealis.yaziHosts

SFTP/SSH hosts that yazi can open! `g` + that host key will open that host.

```nix
borealis.yaziHosts = { p = "server"; };
```

## borealis.claudeCaps.sshHosts

In [`claude-caps`](/docs/borealis/claude#caps-lock-claude-caps-for-long-horizon-sessions), if you are running any Claude Code sessions on these hosts this will also turn on your Caps Lock LED on your keyboard. You will need to ensure that each host's sshd has `AllowStreamLocalForwarding` and `StreamLocalBindUnlink` enabled!

## borealis.passSync.signers

List of GPG fingerprints used by [`pass-sync`](/docs/borealis/pass-sync) for additional pass store security.
