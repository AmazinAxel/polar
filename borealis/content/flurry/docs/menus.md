# Using Flurry

Every widget/flurry window you open works the same way, so everything is consistent! It opens on the focused monitor, and you can do everything in it from your keyboard. Rows in lists are numbered so you can pick one without moving to it!

## Launcher

Type to search apps and tmux sessions. Once there's only one result left it opens by itself, so you don't even need to press Enter! Sessions show as `tmux: name` for local ones and `host: name` for `tmuxHosts`!

![Searching apps in the launcher](launcher.avif) ![Launcher showing local and remote tmux sessions](tmux.avif)

While focus mode is on, apps in `focusBlocked` only open by starting a break for that app (see [Focus mode](#focus-mode)).

![A blocked app in the launcher during focus mode](cannot-open.avif)

## Clipboard

![Clipboard history with image and video thumbnails](clipboard.avif) ![Compressing a video from the clipboard](compress.avif)

- Type to search your history and copy an entry back (it copies by itself once only one is left!), or [swap back to the second newest one](/keybinds#clipboard) without looking for it!
- Images can be edited in swappy or opened in the image viewer (gthumb)
- Videos can be compressed to a target size. The result is copied and you can see the status as a green progress bar at the bottom of your screen! This is very, very useful for Discord compression or for sites with upload limits.
- Any file can be shown in the file manager

While your screen is being [shared or recorded](#privacy), your entries only show what kind of thing they are. Entries are only kept for an hour, locking your screen wipes all of them, and copies from password managers are never saved!

## Passwords

Just type at least 2 letters to start searching. Selecting something will copy the login, which includes the password and the user from a `login:`, `username:`, `user:` or `email:` second line, and any other second line is never copied, since it may be a secret.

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
- Networks without a password say "open", and you have to pick a new one twice to join it so you don't join a sketchy one on accident!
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

Type the password or touch the fingerprint reader, there is no other feedback than the changing color of the time. After 5 wrong passwords you'll have to wait 30 seconds, and it doubles every time after that! You can also suspend, hibernate, shut down or turn the display off [from the lock screen](/keybinds#lock).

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

![Notifications with actions](notifications.avif) ![Downloads and battery reminders](reminders.avif)

Flurry also has a few of its own:

- **Battery** at 20%, 10% and 3%. At 3% you get 10 seconds to find a charger before it goes to sleep!
- **Cleanup** if your Downloads folder is over 100MB. It only checks once every boot so it won't bug you!
- **Sync** every week if you set a `syncCommand`

[Silent mode](#silent-mode), focus mode and [sharing or recording your screen](#privacy) hold back other apps' notifications, but Flurry's own and critical ones will still show. The ones you missed will reappear when it ends!

## Sideview

A web panel at the side of your screen, see [Sideview](/docs/flurry/sideview).

![Sideview docked at the side](small-sideview.avif)

## Focus mode

![Typing a focus task](focus-task.avif)

Just type what you want to focus on. It'll move to the top of your screen, make everything grayscale (for less eye stimulation) and stop app notifications and put a timer on your distracting apps.

![Focus mode: grayscale with the task pinned on top](focus-mode.avif "wide")

You will need to [start a break](/keybinds#launcher) to open a blocked app. There is a 10 s wait timer, then the app will stay open for 5 minutes and will close after a 15s warning.

## Privacy

![Recording indicator in the corner](recording-indicator.avif)

A little red card shows up in the bottom right corner (and in the status menu) whenever something is capturing something! The icon says what it is, like a microphone for audio, or two squares for a shared screen, and one square for a Flurry screen recording. You should know that cameras aren't shown in the shell since most already have their own LED light

While your screen is shared or recorded, your private stuff also hides itself automagically:

- The clipboard only shows what kind of entries you have and NOT the content in them
- The Wi-Fi menu hides your networks
- Notifications are held back until you're done

![Clipboard while recording](recording-clipboard.avif) ![Status menu while recording](recording-status.avif)

![Wi-Fi menu while recording](recording-wifi.avif)

## Silent mode

Holds back notifications and nothing else! You'll see a crossed out bell in the status menu while it's [on](/keybinds#desktop).

![Status menu in Silent mode](silent-status.avif)

## Night dim

If the lowest brightness is still too bright, just press brightness down one more time! It dims the screen to 40% so you can work in the dark.

![Brightness popup with night dim on](night-dim.avif)

## Toggles

- Dark/light theme
- Random wallpaper from `wallpaperDir` :D

## Pinentry

If you see a lock icon, just enter your gpg password.

![Unlocking the pass store with pinentry](unlock.avif)
