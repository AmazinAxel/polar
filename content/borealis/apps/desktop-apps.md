# Desktop apps

## aseprite

## Discord

Plain Discord without the FHS environment (so it's ~530 MB smaller!)

## FlashPrint

## KiCad

## LibreOffice

Includes Writer, Calc, Impress

## Prism Launcher

## Spotify (spicetify)

## Thunderbird

## VS Code

Includes CSV, GitHub Actions, Live Server, Remote SSH & Live Share by default

# Non-apps that you might want

### bun

### skript

Syntax highlighting and indentation for Skript files in [Helix](/docs/borealis/helix)

### dns-strict

Encrypted DNS with no fallback so that if the DNS server can't be reached securely, nothing resolves. Servers get it from the `headless` profile because it's more secure this way! I don't recommend adding it to a laptop since then Wi-Fi login pages aka captive portals would never load. Desktops already use encrypted DNS, with `dns-portal` to get past login pages (see [Shell and terminal](/docs/borealis/shell#system)) if they need it!

### playit

### xfs-slim

### server-hardening

Extra hardening for public servers on shared hardware (like a VPS) for a very minor speed cost, for use in the `headless` profile.
