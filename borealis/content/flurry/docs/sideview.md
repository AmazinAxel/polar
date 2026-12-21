# Sideview

Sideview is a web panel docked at the side of the screen. Each page has a name and a key; it starts the first time you open it. You can configure 3 pages to point at any URL you want!

![Sideview open next to a window](full-sideview.avif "wide")

```nix
programs.flurry.settings.sideview = {
  plan = "https://example.com/plan";
  notes = "https://example.com/notes";
};
```

Borealis binds `plan` (**Ctrl + Mod + Q**), `assistant` (**Ctrl + Mod + W**) and `custom` (**Ctrl + Mod + E**)!

| Keys (Borealis)  | Action                        |
| ---------------- | ----------------------------- |
| Ctrl + Mod + Tab | Hide or reopen the last page  |
| Mod + A          | Move keyboard focus in or out |
| Mod + G          | Toggle width                  |
| Ctrl + Mod + R   | Close                         |

## Assistant

The built-in `assistant` page is a simple chat view with Claude with Markdown and math rendering so it's very useful for tutor help with academic tasks! It uses your Claude Code login or a token saved in `~/.config/flurry-sideview/claude-token`, you also need to have Claude Code installed.
