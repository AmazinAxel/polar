# wallpaper-optimize

Converts wallpapers into the format Flurry loads fastest, so changing wallpaper (**Mod + I**) is instant.

```fish
wallpaper-optimize ~/Wallpapers/*
```

Each image is rewritten in place as a JPEG just large enough to cover a 1920x1080 screen. Images are never scaled up. A PNG or WebP is replaced by a `.jpg` of the same name (skipped if that file already exists).

Only JPEG, PNG and WebP files are read; anything else is skipped.
