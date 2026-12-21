# Using Flurry

Every keybind is on the [keybinds page](/keybinds#menus), where you can try and practice them! Here's the special behavior that you may want to inform yourself of.

Every widget/flurry window you open works the same way, so everything is consistent! It opens on the focused monitor, and you can do everything in it from your keyboard. Rows in lists are numbered so you can pick one without moving to it!

## Launcher

Type to search apps and tmux sessions. Sessions show as `tmux: name` for local ones and `host: name` for `tmuxHosts`!

![Searching apps in the launcher](launcher.avif) ![Launcher showing local and remote tmux sessions](tmux.avif)

While focus mode is on, apps in `focusBlocked` only open by starting a break for that app (see [Focus mode](#focus-mode)).

![A blocked app in the launcher during focus mode](cannot-open.avif)

## Clipboard

![Clipboard history with image and video thumbnails](clipboard.avif) ![Compressing a video from the clipboard](compress.avif)

- Type to search your history and copy an entry back, or [swap back to the second newest one](/keybinds#clipboard) without looking for it!
- Images can be edited in swappy or opened in the image viewer (gthumb)
- Videos can be compressed to a target size. The result is copied and you can see the status as a green progress bar at the bottom of your screen! This is very, very useful for Discord compression or for sites with upload limits.
- Any file can be shown in the file manager

Know that in Streaming mode, your entries will become less helpful/obfuscated for privacy. It also is only kept for 24 hours and password clipboard manager copies are not saved

## Passwords

Just type to start searching. Selecting something will copy the login, which includes the password and the user from a `login:`, `username:`, `user:` or `email:` second line, and any other second line is never copied, since it may be a secret.

![Searching the pass store](passwords.avif)

### Save a password

The password field can [generate](/keybinds#pass-save) a random password for you and copy it to your clipboard (the outline turns blue if you do this, meaning it's a securely generated password)

![Saving a new password with a generated one](pass-entry.avif)

If you are overwriting a password the text turns orange and you have to confirm it!

## Status menu

![Status menu](quicksettings.avif) ![Playing through two outputs at once](multiselect.avif)

- Scroll over the media area to change the player's volume, anywhere else on the card for system volume!
- For sink/audio output, you can play through only one output, or [add and remove outputs](/keybinds#status) from the combined output! This is a neat feature which allows you to play on two or more devices at once (needs [system setup](/docs/flurry/building-with-flurry#combined-output); Borealis' [`bluetooth-audio`](/docs/borealis/bluetooth-audio) does it for you).

### Calendar

![Calendar](calendar.avif)

### Bluetooth

![Bluetooth menu](bluetooth.avif)

- Connecting audio switches output to it automagically!
- The adapter is off by default, so you need to [turn it on](/keybinds#bluetooth) first
- You can reorder and forget known devices

### Wi-Fi

![Wi-Fi menu](wifi.avif)

- You can [toggle the VPN](/keybinds#wifi) from here too
- On a wired connection the menu just shows an ethernet icon (even if you are using USB tethering)

## Music

Flurry plays music through MPD and can control any other player like Spotify or a browser over MPRIS!

- The status menu's media card shows the MPD song, or the other player's track while MPD is paused
- The media card takes the playlist's color
- MPD has [its own volume](/keybinds#media), which you can see faintly as the bar on the mpd widget

![Volume popup](osd.avif)

## Power menu

The screen will dim because there is no power widget, so learn [its keys](/keybinds#power)! Suspend and hibernate and display off also lock.

## Lock screen

Type the password or touch the fingerprint reader, there is no other feedback than the changing color of the time. You can also suspend, hibernate, shut down or turn the display off [from the lock screen](/keybinds#lock).

![Lock screen](lockscreen.avif) ![Wrong password: the clock turns red](lockscreen-failed.avif)

## Screenshot and color picker

During a screenshot or color picker, the screen freezes. Select a region or take the whole monitor for a screenshot. For the color picker, just click anywhere. Everything will go to your clipboard automagically!

## Recorder

- It records the focused monitor. Recordings go to `~/Videos/Captures` and it copies to your clipboard automatically!
- It can also save the last 30 seconds from the always-on replay buffer to `~/Videos/Clips` and copies to your clipboard
- You can toggle the microphone (the icon changes!)

![Recorder menu](record.avif)

Needs gpu-screen-recorder for all these features

## Notifications

You can close the oldest notification or use its actions [from anywhere](/keybinds#desktop)!

![Notifications with actions](notifications.avif) ![Low disk space and battery reminders](reminders.avif)

Streaming mode and focus mode hold back other apps' notifications but Flurry's own (like battery notifications) and critical ones will still show.
The ones during Streaming mode or focus mode will reappear when the mode ends!

## Sideview

A web panel at the side of your screen, see [Sideview](/docs/flurry/sideview).

![Sideview docked at the side](small-sideview.avif)

## Focus mode

![Typing a focus task](focus-task.avif)

Just type what you want to focus on. It'll move to the top of your screen, make everything grayscale (for less eye stimulation) and stop app notifications and put a timer on your distracting apps.

![Focus mode: grayscale with the task pinned on top](focus-mode.avif "wide")

You will need to [start a break](/keybinds#launcher) to open a blocked app. There is a 10 s wait timer, then the app will stay open for 5 minutes and will close after a 15s warning.

## Toggles

- Dark/light theme
- Dim the screen to 40% past your minimum brightness so you can work in the dark
- Random wallpaper from `wallpaperDir` :D
- Streaming mode which stops notifications & hides clipboard previews and the Wi-Fi network list

They all have [a keybind](/keybinds#desktop)!

![Status menu in Streaming mode](streaming-status.avif) ![Wi-Fi list hidden in Streaming mode](streaming-wifi.avif)

## Pinentry

If you see a lock icon, just enter your gpg password.

![Unlocking the pass store with pinentry](unlock.avif)
