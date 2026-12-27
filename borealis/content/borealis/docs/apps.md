# Apps

Apps are opt-in modules which installs it, configures it, and persists it across reboots!

```nix
modules = [
  borealis.nixosModules.desktop
  borealis.nixosModules.discord
  borealis.nixosModules.mesh
];
```

Graphical configs or apps on headless hosts are skipped!

## Included with desktop profile:

`yazi`, [`tmux`](/docs/borealis/tmux), [`gitui`](/docs/borealis/gitui), `Helix`, [`Zen`](/docs/borealis/zen), `GNOME Text Editor`

## Desktop apps that you can add:

| Module                                                        |                              |
| ------------------------------------------------------------- | ---------------------------- |
| [`aseprite`](/docs/borealis/desktop-apps#aseprite)            | pixel art editor             |
| [`discord`](/docs/borealis/desktop-apps#discord)              | Discord                      |
| [`flashprint`](/docs/borealis/desktop-apps#flashprint)        | FlashForge 3D printer slicer |
| [`kicad`](/docs/borealis/desktop-apps#kicad)                  | PCB design                   |
| [`libreoffice`](/docs/borealis/desktop-apps#libreoffice)      | office suite                 |
| [`libresprite`](/docs/borealis/desktop-apps#libresprite)      | free pixel art editor        |
| [`prismlauncher`](/docs/borealis/desktop-apps#prism-launcher) | Minecraft launcher           |
| [`spicetify`](/docs/borealis/desktop-apps#spotify-spicetify)  | themed Spotify               |
| [`thunderbird`](/docs/borealis/desktop-apps#thunderbird)      | mail client                  |
| [`vscode`](/docs/borealis/desktop-apps#vs-code)               | VS Code                      |
| [`valent`](/docs/borealis/valent)                             | KDE Connect                  |

## Contained apps

Apps that open files or run code from strangers are contained! They can't see your keys, your projects, or any other app's data, only their own settings and these folders:

| App                      | Can use                | Can only look at                    |
| ------------------------ | ---------------------- | ----------------------------------- |
| Aseprite & LibreSprite   | Pictures, Downloads    | (these don't get internet either!)  |
| Discord                  | Downloads              | Pictures, Videos                    |
| FlashPrint               | Downloads              |                                     |
| KiCad                    | Documents, Downloads   |                                     |
| LibreOffice              | Documents, Downloads   | Pictures                            |
| Prism Launcher           | Downloads              |                                     |
| Spotify                  |                        | Music                               |
| Thunderbird              | Downloads              | Documents, Pictures, Videos         |

gThumb (the image viewer) is contained too! If an app needs more folders, add them to [`borealis.appFolders`](/docs/borealis/options#borealis-appfolders). Files you open from yazi work from anywhere (except in Discord, Prism Launcher & Spotify), they're just read-only outside of these folders.

## System

| Module                                                             |                                                                   |
| ------------------------------------------------------------------ | ----------------------------------------------------------------- |
| [`mesh`](/docs/borealis/mesh)                                      | WireGuard network between your hosts and phones with a VPN        |
| [`pass-sync`](/docs/borealis/pass-sync)                            | safe sync for your password store                                 |
| [`wallpaper-optimize`](/docs/borealis/wallpaper-optimize)          | makes wallpapers load faster                                      |
| [`bluetooth-audio`](/docs/borealis/bluetooth-audio)                | earbuds without stray input events and allows two outputs at once |
| [`printing`](/docs/borealis/printing)                              | printing over CUPS                                                |
| [`m`](/docs/borealis/m)                                            | small system monitor                                              |
| [`bun`](/docs/borealis/desktop-apps#bun)                           | Bun runtime                                                       |
| [`skript`](/docs/borealis/desktop-apps#skript)                     | Skript highlighting in Helix                                      |
| [`dns-strict`](/docs/borealis/desktop-apps#dns-strict)             | encrypted DNS with no fallback for server security               |
| [`playit`](/docs/borealis/desktop-apps#playit)                     | playit.gg tunnel agent!                                           |
| [`xfs-slim`](/docs/borealis/desktop-apps#xfs-slim)                 | XFS drive support                                                 |
| [`server-hardening`](/docs/borealis/desktop-apps#server-hardening) | extra hardening for public servers                                |

## Claude

| Module                                                       |                                                                                         |
| ------------------------------------------------------------ | --------------------------------------------------------------------------------------- |
| [`claude`](/docs/borealis/claude)                            | Claude Code (highly token and UX optimized!!)                                           |
| [`claude-caps`](/docs/borealis/claude#caps-lock-claude-caps-for-long-horizon-sessions) | Caps lock as the Claude button and uses its LED for sessions/instances waiting for you! |
