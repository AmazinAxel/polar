# Building with Flurry (agents only)

> **This file is meant for an agent to read so you can make your own flake using Flurry shell without Borealis. This page is not intended for humans!!!**

## Installation

Borealis desktops come with Flurry set up; skip to [Using Flurry](/docs/flurry/menus).

On another sway setup, add Flurry's home-manager module:

```nix
inputs.flurry.url = "github:AmazinAxel/flurry";

home-manager.users.me = {
  imports = [ flurry.homeManagerModules.default ];
  programs.flurry.enable = true;
};
```

Flurry starts with your sway session and restarts on its own if it ever stops. It has no command line tool: you bind sway keys to Flurry commands (`bindsym Mod4+space nop flurry toggle launcher`). See [Keybinds](/docs/flurry/keybinds) for the list.

Flurry has no global keybinds of its own. Sway sends commands as `nop flurry <cmd> [arg]`, and each window handles its own keys while open. [Borealis](/docs/borealis/keybinds) sets default bindings. For what each window does, see [Using Flurry](/docs/flurry/menus).

## Commands

Bind these in sway, e.g. `bindsym Mod4+space nop flurry toggle launcher`.

| Command                                                                            | Action                                                                                  |
| ---------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| `toggle <window>`                                                                  | Toggle a window: `launcher`, `clipboard`, `pass`, `passSave`, `powermenu`, `recordMenu` |
| `toggleStatus` / `toggleCalendar` / `toggleBluetooth` / `toggleWifi`               | Toggle a menu                                                                           |
| `closeMenu`                                                                        | Close the open menu                                                                     |
| `terminal [arg]`                                                                   | Open the terminal                                                                       |
| `workspace + \| - \| move+ \| move-`                                               | Next/previous workspace (1–9), or move the window there                                 |
| `volume up \| down \| mute`                                                        | System volume                                                                           |
| `brightness up \| down`                                                            | Brightness                                                                              |
| `media next \| prev \| toggle \| nextPlaylist \| prevPlaylist \| volUp \| volDown` | MPD                                                                                     |
| `mpris toggle \| next \| prev`                                                     | MPRIS player                                                                            |
| `screenshot`                                                                       | Screenshot                                                                              |
| `colorPicker`                                                                      | Color picker                                                                            |
| `record`                                                                           | Recorder menu, or stop recording                                                        |
| `lock`                                                                             | Lock the screen                                                                         |
| `hideNotif`                                                                        | Close the oldest notification                                                           |
| `invokeOldestNotif [n]`                                                            | Run action `n` (0-based) of the oldest notification                                     |
| `sideview <page>`                                                                  | Show a sideview page                                                                    |
| `toggleSideview` / `hideSideview` / `closeSideview`                                | Hide or reopen / hide / destroy sideview                                                |
| `toggleSideviewFocus` / `toggleSideviewSize`                                       | Sideview focus / size                                                                   |
| `randomWallpaper`                                                                  | Random wallpaper                                                                        |
| `theme`                                                                            | Toggle dark/light                                                                       |
| `dim`                                                                              | Toggle dim                                                                              |
| `toggleStreamingMode`                                                              | Toggle streaming mode                                                                   |
| `toggleFocus` / `cancelBreak`                                                      | Focus mode / cancel break                                                               |

While locked, only `lock`, `media`, `mpris`, `brightness`, `volume` and `dim` work.

## Every window

| Keys              | Action              |
| ----------------- | ------------------- |
| Esc               | Close               |
| Tab / Shift + Tab | Next/previous field |
| ←↓↑→ / H J K L    | Move focus (wraps)  |
| Enter             | Activate            |

## Launcher and passwords

| Keys                              | Action                                                 |
| --------------------------------- | ------------------------------------------------------ |
| Type                              | Search                                                 |
| ↑ ↓ / Ctrl + K J                  | Move selection                                         |
| Enter                             | Open / copy login                                      |
| Ctrl + 1–9                        | Open that row                                          |
| Shift + Enter, Ctrl + Shift + 1–9 | Launcher: open a focus-blocked app by starting a break |

## Save a password

| Keys                 | Action                                                    |
| -------------------- | --------------------------------------------------------- |
| Enter                | Next field; saves from the password field                 |
| Tab (password field) | Generate a 20-character password and copy it              |
| Enter again          | Overwrite an existing entry (its name turns orange first) |

## Clipboard

| Keys                 | Action                                                      |
| -------------------- | ----------------------------------------------------------- |
| Type                 | Search                                                      |
| ↑ ↓ / Ctrl + K J     | Move selection                                              |
| Enter / Ctrl + Enter | Copy selected                                               |
| Ctrl + ↑ ↓           | Move selection                                              |
| Ctrl + 1–9           | Copy that row                                               |
| Ctrl + C             | Copy the 2nd most recent entry                              |
| Ctrl + E             | Edit image (swappy)                                         |
| Ctrl + G             | Open in image viewer                                        |
| Ctrl + M             | Compress video (Tab / Shift + Tab picks size, Enter starts) |
| Ctrl + N             | Show in file manager                                        |
| Ctrl + Shift + W     | Wipe history                                                |

## Status menus

| Keys                       | Action                                                                    |
| -------------------------- | ------------------------------------------------------------------------- |
| 1–9                        | Activate that row                                                         |
| Enter / Space              | Activate the focused row                                                  |
| Enter                      | Status: use only this audio output                                        |
| Shift + Enter, Shift + 1–9 | Status: add/remove output from the combined output                        |
| Q                          | Bluetooth / Wi-Fi: power on/off                                           |
| R                          | Bluetooth: scan or stop. Wi-Fi: rescan                                    |
| V                          | Wi-Fi: toggle VPN                                                         |
| Backspace                  | Forget the focused device or network; Bluetooth: reject a pairing request |
| Esc                        | Wi-Fi: close the password field                                           |
| Scroll                     | Status: over the media card, player volume; elsewhere, system volume      |
| Shift + ↑ ↓ / K J          | Bluetooth: reorder known devices                                          |
| ← → / H L                  | Calendar: previous/next month (Ctrl: year)                                |
| T                          | Calendar: today                                                           |

## Power menu

| Key | Action                        |
| --- | ----------------------------- |
| Q   | Shut down                     |
| R   | Restart                       |
| S   | Lock and suspend              |
| H   | Lock and hibernate            |
| L   | Lock                          |
| D   | Lock and turn the display off |

## Recorder

| Key   | Action                  |
| ----- | ----------------------- |
| Space | Start recording         |
| C     | Save the last 30 s clip |
| R     | Toggle microphone       |

## Screenshot and color picker

| Input                    | Action                    |
| ------------------------ | ------------------------- |
| Drag                     | Capture a region          |
| Click / Space            | Capture the whole monitor |
| Esc / other mouse button | Cancel                    |

## Lock screen

| Keys     | Action                      |
| -------- | --------------------------- |
| Enter    | Unlock                      |
| Ctrl + S | Suspend                     |
| Ctrl + H | Hibernate                   |
| Ctrl + Q | Shut down                   |
| Ctrl + D | Display off (any key wakes) |
| Ctrl + C | Clear input                 |

## Sideview

| Keys     | Action          |
| -------- | --------------- |
| Ctrl + R | Reload the page |
| Ctrl + V | Paste           |

## Pinentry

| Keys  | Action              |
| ----- | ------------------- |
| Enter | Submit (or confirm) |
| Esc   | Cancel              |

## Text fields

| Keys                        | Action                                                 |
| --------------------------- | ------------------------------------------------------ |
| Ctrl + A                    | Select all                                             |
| Ctrl + C / X / V            | Copy / cut / paste (no copy or cut in password fields) |
| Ctrl + Backspace / Delete   | Delete a word                                          |
| Home / End, ← →, Ctrl + ← → | Move: line ends, character, word (Shift selects)       |

# Settings

Flurry is configured in Nix under `programs.flurry.settings`; there are no config files to edit. Changes apply on your next rebuild. Anything you leave unset uses the default below.

```nix
programs.flurry.settings = {
  sideview.plan = "https://example.com";
  terminal.command = [ "foot" ];
  nightLight = { dark = 3000; light = 6500; };
};
```

Commands are lists: the program, then its arguments.

## Apps

| Option         | Default                                  | Description                                                                                                             |
| -------------- | ---------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `terminal`     | `{ command = [ "xdg-terminal-exec" ]; }` | The terminal. See below.                                                                                                |
| `fileManager`  | `[ "xdg-open" ]`                         | Opens a folder (the path is added at the end)                                                                           |
| `imageViewer`  | `[ "xdg-open" ]`                         | Opens an image (the path is added at the end)                                                                           |
| `focusBlocked` | `[ "discord" ]`                          | Apps that only open during a [focus break](/docs/flurry/menus#focus-mode-mod-t), matched by part of their launcher name |
| `tmuxHosts`    | `[ ]`                                    | ssh hosts whose tmux sessions the launcher lists. Needs ssh to work without a password prompt                           |

`terminal` has three parts:

```nix
terminal = {
  command = [ "footclient" ];                       # the terminal
  floating = [ "footclient" "--app-id" "foot-float" ];  # used instead when the workspace already has other windows
  tiledWith = [ "foot" ];                           # windows that don't count as "other windows"
};
```

## Look

| Option         | Default                               | Description                                                                                     |
| -------------- | ------------------------------------- | ----------------------------------------------------------------------------------------------- |
| `wallpaperDir` | `"Wallpapers"`                        | Where random wallpapers come from; relative to your home folder                                 |
| `theme`        | `false`                               | Dark/light switching, see below. `false` turns it off                                           |
| `nightLight`   | `{ dark = 3500; light = 6500; }`      | Screen color temperature in Kelvin for each theme; `false` leaves it alone                      |
| `fonts`        | Iosevka Nerd Font, Noto Emoji, DejaVu | Font packages used for characters Flurry's own font lacks. Setting it replaces the default list |

`theme` switches GTK themes and tells other apps (like the foot terminal) to follow:

```nix
theme = {
  dark = "Graphite-Dark";
  light = "Graphite-Light";
  dir = "${pkgs.graphite-gtk-theme}/share/themes";  # folder holding both themes
  signalUnits = [ "foot.service" ];                 # user services told to switch
};
```

## Devices and media

| Option           | Default | Description                                                                  |
| ---------------- | ------- | ---------------------------------------------------------------------------- |
| `bluetoothNames` | `{ }`   | Rename Bluetooth devices: advertised name → shown name                       |
| `soundNames`     | `{ }`   | Rename audio outputs: device name → shown name                               |
| `playlists`      | `[ ]`   | MPD playlists in cycle order, see below                                      |
| `mpdCrossfade`   | `0`     | Crossfade seconds set when music first plays; `0` leaves MPD's setting alone |
| `wiredWifiOff`   | `true`  | Turn Wi-Fi off when Ethernet or USB tethering connects (it stays off after)  |
| `vpn`            | `false` | The Wi-Fi menu's VPN toggle, see below                                       |

Each playlist is a folder in your music directory, with a color for the status menu's media card (`red`, `yellow`, `purple`, `blue1` to `blue4`):

```nix
playlists = [ { name = "chill"; color = "blue1"; } { name = "rock"; color = "red"; } ];
```

`vpn` names a system service that keeps the VPN up while it runs, and the network interface that exists while it's on. Your user must be allowed to start and stop the service. Borealis sets this for you with the [mesh](/docs/borealis/mesh).

```nix
vpn = { unit = "wg-exit.service"; interface = "wgx"; };
```

## Privacy and notifications

| Option                | Default                                  | Description                                                                      |
| --------------------- | ---------------------------------------- | -------------------------------------------------------------------------------- |
| `clipboardExclude`    | KeePassXC, 1Password, Bitwarden, Secrets | Apps whose copies the clipboard history never records (sway app ID or X11 class) |
| `notificationFilters` | `[ ]`                                    | Notifications whose text starts with one of these are dropped                    |
| `passSyncCommand`     | `[ "pass-sync" ]`                        | Runs after you save a password, if installed                                     |
| `syncCommand`         | `[ ]`                                    | What the weekly "Sync" reminder runs; empty turns the reminder off               |

## Sideview

| Option     | Default | Description                                                                     |
| ---------- | ------- | ------------------------------------------------------------------------------- |
| `sideview` | `{ }`   | Page name → URL. `assistant` is built in. See [Sideview](/docs/flurry/sideview) |

# System setup

Borealis does all of this already, but for another NixOS setup, a few things go in your system config.

## Unlocking

```nix
security.pam.services.flurry-auth = {};
```

Required for the lock screen to accept your password. For fingerprint unlock, also set `services.fprintd.enable = true;`.

## Brightness and mute LED

Brightness works out of the box. To make it a little faster, and to have the mute key's LED follow the mute state, give your user write access with udev rules:

```nix
services.udev.extraRules = ''
  ACTION=="add", SUBSYSTEM=="backlight", RUN+="${pkgs.coreutils}/bin/chgrp video /sys/class/backlight/%k/brightness", RUN+="${pkgs.coreutils}/bin/chmod g+w /sys/class/backlight/%k/brightness"
  ACTION=="add", SUBSYSTEM=="leds", KERNEL=="hda::mute", ATTR{trigger}="none", RUN+="${pkgs.coreutils}/bin/chgrp audio /sys/class/leds/%k/brightness", RUN+="${pkgs.coreutils}/bin/chmod g+w /sys/class/leds/%k/brightness"
'';
users.users.me.extraGroups = [ "video" "audio" ];
```

## Combined output

Playing to two outputs at once (Shift + Enter in the status menu's output list) needs a PipeWire output named `combined-bt-sink`:

```nix
services.pipewire.extraConfig.pipewire."99-combine-bt" = {
  "context.objects" = [{
    factory = "adapter";
    args = {
      "factory.name" = "support.null-audio-sink";
      "node.name" = "combined-bt-sink";
      "node.description" = "Combined";
      "media.class" = "Audio/Sink";
      "audio.position" = [ "FL" "FR" ];
      "monitor.channel-volumes" = true;
    };
  }];
};
```

## Other programs

Flurry uses these if installed:

| Program                      | For                                       |
| ---------------------------- | ----------------------------------------- |
| `gpu-screen-recorder`        | the recorder                              |
| `pass`                       | passwords                                 |
| `claude`                     | the sideview assistant                    |
| `wl-gammarelay-rs` (running) | night light and dimming                   |
| `swappy`                     | editing screenshots                       |
| `xdg-open`                   | the default file manager and image viewer |

Plus whatever programs your [settings](/docs/flurry/settings) name
