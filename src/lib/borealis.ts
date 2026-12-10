// Borealis (NixOS config) keybinds, grouped by where they apply.
// Sources: home-manager/sway/keybinds.nix, apps/tmux.nix, apps/helix.nix, apps/yazi.nix, apps/zen.nix, apps/claude.nix
// Flurry in-menu keys: flurry widgets/*, lib/menuWindow.rs, lib/searchDialog.rs
// A bind is [shown keys, action, keys to light on the board when the shown text isn't a plain chord]
// Claude Code defaults: https://code.claude.com/docs/en/keybindings

export type Bind = [keys: string, action: string, on?: string];
// context: the tab it shows under (the same chord means different things per app)
export type Group = { name: string; context: string; binds: Bind[] };

export const borealis: Group[] = [
	{
		name: 'Sway',
		context: 'Desktop',
		binds: [
			['Super+h j k l / arrows', 'Focus window'],
			['Super+Shift+h j k l / arrows', 'Move window'],
			['Ctrl+Super+h k / l j', 'Previous / next workspace (1-9)'],
			['Ctrl+Super+Shift+h k / l j', 'Move window to previous / next workspace'],
			['Super+Scroll', 'Previous / next workspace'],
			['Ctrl+Super+Scroll', 'Move window to previous / next workspace'],
			['Super+Tab', 'Last workspace'],
			['Super+Q', 'Close window'],
			['Super+F', 'Toggle floating'],
			['F11', 'Toggle fullscreen'],
			['Super+-', 'Send window to the scratchpad'],
			['Super+=', 'Show the scratchpad'],
			['Super+Enter', 'Terminal'],
			['Super+E', 'Zen browser'],
			['Super+N', 'Yazi file manager'],
			['Super+Shift+N', 'Yazi as root'],
			['Print', 'Screenshot'],
			['Super+D', 'Screenshot (laptop, side mouse key)'],
			['Super+R', 'Resize mode'],
			['Resize: h j k l / arrows', 'Resize window', 'h j k l left down up right'],
			['Resize: Enter / Esc', 'Leave resize mode', 'enter esc']
		]
	}, {
		name: 'Flurry',
		context: 'Desktop',
		binds: [
			['Super+Space', 'Launcher'],
			['Super+X', 'Close the menu'],
			['Super+P', 'Passwords'],
			['Ctrl+Super+P', 'Save a password'],
			['Super+V', 'Clipboard history'],
			['Super+Shift+R', 'Recorder'],
			['Super+Y', 'Color picker'],
			['Super+Shift+S / Power', 'Power menu'],
			['Super+I', 'Random wallpaper'],
			['Super+B', 'Switch theme'],
			['Super+O', 'Dim the screen'],
			['Super+T', 'Toggle focus mode'],
			['Super+Esc', 'Cancel the break'],
			['Super+Z', 'Toggle the status bar'],
			['Super+S', 'Toggle streaming mode'],
			['Ctrl+Super+Z', 'Toggle Bluetooth'],
			['Ctrl+Super+X', 'Toggle Wi-Fi'],
			['Ctrl+Super+C', 'Calendar'],
			['Super+C', 'Clear the oldest notification'],
			['Super+M', "Oldest notification's 1st action"],
			['Ctrl+Super+M', "Oldest notification's 2nd action"],
			['Shift+Super+M', "Oldest notification's 3rd action"],
			['Volume / brightness keys', 'Volume / brightness'],
			['Shift+Volume keys', 'Media volume']
		]
	}, {
		name: 'Flurry sideview',
		context: 'Desktop',
		binds: [
			['Ctrl+Super+Q', 'Plan'],
			['Ctrl+Super+W', 'Assistant'],
			['Ctrl+Super+E', 'Custom page'],
			['Ctrl+Super+R', 'Close the sideview'],
			['Ctrl+Super+Tab', 'Hide, or reopen the last page'],
			['Super+A', 'Toggle sideview focus'],
			['Super+G', 'Toggle sideview size']
		]
	}, {
		name: 'Flurry media',
		context: 'Desktop',
		binds: [
			['Ctrl+Super+S', 'Play / pause (Spotify)'],
			['Ctrl+Super+A / D', 'Previous / next track (Spotify)'],
			['Super+/', 'Play / pause (MPD)'],
			['Ctrl+Super+, / .', 'Previous / next track (MPD)'],
			['Super+< / >', 'Previous / next playlist (MPD)']
		]
	}, {
		name: 'Any menu',
		context: 'Flurry menus',
		binds: [
			['Esc', 'Close'],
			['Ctrl+j k / ↓ ↑', 'Move selection', 'j k down up'],
			['Ctrl+1-9', 'Run that row (Ctrl+Shift: alternate action)'],
			['Shift+Enter', 'Alternate action']
		]
	}, {
		name: 'Clipboard',
		context: 'Flurry menus',
		binds: [
			['Enter', 'Select entry'],
			['Ctrl+1-9', 'Copy that row'],
			['Ctrl+C', 'Copy the 2nd entry'],
			['Ctrl+E', 'Edit the image in swappy'],
			['Ctrl+G', 'Open in gThumb'],
			['Ctrl+M', 'Compress the video'],
			['Ctrl+N', 'Show in Nemo'],
			['Ctrl+Shift+W', 'Wipe the clipboard']
		]
	}, {
		name: 'Recorder',
		context: 'Flurry menus',
		binds: [
			['Space', 'Record'],
			['R', 'Toggle the mic'],
			['Q', 'Toggle quality'],
			['C', 'Clip the last 30s']
		]
	}, {
		name: 'Power menu',
		context: 'Flurry menus',
		binds: [
			['S', 'Sleep'],
			['H', 'Hibernate'],
			['Q', 'Shut down'],
			['R', 'Restart'],
			['L', 'Lock'],
			['D', 'Lock with the display off']
		]
	}, {
		name: 'Lock screen',
		context: 'Flurry menus',
		binds: [
			['Enter', 'Unlock'],
			['Ctrl+S', 'Sleep'],
			['Ctrl+H', 'Hibernate'],
			['Ctrl+Q', 'Shut down'],
			['Ctrl+D', 'Display off'],
			['Ctrl+C', 'Clear input']
		]
	}, {
		name: 'Status menus',
		context: 'Flurry menus',
		binds: [
			['1-9', 'Activate that row'],
			['Wi-Fi / Bluetooth: Q', 'Power on / off'],
			['Wi-Fi / Bluetooth: R', 'Scan'],
			['Wi-Fi: V', 'Toggle VPN'],
			['Wi-Fi / Bluetooth: Backspace', 'Forget device or network'],
			['Bluetooth: Shift+j k / ↓ ↑', 'Adjust device', 'j k down up'],
			['Calendar: h l / ← →', 'Previous / next month (Ctrl: year)', 'h l left right'],
			['Calendar: T', 'Back to today']
		]
	}, {
		name: 'tmux (use alt instead of Super)',
		context: 'tmux',
		binds: [
			['Alt+h j k l / arrows', 'Focus pane'],
			['Alt+Shift+h j k l / arrows', 'Swap pane'],
			['Ctrl+Alt+h k / l j', 'Previous / next window (creates past the last)'],
			['Ctrl+Alt+Shift+h k / l j', 'Move pane to previous / next window'],
			['Alt+Scroll', 'Previous / next window'],
			['Ctrl+Alt+Scroll', 'Move pane to previous / next window'],
			['Alt+1-9', 'Go to window, creating it'],
			['Alt+Tab', 'Last window'],
			['Alt+Enter', 'Split along the longer side'],
			['Alt+Q', 'Close pane'],
			['Alt+Shift+R', 'Rename session'],
			['Alt+F', 'Zoom pane'],
			['Alt+R, then h j k l', 'Resize pane', 'r h j k l'],
			['Alt+=', 'Scratch session popup'],
			['Alt+N', 'Yazi popup'],
			['Alt+Shift+N', 'Yazi as root popup'],
			['Alt+Space', 'Session tree'],
			['Alt+V, then v / y', 'Copy mode: select / yank', 'v y']
		]
	}, {
		name: 'Helix',
		context: 'Helix',
		binds: [
			['Ctrl+S', 'Save'],
			['Ctrl+Q', 'Quit'],
			['Ctrl+R', 'Reload file'],
			['Ctrl+Z / Ctrl+Shift+Z', 'Undo / redo'],
			['Ctrl+C / Ctrl+V', 'Copy / paste clipboard'],
			['c', 'Toggle comments'],
			['Tab / Shift+Tab', 'Indent / unindent'],
			['Ctrl+← / →', 'Previous / next word'],
			['Alt+Tab', 'Last file'],
			['Ctrl+Tab', 'Buffer picker'],
			['Ctrl+G', 'Lazygit'],
			['Space f / F', 'File picker (cwd / root)'],
			['Space m', 'Move file'],
			['Space x', 'Delete file'],
			['Space o', 'Copy file here'],
			['Space b n / N', 'Next / previous change'],
			['Space b r', 'Reset the change'],
			['Space D', 'Diff against HEAD']
		]
	}, {
		name: 'Yazi',
		context: 'Yazi',
		binds: [
			['C', 'Compress'],
			['M s', 'SSHFS mounts']
		]
	}, {
		name: 'Claude Code',
		context: 'Claude Code',
		binds: [
			['Ctrl+N', 'New session (/clear)'],
			['Ctrl+B', 'Side question (/btw)'],
			['Ctrl+F', 'Compact the context (/compact)'],
			['Ctrl+Y', 'Resume a session (/resume)'],
			['Ctrl+Q', 'Cycle permission modes'],
			['Ctrl+P', 'Model picker'],
			['Enter', 'Send'],
			['Ctrl+J', 'Newline'],
			['Ctrl+Enter / Ctrl+X Ctrl+S', 'Send queued messages now'],
			['Ctrl+X Enter', 'Queue the message'],
			['Esc', 'Cancel input / stop Claude'],
			['Esc Esc', 'Rewind'],
			['Ctrl+C', 'Interrupt'],
			['Ctrl+D', 'Exit (press twice)'],
			['Ctrl+L', 'Redraw the screen'],
			['Ctrl+_', 'Undo'],
			['Ctrl+G / Ctrl+X Ctrl+E', 'Edit in $EDITOR'],
			['Ctrl+S', 'Stash the prompt'],
			['Ctrl+V', 'Paste image'],
			['Ctrl+R', 'Search history'],
			['Up / Down', 'Previous / next prompt'],
			['Ctrl+T', 'Toggle the task list'],
			['Ctrl+O', 'Toggle the transcript'],
			['Ctrl+B', 'Background the running task'],
			['Ctrl+X Ctrl+K', 'Stop all background agents (press twice)'],
			['Ctrl+X Ctrl+A', 'Collapse / expand the band above the prompt'],
			['Ctrl+X Tab', 'Focus the band above the prompt'],
			['Ctrl+X B', 'Diff panel: cycle comparison base'],
			['Tab', 'Accept autocomplete'],
			['! / /', 'Shell mode / commands'],
			['@', 'Mention a file']
		]
	}, {
		name: 'Claude Code dialogs',
		context: 'Claude Code',
		binds: [
			['Enter / Esc', 'Confirm / decline'],
			['Up Down / j k', 'Move in lists'],
			['Space', 'Toggle option'],
			['Shift+Tab', 'Allow for the session (permission prompt)'],
			['Model picker: ← / →', 'Effort down / up'],
			['Model picker: S', 'This session only'],
			['Transcript: Ctrl+E', 'Show all'],
			['Transcript: Q / Esc', 'Exit'],
			['History search: Ctrl+R', 'Next match'],
			['History search: Ctrl+S', 'Cycle scope'],
			['Footer: ← → ↑ ↓ / Enter', 'Select / open item'],
			['Footer: X', 'Stop the selected agent'],
			['Fullscreen: PgUp / PgDn', 'Scroll half a page'],
			['Fullscreen: Ctrl+Home / End', 'Jump to top / bottom'],
			['Fullscreen: Ctrl+Shift+C', 'Copy selection'],
			['Agents: Ctrl+F', 'Find sessions'],
			['Agents: Ctrl+R', 'Rename session'],
			['Agents: Ctrl+T', 'Pin session'],
			['Agents: Ctrl+S', 'Switch grouping']
		]
	}
];
