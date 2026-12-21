# Profiles

A host HAS to import exactly one profile, which sets a bunch of settings depending on what that machine does!

| Profile    |                                                                     |
| ---------- | ------------------------------------------------------------------- |
| `default`  | Every host has this!!                                               |
| `desktop`  | Graphical workstation that doesn't need mobile features             |
| `laptop`   | desktop + bluetooth + battery                                       |
| `arm`      | aarch64 devices that use an SD card like handhelds or Raspberry Pis |
| `pi`       | headless arm support for a Raspberry Pi                             |
| `headless` | Servers                                                             |

## Desktop

Uses CachyOS kernel and has secure boot support, graphical, and configured with
[yazi](/docs/borealis/yazi), [tmux](/docs/borealis/tmux), [gitui](/docs/borealis/gitui), [Helix](/docs/borealis/helix), [Zen](/docs/borealis/zen) and [GNOME Text Editor](/docs/borealis/gnome-text-editor).

## Laptop

Everything in the desktop profile but with bluetooth, tlp power management [laptop-specific keybinds](/docs/borealis/keybinds#laptop)!

## Arm

For aarch64 devices that boot from an SD card, like handhelds and the Raspberry Pi with a desktop

## Pi

Headless Pi servers that configure the LED, disable bluetooth and configures Wi-Fi

## headless

For servers that have additional hardening, but you can also add [`server-hardening`](/docs/borealis/desktop-apps#server-hardening) for if this exposed to the public internet
