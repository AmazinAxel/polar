# Sideview

Sideview is a web panel at the side of your screen! You can configure 3 pages to point at any URL you want!!

![Sideview open next to a window](full-sideview.avif "wide")

```nix
programs.flurry.settings.sideview = {
  plan = "https://example.com/plan";
  notes = "https://example.com/notes";
};
```

Borealis binds `plan`, `assistant` and `custom`. Press the same [keybind](/keybinds#sideview) again to hide it!

Pages run in a sandbox: they can reach the public internet and the pages you configured, but nothing else on your home network!

## Assistant

The built-in `assistant` page is a simple chat view with Claude with Markdown and math rendering so it's very useful for tutor help with academic tasks! It uses your Claude Code login or a token saved in `~/.config/flurry-sideview/claude-token`, you also need to have Claude Code installed.
