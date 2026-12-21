# Using Flurry

You can mostly reference the keybinds at <https://amazinaxel.com/borealis> but there's some special behavior here that you may want to inform yourself of!

Every widget/flurry window you open works the same way, so everything is consistent! It opens on the focused monitor, Esc closes it, Tab and the arrow keys (or vim keybinds H J K L) move focus and Enter activates something. Rows in lists are numbered, so a digit (Shift + digit in search windows) picks a row without moving to it!

## Launcher (Mod + Space)

Type to search apps and tmux sessions. Sessions show as `tmux: name` for local ones and `host: name` for `tmuxHosts`! Enter opens the selected row (↑ ↓ or Ctrl + K or J move), Shift + 1–9 uses that row!

![Searching apps in the launcher](launcher.avif) ![Launcher showing local and remote tmux sessions](tmux.avif)

While focus mode is on, apps in `focusBlocked` have to be opened with Shift + Enter to start a break for that app (see [Focus mode](#focus-mode-mod-t)).

![A blocked app in the launcher during focus mode](cannot-open.avif)

## Clipboard (Mod + V)

![Clipboard history with image and video thumbnails](clipboard.avif) ![Compressing a video from the clipboard](compress.avif)

- Type to search, Enter copies the selected entry back, Shift + 1–9 copies that row. (this is consistent everywhere!!)
- Ctrl + C copies the second newest entry, the quick way to swap back to what you had before!
- On an image: Ctrl + E edits it in swappy, Ctrl + G opens it in the image viewer (gthumb)
- On a video: Ctrl + M compresses it (Tab picks the target size, Enter starts, you can also use shift+tab to go back) the result is copied and you can see the status as a green progress bar at the bottom of your screen! This is very, very useful for Discord compression or for sites with upload limits.
- Ctrl + N shows the file in the file manager
- Ctrl + Shift + W wipes the whole history!

Know that in Streaming mode, your entries will become less helpful/obfuscated for privacy. It also is only kept for 24 hours and password clipboard manager copies are not saved

## Passwords (Mod + P)

Just type to start searching. Selecting something will copy the login, which includes the password and the user from a `login:`, `username:`, `user:` or `email:` second line, and any other second line is never copied, since it may be a secret.

![Searching the pass store](passwords.avif)

### Save a password (Ctrl + Mod + P)

Press enter or tab to switch between fields, and press tab in the password field to generate a random password and copy it to your clipboard (the outline turns blue if you do this, meaning it's a securely generated password)

![Saving a new password with a generated one](pass-entry.avif)

If you are overwriting a password the text turns orange and you have to press enter to confirm!

## Status menu (Mod + Z)

![Status menu](quicksettings.avif) ![Playing through two outputs at once](multiselect.avif)

- Scroll over the media area to change the player's volume, anywhere else on the card for system volume!
- For sink/audio output, press Enter (or its digit) to play through only that output. Press Shift + Enter (or Shift + digit) to add or remove an output from the combined output! This is a neat feature which allows you to play on two or more devices at once (needs [system setup](/docs/flurry/building-with-flurry#combined-output); Borealis' [`bluetooth-audio`](/docs/borealis/bluetooth-audio) does it for you).

Mod + X closes any menu!

### Calendar (Ctrl + Mod + C)

← → (H L) change month, Ctrl + ← → change year, T jumps back to today!

![Calendar](calendar.avif)

### Bluetooth (Ctrl + Mod + Z)

![Bluetooth menu](bluetooth.avif)

- Enter or use a digit to connect or disconnect. Connecting audio switches output to it automagically!
- R starts or stops a scan, Q turns the adapter on or off (by default it will be off, so you need to press Q to turn it on)
- Shift + ↑ ↓ (K J) reorders known devices.
- Backspace forgets the focused device or if during a pairing confirmation it rejects the request

### Wi-Fi (Ctrl + Mod + X)

![Wi-Fi menu](wifi.avif)

- Enter or a digit joins a network
- R rescans, Q turns Wi-Fi on or off, V toggles the VPN
- Backspace forgets the focused known network
- On a wired connection the menu just shows an ethernet icon (even if you are using USB tethering)

## Music

Flurry plays music through MPD and can control any other player like Spotify or a browser over MPRIS!

- The status menu's media card shows the MPD song, or the other player's track while MPD is paused
- The media card takes the playlist's color
- Shift + volume keys change MPD's volume, which you can see faintly as the bar on the mpd widget

![Volume popup](osd.avif)

## Power menu (Mod + Shift + S or the power key)

The screen will dim because there is no power widget. Q for shut down (quit), R restart, S suspend, H hibernate, L lock, D turns the display off. Suspend and hibernate and display off also lock.

## Lock screen

Type the password and press Enter, or touch the fingerprint reader, there is no other feedback than the changing color of the time. Inside this menu you can also press Ctrl + S / H / Q to suspend, hibernate or shut down from the lock screen or Ctrl + D to turn the display off.
Ctrl + C also clears the field if you mistyped your password.

![Lock screen](lockscreen.avif) ![Wrong password: the clock turns red](lockscreen-failed.avif)

## Screenshot (Print) and color picker (Mod + Y)

During a screenshot or color picker, the screen freezes. Drag to select a region for a screenshot or click (or press Space) to take the whole monitor. For the color picker, just click anywhere. You can press Esc or another mouse button to cancel out of the frozen state. Everything will go to your clipboard automagically!

## Recorder (Mod + Shift + R)

- Space starts recording the focused monitor and Mod + Shift + R again stops it. Recordings go to `~/Videos/Captures` and it copies to your clipboard automatically!
- C saves the last 30 seconds from the always-on replay buffer to `~/Videos/Clips` and copies to your clipboard
- R toggles the microphone (the icon changes!)

![Recorder menu](record.avif)

Needs gpu-screen-recorder for all these features

## Notifications

Press Mod+C to close the oldest notification. Use Mod+M to use the first action, or ctrl+mod+M for the second or shift+mod+M for the third!

![Notifications with actions](notifications.avif) ![Low disk space and battery reminders](reminders.avif)

Streaming mode and focus mode hold back other apps' notifications but Flurry's own (like battery notifications) and critical ones will still show.
The ones during Streaming mode or focus mode will reappear when the mode ends!

## Sideview (Ctrl + Mod + Q / W / E)

Ctrl + Mod + Tab hides any side view or reopens the last page.

Mod + A moves keyboard focus in and out

Mod + G toggles its width which makes it skinny or large and Ctrl + Mod + R kills the sideview.

![Sideview docked at the side](small-sideview.avif)

## Focus mode (Mod + T)

![Typing a focus task](focus-task.avif)

Just type what you want to focus on. It'll move to the top of your screen, make everything grayscale (for less eye stimulation) and stop app notifications and put a timer on your distracting apps.

![Focus mode: grayscale with the task pinned on top](focus-mode.avif "wide")

You will need to press Shift + Enter on a blocked app to start a break. There is a 10 s wait timer, then the app will stay open for 5 minutes and will close after a 15s warning.

You can press Mod + Esc to cancel a break timer, and press mod+t to close out of focus mode.

## Toggles

| Keys    | Does                                                                                           |
| ------- | ---------------------------------------------------------------------------------------------- |
| Mod + B | Dark/light theme                                                                               |
| Mod + O | Dim the screen to 40% past your minimum brightness so you can work in the dark                 |
| Mod + I | Random wallpaper from `wallpaperDir` :D                                                        |
| Mod + S | Streaming mode which stops notifications & hides clipboard previews and the Wi-Fi network list |

![Status menu in Streaming mode](streaming-status.avif) ![Wi-Fi list hidden in Streaming mode](streaming-wifi.avif)

## Pinentry

If you see a lock icon, just enter your gpg password or press escape to exit.

![Unlocking the pass store with pinentry](unlock.avif)
