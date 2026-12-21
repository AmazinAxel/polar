// Every keybind on a Borealis desktop, for /keybinds: the board, the practice mode and the search all read this.
// Sources: borealis home-manager/sway/keybinds.nix, apps/{tmux,helix,yazi,gitui,claude,claude-caps,zen}.nix, apps/m.c;
// flurry lib/{menuWindow,searchDialog,inputControl,wrapFocus}.rs, ui/entry.rs, widgets/*, sideview/;
// and each app's own defaults at the version Borealis ships, minus what Borealis rebinds
//
// Notation of a bind's keys:
//   Super+h      a chord: hold Super, tap h
//   g d          steps: tap g, then d
//   a / b        alternatives, any one does it
//   1-9          any digit key from 1 to 9
//   G, ?, <      typed with Shift, shown as Shift + the key
// Key names are the ids of the board below

export type Bind = [keys: string, action: string, note?: string];
// id: the link to it, /keybinds#<id>. note: when these keys apply
export type Group = { id: string; name: string; note?: string; binds: Bind[] };
export type App = { name: string; groups: Group[] };

// One bind per direction, on h j k l and the arrows
const dirs = (mods: string, action: string, [left, down, up, right] = ['left', 'down', 'up', 'right']): Bind[] =>
	([['h', 'left', left], ['j', 'down', down], ['k', 'up', up], ['l', 'right', right]])
		.map(([vim, arrow, to]) => [`${mods}${vim} / ${mods}${arrow}`, `${action} ${to}`]);
// h k / l j step back and forth through a row of things
const steps = (mods: string, prev: string, next: string): Bind[] => [
	[['h', 'k', 'left', 'up'].map((k) => mods + k).join(' / '), prev],
	[['l', 'j', 'right', 'down'].map((k) => mods + k).join(' / '), next]
];

export const apps: App[] = [
	{
		name: 'Desktop',
		groups: [
			{
				id: 'windows', name: 'Windows', note: 'Sway: works everywhere, whatever is open',
				binds: [
					...dirs('Super+', 'Focus the window'),
					...dirs('Super+Shift+', 'Move the window'),
					...steps('Ctrl+Super+', 'Previous workspace', 'Next workspace'),
					...steps('Ctrl+Super+Shift+', 'Move the window to the previous workspace', 'Move the window to the next workspace'),
					['Super+scrollup', 'Previous workspace (scroll)'],
					['Super+scrolldown', 'Next workspace (scroll)'],
					['Ctrl+Super+scrollup', 'Move the window to the previous workspace (scroll)'],
					['Ctrl+Super+scrolldown', 'Move the window to the next workspace (scroll)'],
					['Super+tab', 'Last workspace'],
					['Super+q', 'Close the window'],
					['Super+f', 'Toggle floating'],
					['Super+drag', 'Move the window with the mouse'],
					['Super+rightdrag', 'Resize the window with the mouse'],
					['f11', 'Toggle fullscreen'],
					['Super+-', 'Send the window to the scratchpad'],
					['Super+=', 'Show or hide the scratchpad'],
					['Super+r', 'Resize mode']
				]
			}, {
				id: 'resize', name: 'Resize mode', note: 'After Super + R, until you leave it',
				binds: [
					['h / left', 'Narrower'],
					['l / right', 'Wider'],
					['k / up', 'Shorter'],
					['j / down', 'Taller'],
					['enter / esc', 'Leave resize mode']
				]
			}, {
				id: 'desktop', name: 'Apps & shell', note: 'Works everywhere, whatever is open',
				binds: [
					['Super+space', 'Launcher'],
					['Super+enter', 'Terminal'],
					['Super+e', 'Zen browser'],
					['Super+n', 'yazi file manager'],
					['Super+N', 'yazi as root'],
					['Super+v', 'Clipboard history'],
					['Super+p', 'Passwords'],
					['Ctrl+Super+p', 'Save a password'],
					['Super+z', 'Status menu'],
					['Ctrl+Super+c', 'Calendar'],
					['Ctrl+Super+z', 'Bluetooth menu'],
					['Ctrl+Super+x', 'Wi-Fi menu'],
					['Super+x', 'Close the menu'],
					['Super+S / power', 'Power menu'],
					['print', 'Screenshot'],
					['Super+d', 'Screenshot (laptop)', 'Also the side button of some mice'],
					['Super+y', 'Color picker'],
					['Super+R', 'Recorder, or stop recording'],
					['Super+t', 'Toggle focus mode'],
					['Super+esc', 'Cancel the focus break'],
					['Super+s', 'Toggle streaming mode'],
					['Super+b', 'Switch dark / light theme'],
					['Super+o', 'Dim the screen'],
					['Super+i', 'Random wallpaper'],
					['Super+c', 'Close the oldest notification'],
					['Super+m', "Oldest notification's 1st action"],
					['Ctrl+Super+m', "Oldest notification's 2nd action"],
					['Super+M', "Oldest notification's 3rd action"]
				]
			}, {
				id: 'media', name: 'Media & sound', note: 'Works everywhere, even on the lock screen',
				binds: [
					['vol+', 'Volume up'],
					['vol-', 'Volume down'],
					['mute', 'Mute'],
					['bright+', 'Brightness up'],
					['bright-', 'Brightness down'],
					['Super+/', 'Play / pause (MPD)'],
					['Ctrl+Super+.', 'Next track (MPD)'],
					['Ctrl+Super+,', 'Previous track (MPD)'],
					['Super+>', 'Next playlist (MPD)'],
					['Super+<', 'Previous playlist (MPD)'],
					['Shift+vol+ / Shift+f7', 'Music volume up (MPD)'],
					['Shift+vol- / Shift+f6', 'Music volume down (MPD)'],
					['Ctrl+Super+s', 'Play / pause (Spotify, browser)'],
					['Ctrl+Super+d', 'Next track (Spotify, browser)'],
					['Ctrl+Super+a', 'Previous track (Spotify, browser)']
				]
			}, {
				id: 'sideview', name: 'Sideview', note: 'The web panel at the side of the screen',
				binds: [
					['Ctrl+Super+q', 'Open the plan page'],
					['Ctrl+Super+w', 'Open the assistant'],
					['Ctrl+Super+e', 'Open the custom page'],
					['Ctrl+Super+tab', 'Hide, or reopen the last page'],
					['Ctrl+Super+r', 'Close the sideview'],
					['Super+a', 'Move focus in or out'],
					['Super+g', 'Toggle its width'],
					['Ctrl+r', 'Reload the page', 'While the sideview is focused'],
					['Ctrl+v', 'Paste text, an image or a video', 'While the sideview is focused']
				]
			}, {
				id: 'caps', name: 'Caps Lock', note: 'With the claude-caps module: Caps Lock is the Claude button',
				binds: [
					['caps', 'Oldest waiting Claude session', 'Or the last one you prompted'],
					['Ctrl+caps', 'New session (c)'],
					['Shift+caps', 'Resume a session (cr)'],
					['Super+caps', 'New quick session (cq)'],
					['Super+Shift+caps', 'Resume a quick session (cqr)']
				]
			}
		]
	}, {
		name: 'Flurry menus',
		groups: [
			{
				id: 'menus', name: 'Any menu', note: 'Every Flurry window works the same way',
				binds: [
					['esc', 'Close'],
					['tab', 'Next field or row'],
					['Shift+tab', 'Previous field or row'],
					...dirs('', 'Move focus', ['left', 'down', 'up', 'right']),
					['enter', 'Activate']
				]
			}, {
				id: 'launcher', name: 'Launcher & passwords', note: 'Super + Space, Super + P. Just type to search',
				binds: [
					['down / Ctrl+j', 'Next row'],
					['up / Ctrl+k', 'Previous row'],
					['enter', 'Open the app / copy the login'],
					['Shift+1-9 / Ctrl+1-9', 'Open that row'],
					['Shift+enter', 'Start a break for a blocked app', 'In the launcher, while focus mode is on'],
					['esc', 'Close']
				]
			}, {
				id: 'clipboard', name: 'Clipboard', note: 'Super + V. Just type to search',
				binds: [
					['down / Ctrl+j / Ctrl+down', 'Next entry'],
					['up / Ctrl+k / Ctrl+up', 'Previous entry'],
					['enter / Ctrl+enter', 'Copy the entry'],
					['Shift+1-9 / Ctrl+1-9', 'Copy that row'],
					['Ctrl+c', 'Copy the 2nd newest entry', 'Swaps back to what you had before'],
					['Ctrl+e', 'Edit the image in swappy'],
					['Ctrl+g', 'Open in the image viewer'],
					['Ctrl+m', 'Compress the video'],
					['Ctrl+n', 'Show in yazi'],
					['Ctrl+W', 'Wipe the whole history'],
					['esc', 'Close']
				]
			}, {
				id: 'compress', name: 'Compress a video', note: 'Ctrl + M on a video in the clipboard',
				binds: [
					['tab', 'Next target size'],
					['Shift+tab', 'Previous target size'],
					['enter', 'Start compressing'],
					['esc', 'Close']
				]
			}, {
				id: 'pass-save', name: 'Save a password', note: 'Ctrl + Super + P',
				binds: [
					['tab', 'Next field; in the password field, generate one', 'The generated password is copied too'],
					['Shift+tab', 'Previous field'],
					['enter', 'Next field, then save', 'Again to confirm overwriting an entry (its name turns orange)'],
					['esc', 'Cancel']
				]
			}, {
				id: 'status', name: 'Status menu', note: 'Super + Z',
				binds: [
					...dirs('', 'Move focus', ['left', 'down', 'up', 'right']),
					['enter / 1-9', 'Use only this audio output'],
					['Shift+enter / Shift+1-9', 'Add or remove this audio output', 'To play on several at once'],
					['scrollup', 'Volume up', "Over the media card: the player's volume"],
					['scrolldown', 'Volume down', "Over the media card: the player's volume"],
					['esc', 'Close']
				]
			}, {
				id: 'bluetooth', name: 'Bluetooth', note: 'Ctrl + Super + Z',
				binds: [
					['q', 'Turn Bluetooth on / off'],
					['r', 'Start or stop a scan'],
					['j / down', 'Next device'],
					['k / up', 'Previous device'],
					['enter / space / 1-9', 'Connect or disconnect', 'Also accepts a pairing request'],
					['J / Shift+down', 'Move the device down the list'],
					['K / Shift+up', 'Move the device up the list'],
					['backspace', 'Forget the device', 'Or reject a pairing request'],
					['esc', 'Close']
				]
			}, {
				id: 'wifi', name: 'Wi-Fi', note: 'Ctrl + Super + X',
				binds: [
					['q', 'Turn Wi-Fi on / off'],
					['r', 'Scan again'],
					['v', 'Toggle the VPN'],
					['j / down', 'Next network'],
					['k / up', 'Previous network'],
					['enter / space / 1-9', 'Join the network'],
					['backspace', 'Forget the network'],
					['esc', 'Close the password field, then the menu']
				]
			}, {
				id: 'calendar', name: 'Calendar', note: 'Ctrl + Super + C',
				binds: [
					['h / left', 'Previous month'],
					['l / right', 'Next month'],
					['Ctrl+h / Ctrl+left', 'Previous year'],
					['Ctrl+l / Ctrl+right', 'Next year'],
					['t', 'Back to today'],
					['esc', 'Close']
				]
			}, {
				id: 'power', name: 'Power menu', note: 'Super + Shift + S. The screen dims: no menu is drawn',
				binds: [
					['q', 'Shut down'],
					['r', 'Restart'],
					['s', 'Lock and sleep'],
					['h', 'Lock and hibernate'],
					['l', 'Lock'],
					['d', 'Lock and turn the display off'],
					['esc', 'Cancel']
				]
			}, {
				id: 'lock', name: 'Lock screen', note: 'Type your password, or touch the fingerprint reader',
				binds: [
					['enter', 'Unlock'],
					['Ctrl+c', 'Clear the password'],
					['Ctrl+s', 'Sleep'],
					['Ctrl+h', 'Hibernate', 'Press twice within 3 seconds'],
					['Ctrl+q', 'Shut down', 'Press twice within 3 seconds'],
					['Ctrl+d', 'Turn the display off', 'Any key wakes it']
				]
			}, {
				id: 'record', name: 'Recorder', note: 'Super + Shift + R',
				binds: [
					['space', 'Start recording', 'Super + Shift + R stops it'],
					['c', 'Save the last 30 seconds'],
					['r', 'Toggle the microphone'],
					['esc', 'Close']
				]
			}, {
				id: 'screenshot', name: 'Screenshot & color picker', note: 'Print, Super + Y. The screen freezes',
				binds: [
					['drag', 'Capture a region'],
					['click', 'Capture the monitor / pick the color'],
					['space', 'Capture the monitor'],
					['esc / rightclick / middleclick', 'Cancel']
				]
			}, {
				id: 'assistant', name: 'Assistant', note: "Ctrl + Super + W: the sideview's chat",
				binds: [
					['enter', 'Send'],
					['Shift+enter', 'New line'],
					['up', 'Previous message you sent', 'With the cursor at the start or end'],
					['down', 'Next message you sent', 'With the cursor at the start or end'],
					['Ctrl+n', 'New chat'],
					['Ctrl+m', 'Toggle fast mode', 'In an empty chat'],
					['Ctrl+c', 'Stop the reply'],
					['Ctrl+v', 'Paste text or an image'],
					['esc', 'Remove the last attached image'],
					['Ctrl+r', 'Reload, with an empty chat']
				]
			}, {
				id: 'pinentry', name: 'Pinentry', note: 'The lock icon that asks for your GPG password',
				binds: [
					['enter', 'Submit or confirm'],
					['esc', 'Cancel']
				]
			}, {
				id: 'fields', name: 'Text fields', note: 'Every place you type in Flurry',
				binds: [
					['Ctrl+a', 'Select all'],
					['Ctrl+c', 'Copy', 'Not in password fields or the clipboard menu'],
					['Ctrl+x', 'Cut', 'Not in password fields'],
					['Ctrl+v', 'Paste', 'Not on the lock screen'],
					['left', 'Back one character'],
					['right', 'Forward one character'],
					['Ctrl+left', 'Back one word'],
					['Ctrl+right', 'Forward one word'],
					['home', 'Start of the line'],
					['end', 'End of the line'],
					['Shift+left', 'Select one character back'],
					['Shift+right', 'Select one character forward'],
					['Ctrl+Shift+left', 'Select one word back'],
					['Ctrl+Shift+right', 'Select one word forward'],
					['Shift+home', 'Select to the start'],
					['Shift+end', 'Select to the end'],
					['backspace', 'Delete the previous character'],
					['del', 'Delete the next character'],
					['Ctrl+backspace', 'Delete the previous word'],
					['Ctrl+del', 'Delete the next word']
				]
			}
		]
	}, {
		name: 'tmux',
		groups: [
			{
				id: 'tmux', name: 'Panes & windows', note: 'Sway in your terminal, with Alt instead of Super. No prefix key',
				binds: [
					...dirs('Alt+', 'Focus the pane'),
					...dirs('Alt+Shift+', 'Swap with the pane'),
					...steps('Ctrl+Alt+', 'Previous window', 'Next window, or a new one past the last'),
					...steps('Ctrl+Alt+Shift+', 'Move the pane to the previous window', 'Move the pane to the next window'),
					['Alt+1-9', 'Go to that window, or create it'],
					['Alt+tab', 'Last window'],
					['Alt+enter', 'Split along the longer side'],
					['Alt+q', 'Close the pane'],
					['Alt+f', 'Zoom the pane'],
					['Alt+r', 'Resize mode'],
					['Alt+space', 'Pick a session or window'],
					['Alt+,', 'Rename the session'],
					['Alt+=', 'Scratch session popup', 'Again to hide it'],
					['Alt+n', 'yazi popup'],
					['Alt+N', 'yazi popup as root'],
					['Alt+v', 'Copy mode'],
					['Alt+scrollup', 'Previous window (scroll)'],
					['Alt+scrolldown', 'Next window (scroll)'],
					['Ctrl+Alt+scrollup', 'Move the pane to the previous window (scroll)'],
					['Ctrl+Alt+scrolldown', 'Move the pane to the next window (scroll)']
				]
			}, {
				id: 'tmux-resize', name: 'Resize mode', note: 'After Alt + R. Any other key leaves it',
				binds: dirs('', 'Resize', ['left', 'down', 'up', 'right'])
			}, {
				id: 'tmux-copy', name: 'Copy mode', note: 'After Alt + V, or scrolling up',
				binds: [
					['v / space', 'Start selecting'],
					['V', 'Select the line'],
					['Ctrl+v', 'Toggle block selection'],
					['y', 'Copy and leave'],
					['enter / Ctrl+j', 'Copy and leave (also to the copy command)'],
					['D', 'Copy to the end of the line and leave'],
					['A', 'Append the selection to the last copy and leave'],
					['o', 'Other end of the selection'],
					['esc / Ctrl+[', 'Clear the selection'],
					['q / Ctrl+c', 'Leave copy mode'],
					['h / left / backspace / Ctrl+h', 'Left'],
					['j / down', 'Down'],
					['k / up', 'Up'],
					['l / right', 'Right'],
					['w', 'Next word'],
					['b', 'Previous word'],
					['e', 'End of the word'],
					['W', 'Next word, by spaces'],
					['B', 'Previous word, by spaces'],
					['E', 'End of the word, by spaces'],
					['0 / home', 'Start of the line'],
					['^', 'First character of the line'],
					['$ / end', 'End of the line'],
					['H', 'Top of the screen'],
					['M', 'Middle of the screen'],
					['L', 'Bottom of the screen'],
					['g', 'Top of the history'],
					['G', 'Bottom of the history'],
					['{', 'Previous paragraph'],
					['}', 'Next paragraph'],
					['%', 'Matching bracket'],
					['Ctrl+u', 'Half a page up'],
					['Ctrl+d', 'Half a page down'],
					['Ctrl+b / pgup', 'Page up'],
					['Ctrl+f / pgdn', 'Page down'],
					['K / Ctrl+y / Ctrl+up', 'Scroll up'],
					['J / Ctrl+e / Ctrl+down', 'Scroll down'],
					['z', 'Center the line'],
					['/', 'Search down'],
					['?', 'Search up'],
					['n', 'Next match'],
					['N', 'Previous match'],
					['*', 'Search the word under the cursor, down'],
					['#', 'Search the word under the cursor, up'],
					['f', 'Jump to a character (type it next)'],
					['F', 'Jump back to a character (type it next)'],
					['t', 'Jump to just before a character'],
					['T', 'Jump back to just after a character'],
					[';', 'Repeat the jump'],
					[',', 'Repeat the jump backwards'],
					[':', 'Go to a line number'],
					['X', 'Set a mark'],
					['Alt+x', 'Jump to the mark'],
					['P', 'Toggle the position indicator'],
					['r', 'Refresh'],
					['1-9', 'Repeat the next command that many times']
				]
			}, {
				id: 'tmux-tree', name: 'Session tree', note: 'After Alt + Space',
				binds: [
					['enter', 'Go to the item'],
					['j / down', 'Next item'],
					['k / up', 'Previous item'],
					['l / right / +', 'Expand'],
					['h / left / -', 'Collapse'],
					['Alt++', 'Expand everything'],
					['Alt+-', 'Collapse everything'],
					['Shift+up', 'Move the window up'],
					['Shift+down', 'Move the window down'],
					['x', 'Kill the item'],
					['X', 'Kill the tagged items'],
					['t', 'Tag the item'],
					['T', 'Untag everything'],
					['Ctrl+t', 'Tag everything'],
					[':', 'Run a command on the tagged items'],
					['Ctrl+s', 'Search by name'],
					['n', 'Next match'],
					['N', 'Previous match'],
					['f', 'Filter'],
					['c', 'Clear the filter'],
					['O', 'Change the sort order'],
					['r', 'Reverse the sort order'],
					['v', 'Toggle the preview'],
					['i', 'Change what the preview shows'],
					['<', 'Scroll the previews left'],
					['>', 'Scroll the previews right'],
					['H', 'Jump to the pane you came from'],
					['m', 'Mark the pane'],
					['M', 'Clear the mark'],
					['f1 / Ctrl+h', 'Help'],
					['q / esc', 'Close']
				]
			}, {
				id: 'tmux-mouse', name: 'Mouse',
				binds: [
					['click', 'Focus the pane, or switch to that window'],
					['drag', 'Select and copy, or resize on a border'],
					['middleclick', 'Paste'],
					['rightclick', 'Menu'],
					['scrollup', 'Scroll the history', 'Over the status line: previous window'],
					['scrolldown', 'Scroll back down', 'Over the status line: next window'],
					['Alt+drag', 'Move the pane'],
					['Ctrl+drag', 'New floating pane'],
					['Ctrl+click', 'Swap with that window', 'On the status line']
				]
			}
		]
	}, {
		name: 'Terminal',
		groups: [
			{
				id: 'fish', name: 'fish: run & history', note: 'The shell. In tmux, Alt + F H L V, Enter and the arrows go to tmux instead',
				binds: [
					['enter / Ctrl+j / Ctrl+m / Ctrl+enter', 'Run the command'],
					['Shift+enter / Alt+enter', 'New line without running'],
					['tab / Ctrl+i', 'Complete'],
					['Shift+tab', 'Complete and search the list'],
					['Ctrl+s', 'Search inside the completion list'],
					['right / Ctrl+f', 'Accept the gray suggestion', 'At the end of the line'],
					['Ctrl+r', 'Search the history'],
					['up / Ctrl+p', 'Previous command', 'Type first to only match that'],
					['down / Ctrl+n', 'Next command'],
					['pgup', 'Oldest command'],
					['pgdn', 'Newest command'],
					['Alt+up / Alt+.', 'Insert an earlier argument'],
					['Alt+down', 'Insert a later argument'],
					['Shift+del', 'Delete the entry from the history', 'On a history entry or suggestion'],
					['Ctrl+c', 'Clear the command'],
					['Ctrl+d', 'Delete the next character, or exit when empty'],
					['esc / Ctrl+[ / Ctrl+g', 'Cancel'],
					['Ctrl+l', 'Clear the screen'],
					['Alt+s', 'Put sudo in front'],
					['Alt+e / Alt+v', 'Edit the command in Helix'],
					['Alt+p', 'Page the output through less'],
					['Alt+#', 'Comment the command out'],
					['f1 / Alt+h', 'Manual of the command'],
					['Alt+w', 'What the command is'],
					['Alt+l', 'List the directory under the cursor'],
					['Alt+o', 'Preview the file under the cursor']
				]
			}, {
				id: 'fish-edit', name: 'fish: edit the line',
				binds: [
					['left / Ctrl+b', 'Back one character'],
					['right / Ctrl+f', 'Forward one character'],
					['Ctrl+left', 'Back one argument'],
					['Ctrl+right', 'Forward one argument'],
					['Shift+left', 'Back one word, by spaces'],
					['Shift+right', 'Forward one word, by spaces'],
					['Alt+left / Alt+b', 'Back one word', 'On an empty line: previous directory'],
					['Alt+right / Alt+f', 'Forward one word', 'On an empty line: next directory'],
					['home / Ctrl+a', 'Start of the line'],
					['end / Ctrl+e', 'End of the line'],
					['Alt+<', 'Start of the whole command'],
					['Alt+>', 'End of the whole command'],
					['backspace / Ctrl+h / Shift+backspace', 'Delete the previous character'],
					['del', 'Delete the next character'],
					['Ctrl+w', 'Cut back to the previous / in a path'],
					['Alt+backspace / Ctrl+backspace / Ctrl+Alt+h', 'Cut the previous word'],
					['Alt+d / Alt+del', 'Cut the next word', 'On an empty line, Alt + D lists the directory history'],
					['Ctrl+del', 'Cut the next argument'],
					['Ctrl+u', 'Cut to the start of the line'],
					['Ctrl+k', 'Cut to the end of the line'],
					['Ctrl+y', 'Paste what you cut'],
					['Alt+y', 'Swap it for an earlier cut', 'After Ctrl + Y'],
					['Ctrl+x', 'Copy the command to the clipboard'],
					['Ctrl+v', 'Paste the clipboard'],
					['Ctrl+z / Ctrl+/ / Ctrl+_', 'Undo'],
					['Ctrl+Z / Alt+/', 'Redo'],
					['Ctrl+t', 'Swap the last two characters'],
					['Alt+t', 'Swap the last two words'],
					['Alt+u', 'Uppercase the word'],
					['Alt+c', 'Capitalize the word'],
					['Ctrl+space / Shift+space', 'Plain space, completing nothing']
				]
			}, {
				id: 'foot', name: 'foot', note: 'The terminal window itself',
				binds: [
					['Ctrl+C', 'Copy'],
					['Ctrl+V', 'Paste'],
					['Shift+ins / middleclick', 'Paste the last selection'],
					['Ctrl+N', 'New terminal in this directory'],
					['Ctrl+O', 'Open a link: type its letters'],
					['Ctrl+R', 'Search the scrollback'],
					['Shift+pgup', 'Scroll up'],
					['Shift+pgdn', 'Scroll down'],
					['Ctrl+Z', 'Jump to the previous prompt'],
					['Ctrl+X', 'Jump to the next prompt'],
					['Ctrl++ / Ctrl+= / Ctrl+scrollup', 'Bigger text'],
					['Ctrl+- / Ctrl+scrolldown', 'Smaller text'],
					['Ctrl+0', 'Reset the text size'],
					['Ctrl+U', 'Type a character by its Unicode number'],
					['drag', 'Select'],
					['Ctrl+drag', 'Select a block'],
					['rightclick', 'Extend the selection'],
					['Ctrl+rightclick', 'Extend the selection by character'],
					['Shift+drag', 'Select even when the app takes the mouse']
				]
			}, {
				id: 'foot-links', name: 'foot: links', note: 'After Ctrl + Shift + O',
				binds: [
					['t', 'Show or hide the full links'],
					['esc / Ctrl+c / Ctrl+d / Ctrl+g', 'Cancel']
				]
			}, {
				id: 'foot-search', name: 'foot: search', note: 'After Ctrl + Shift + R',
				binds: [
					['Ctrl+r', 'Previous match'],
					['Ctrl+s', 'Next match'],
					['enter', 'Keep the match selected and close'],
					['esc / Ctrl+c / Ctrl+g', 'Cancel'],
					['Shift+right', 'Extend the match by a character'],
					['Ctrl+w / Ctrl+Shift+right', 'Extend the match by a word'],
					['Ctrl+W', 'Extend the match to the next space'],
					['Shift+down', 'Extend the match down a line'],
					['Shift+left', 'Extend the match back a character'],
					['Ctrl+Shift+left', 'Extend the match back a word'],
					['Shift+up', 'Extend the match up a line'],
					['left / Ctrl+b', 'Back one character'],
					['right / Ctrl+f', 'Forward one character'],
					['Ctrl+left / Alt+b', 'Back one word'],
					['Ctrl+right / Alt+f', 'Forward one word'],
					['home / Ctrl+a', 'Start of the search'],
					['end / Ctrl+e', 'End of the search'],
					['backspace', 'Delete the previous character'],
					['del', 'Delete the next character'],
					['Alt+backspace / Ctrl+backspace', 'Delete the previous word'],
					['Alt+d / Ctrl+del', 'Delete the next word'],
					['Ctrl+u', 'Delete to the start'],
					['Ctrl+k', 'Delete to the end'],
					['Ctrl+v / Ctrl+V / Ctrl+y', 'Paste'],
					['Shift+ins', 'Paste the last selection'],
					['Shift+pgup', 'Scroll up'],
					['Shift+pgdn', 'Scroll down']
				]
			}, {
				id: 'less', name: 'less', note: 'Long output: git diff, git log, --help',
				binds: [
					['q', 'Quit'],
					['j / down / enter / e', 'Down a line'],
					['k / up / y', 'Up a line'],
					['space / f / pgdn', 'Page down'],
					['b / pgup', 'Page up'],
					['d', 'Half a page down'],
					['u', 'Half a page up'],
					['g / <', 'Top'],
					['G / >', 'Bottom'],
					['right', 'Scroll right'],
					['left', 'Scroll left'],
					['/', 'Search down'],
					['?', 'Search up'],
					['n', 'Next match'],
					['N', 'Previous match'],
					['&', 'Only show matching lines'],
					['Alt+u', 'Toggle the match highlight'],
					['F', 'Follow new output', 'Ctrl + C stops'],
					['m', 'Mark this spot (type a letter next)'],
					["'", 'Go to a mark (type its letter next)'],
					['v', 'Open in Helix'],
					['r', 'Redraw'],
					['=', 'Where you are in the file'],
					['h', 'Help']
				]
			}, {
				id: 'fzf', name: 'fzf', note: 'Fuzzy pickers: z and g q in yazi. Just type to search',
				binds: [
					['down / Ctrl+j / Ctrl+n', 'Next line down'],
					['up / Ctrl+k / Ctrl+p', 'Next line up'],
					['enter / Ctrl+m', 'Pick'],
					['pgup', 'Page up'],
					['pgdn', 'Page down'],
					['left / Ctrl+b', 'Back one character'],
					['right / Ctrl+f', 'Forward one character'],
					['Alt+b / Shift+left', 'Back one word'],
					['Alt+f / Shift+right', 'Forward one word'],
					['home / Ctrl+a', 'Start of the search'],
					['end / Ctrl+e', 'End of the search'],
					['backspace / Ctrl+h', 'Delete the previous character'],
					['Ctrl+w / Alt+backspace', 'Delete the previous word'],
					['Alt+d', 'Delete the next word'],
					['Ctrl+u', 'Delete to the start'],
					['Ctrl+y', 'Paste what you deleted'],
					['Ctrl+l', 'Redraw'],
					['esc / Ctrl+c / Ctrl+g / Ctrl+q', 'Cancel']
				]
			}
		]
	}, {
		name: 'Helix',
		groups: [
			{
				id: 'helix', name: 'Normal: files & edits', note: 'The mode Helix starts in. Esc gets you back here',
				binds: [
					['i', 'Insert before the selection'],
					['a', 'Insert after the selection'],
					['I', 'Insert at the start of the line'],
					['A', 'Insert at the end of the line'],
					['o', 'New line below'],
					['O', 'New line above'],
					['v', 'Select mode'],
					['esc', 'Back to normal mode'],
					['Ctrl+s', 'Save'],
					['Ctrl+q', 'Quit'],
					['Ctrl+r', 'Reload the file from disk'],
					['Ctrl+z / u', 'Undo'],
					['Ctrl+Z / U', 'Redo'],
					['Alt+u', 'Back in time'],
					['Alt+U', 'Forward in time'],
					['Ctrl+c', 'Copy to the clipboard'],
					['Ctrl+v', 'Paste the clipboard'],
					['Ctrl+tab', 'Pick an open file'],
					['Ctrl+g', 'Save everything and open gitui'],
					['d', 'Delete (and yank)'],
					['Alt+d', 'Delete without yanking'],
					['Alt+c', 'Change without yanking'],
					['c', 'Toggle comments', 'To change text, use d then i'],
					['y', 'Yank (copy inside Helix)'],
					['p', 'Paste the yank after'],
					['P', 'Paste the yank before'],
					['r', 'Replace each character (type it next)'],
					['R', 'Replace with the yank'],
					['tab / >', 'Indent'],
					['Shift+tab / <', 'Unindent'],
					['=', 'Format the selection'],
					['J', 'Join lines'],
					['Alt+J', 'Join lines and select the spaces'],
					['~', 'Switch case'],
					['`', 'Lowercase'],
					['Alt+`', 'Uppercase'],
					['Ctrl+a', 'Increase the number'],
					['Ctrl+x', 'Decrease the number'],
					['"', 'Pick a register (type it next)'],
					['Q', 'Record a macro, or stop'],
					['q', 'Play the macro'],
					[':', 'Command line'],
					['|', 'Pipe the selection through a command'],
					['Alt+|', 'Pipe to a command, ignoring its output'],
					['!', "Insert a command's output"],
					['Alt+!', "Append a command's output"],
					['$', 'Keep selections a command accepts']
				]
			}, {
				id: 'helix-move', name: 'Normal: move & search',
				binds: [
					['h / left', 'Left'],
					['j / down', 'Down'],
					['k / up', 'Up'],
					['l / right', 'Right'],
					['w', 'Next word'],
					['b', 'Previous word'],
					['e', 'End of the word'],
					['W', 'Next word, by spaces'],
					['B', 'Previous word, by spaces'],
					['E', 'End of the word, by spaces'],
					['Ctrl+left', 'Previous word (arrows)'],
					['Ctrl+right', 'Next word (arrows)'],
					['home', 'Start of the line'],
					['end', 'End of the line'],
					['f', 'To a character (type it next)'],
					['F', 'Back to a character (type it next)'],
					['t', 'Until a character (type it next)'],
					['T', 'Back until a character (type it next)'],
					['Alt+.', 'Repeat the last f / t'],
					['G', 'Go to the line number typed before it'],
					['Ctrl+u', 'Half a page up'],
					['Ctrl+d', 'Half a page down'],
					['Ctrl+b / pgup', 'Page up'],
					['Ctrl+f / pgdn', 'Page down'],
					['Ctrl+o', 'Jump back'],
					['Ctrl+i', 'Jump forward'],
					['/', 'Search'],
					['?', 'Search backwards'],
					['n', 'Next match'],
					['N', 'Previous match'],
					['*', 'Search for the selection, whole words'],
					['Alt+*', 'Search for the selection']
				]
			}, {
				id: 'helix-select', name: 'Normal: selections', note: 'Select first, then act on it',
				binds: [
					['x', 'Select the line, then the next'],
					['X', 'Grow to whole lines'],
					['Alt+x', 'Shrink to whole lines'],
					['%', 'Select the whole file'],
					['s', 'Select matches inside the selection'],
					['S', 'Split the selection on matches'],
					['Alt+s', 'Split the selection into lines'],
					['Alt+-', 'Merge selections'],
					['Alt+_', 'Merge touching selections'],
					['C', 'Add a cursor on the line below'],
					['Alt+C', 'Add a cursor on the line above'],
					[',', 'Keep only the main selection'],
					['Alt+,', 'Drop the main selection'],
					['K', 'Keep selections matching a regex'],
					['Alt+K', 'Drop selections matching a regex'],
					[';', 'Shrink the selection to its cursor'],
					['Alt+;', 'Flip the ends of the selection'],
					['Alt+:', 'Make selections point forward'],
					['&', 'Align selections in a column'],
					['_', 'Trim spaces off the selection'],
					['(', 'Previous selection becomes the main one'],
					[')', 'Next selection becomes the main one'],
					['Alt+(', 'Rotate the contents of selections back'],
					['Alt+)', 'Rotate the contents of selections forward'],
					['Alt+o / Alt+up', 'Grow to the parent syntax node'],
					['Alt+i / Alt+down', 'Shrink to the child syntax node'],
					['Alt+p / Alt+left', 'Previous sibling node'],
					['Alt+n / Alt+right', 'Next sibling node'],
					['Alt+a', 'Select all sibling nodes'],
					['Alt+I / Alt+Shift+down', 'Select all child nodes'],
					['Alt+e', 'End of the parent node'],
					['Alt+b', 'Start of the parent node']
				]
			}, {
				id: 'helix-goto', name: 'g: go to', note: 'Normal mode',
				binds: [
					['g g', 'Start of the file'],
					['g e', 'End of the file'],
					['g h', 'Start of the line'],
					['g l', 'End of the line'],
					['g s', 'First character of the line'],
					['g |', 'Column number typed before it'],
					['g t', 'Top of the screen'],
					['g c', 'Center of the screen'],
					['g b', 'Bottom of the screen'],
					['g w', 'Any word: type its two letters'],
					['g d', 'Definition'],
					['g D', 'Declaration'],
					['g y', 'Type definition'],
					['g r', 'References'],
					['g i', 'Implementation'],
					['g f', 'File under the cursor'],
					['g a', 'Last accessed file'],
					['g m', 'Last modified file'],
					['g n', 'Next open file'],
					['g p', 'Previous open file'],
					['g .', 'Last change'],
					['g j', 'Down one real line'],
					['g k', 'Up one real line']
				]
			}, {
				id: 'helix-space', name: 'Space menu', note: 'Normal mode. Select mode keeps the Helix defaults for f, F, b and D',
				binds: [
					['space f', 'Pick a file in the current directory'],
					['space F', 'Pick a file in the workspace'],
					['space e', 'File explorer'],
					['space .', "File explorer in this file's directory"],
					['space g', 'Pick a changed file'],
					['space j', 'Pick from the jump list'],
					["space '", 'Reopen the last picker'],
					['space /', 'Search the whole workspace'],
					['space ?', 'Every command'],
					['space m', 'Move or rename the file'],
					['space o', 'Copy the file here and open it'],
					['space x', 'Delete the file and close it'],
					['space b n', 'Next git change'],
					['space b N', 'Previous git change'],
					['space b r', 'Reset the git change'],
					['space D', 'Diff the file against HEAD'],
					['space s', 'Pick a symbol in the file'],
					['space S', 'Pick a symbol in the workspace'],
					['space d', 'Pick a diagnostic'],
					['space a', 'Code actions'],
					['space k', 'Documentation of the symbol'],
					['space r', 'Rename the symbol'],
					['space h', 'Select every use of the symbol'],
					['space c', 'Toggle comments'],
					['space C', 'Toggle block comments'],
					['space Alt+c', 'Toggle line comments'],
					['space y', 'Copy to the clipboard'],
					['space Y', 'Copy the main selection to the clipboard'],
					['space p', 'Paste the clipboard after'],
					['space P', 'Paste the clipboard before'],
					['space R', 'Replace with the clipboard']
				]
			}, {
				id: 'helix-window', name: 'Splits', note: 'Normal mode. Also Space W instead of Ctrl + W',
				binds: [
					['Ctrl+w w / Ctrl+w Ctrl+w / space w w / space w Ctrl+w', 'Next split'],
					['Ctrl+w v / Ctrl+w Ctrl+v / space w v / space w Ctrl+v', 'Split to the right'],
					['Ctrl+w s / Ctrl+w Ctrl+s / space w s / space w Ctrl+s', 'Split below'],
					['Ctrl+w q / Ctrl+w Ctrl+q / space w q / space w Ctrl+q', 'Close the split'],
					['Ctrl+w o / Ctrl+w Ctrl+o / space w o / space w Ctrl+o', 'Close every other split'],
					['Ctrl+w t / Ctrl+w Ctrl+t / space w t / space w Ctrl+t', 'Turn the splits the other way'],
					['Ctrl+w h / Ctrl+w Ctrl+h / Ctrl+w left / space w h / space w Ctrl+h / space w left', 'Focus the split left'],
					['Ctrl+w j / Ctrl+w Ctrl+j / Ctrl+w down / space w j / space w Ctrl+j / space w down', 'Focus the split below'],
					['Ctrl+w k / Ctrl+w Ctrl+k / Ctrl+w up / space w k / space w Ctrl+k / space w up', 'Focus the split above'],
					['Ctrl+w l / Ctrl+w Ctrl+l / Ctrl+w right / space w l / space w Ctrl+l / space w right', 'Focus the split right'],
					['Ctrl+w H / space w H', 'Swap with the split left'],
					['Ctrl+w J / space w J', 'Swap with the split below'],
					['Ctrl+w K / space w K', 'Swap with the split above'],
					['Ctrl+w L / space w L', 'Swap with the split right'],
					['Ctrl+w f / space w f', 'Open the file under the cursor below'],
					['Ctrl+w F / space w F', 'Open the file under the cursor to the right'],
					['Ctrl+w n s / Ctrl+w n Ctrl+s / space w n s / space w n Ctrl+s', 'New empty file below'],
					['Ctrl+w n v / Ctrl+w n Ctrl+v / space w n v / space w n Ctrl+v', 'New empty file to the right']
				]
			}, {
				id: 'helix-match', name: 'm [ ]: match & jump', note: 'Normal mode',
				binds: [
					['m m', 'Matching bracket'],
					['m s', 'Surround with a character (type it next)'],
					['m r', 'Replace the surrounding character (type both)'],
					['m d', 'Delete the surrounding character (type it next)'],
					['m a', 'Select around: w word, p paragraph, f function, ( ...'],
					['m i', 'Select inside: w word, p paragraph, f function, ( ...'],
					['] d', 'Next diagnostic'],
					['[ d', 'Previous diagnostic'],
					['] D', 'Last diagnostic'],
					['[ D', 'First diagnostic'],
					['] g', 'Next git change'],
					['[ g', 'Previous git change'],
					['] G', 'Last git change'],
					['[ G', 'First git change'],
					['] f', 'Next function'],
					['[ f', 'Previous function'],
					['] t', 'Next class'],
					['[ t', 'Previous class'],
					['] a', 'Next argument'],
					['[ a', 'Previous argument'],
					['] c', 'Next comment'],
					['[ c', 'Previous comment'],
					['] e', 'Next entry'],
					['[ e', 'Previous entry'],
					['] T', 'Next test'],
					['[ T', 'Previous test'],
					['] p', 'Next paragraph'],
					['[ p', 'Previous paragraph'],
					['] x', 'Next XML element'],
					['[ x', 'Previous XML element'],
					['] space', 'Empty line below'],
					['[ space', 'Empty line above']
				]
			}, {
				id: 'helix-view', name: 'z: view', note: 'Normal mode. Z instead of z stays in the menu until Esc',
				binds: [
					['z z / z c / Z z / Z c', 'Center the line'],
					['z t / Z t', 'Line to the top'],
					['z b / Z b', 'Line to the bottom'],
					['z m / Z m', 'Center the column'],
					['z j / z down / Z j / Z down', 'Scroll down'],
					['z k / z up / Z k / Z up', 'Scroll up'],
					['z Ctrl+f / z pgdn / Z Ctrl+f / Z pgdn', 'Page down'],
					['z Ctrl+b / z pgup / Z Ctrl+b / Z pgup', 'Page up'],
					['z Ctrl+d / z space / Z Ctrl+d / Z space', 'Half a page down'],
					['z Ctrl+u / z backspace / Z Ctrl+u / Z backspace', 'Half a page up'],
					['z / / Z /', 'Search'],
					['z ? / Z ?', 'Search backwards'],
					['z n / Z n', 'Next match'],
					['z N / Z N', 'Previous match']
				]
			}, {
				id: 'helix-debug', name: 'Space G: debug', note: 'Normal mode. The menu stays open until Esc',
				binds: [
					['space G l', 'Launch'],
					['space G r', 'Restart'],
					['space G b', 'Toggle a breakpoint'],
					['space G c', 'Continue'],
					['space G h', 'Pause'],
					['space G i', 'Step in'],
					['space G o', 'Step out'],
					['space G n', 'Next step'],
					['space G v', 'Variables'],
					['space G t', 'Stop'],
					['space G Ctrl+c', "Edit the breakpoint's condition"],
					['space G Ctrl+l', "Edit the breakpoint's log message"],
					['space G s t', 'Switch thread'],
					['space G s f', 'Switch stack frame'],
					['space G e', 'Break on exceptions'],
					['space G E', "Don't break on exceptions"]
				]
			}, {
				id: 'helix-extend', name: 'Select mode', note: 'After v: the same moves, but they grow the selection. Every other normal key works too',
				binds: [
					['v / esc', 'Back to normal mode'],
					['h / left', 'Extend left'],
					['j / down', 'Extend down'],
					['k / up', 'Extend up'],
					['l / right', 'Extend right'],
					['w', 'Extend to the next word'],
					['b', 'Extend to the previous word'],
					['e', 'Extend to the end of the word'],
					['W', 'Extend to the next word, by spaces'],
					['B', 'Extend to the previous word, by spaces'],
					['E', 'Extend to the end of the word, by spaces'],
					['Ctrl+left', 'Extend to the previous word (arrows)'],
					['Ctrl+right', 'Extend to the next word (arrows)'],
					['home', 'Extend to the start of the line'],
					['end', 'Extend to the end of the line'],
					['f', 'Extend to a character (type it next)'],
					['F', 'Extend back to a character (type it next)'],
					['t', 'Extend until a character (type it next)'],
					['T', 'Extend back until a character (type it next)'],
					['n', 'Add the next match'],
					['N', 'Add the previous match'],
					['Alt+e', 'Extend to the end of the parent node'],
					['Alt+b', 'Extend to the start of the parent node'],
					['c', 'Toggle comments'],
					['Ctrl+c', 'Copy to the clipboard'],
					['g g', 'Extend to the start of the file'],
					['g e', 'Extend to the end of the file'],
					['g |', 'Extend to the column number typed before it'],
					['g j', 'Extend down one real line'],
					['g k', 'Extend up one real line'],
					['g w', 'Extend to any word: type its two letters'],
					['space f', 'Pick a file in the workspace'],
					['space F', 'Pick a file in the current directory'],
					['space b', 'Pick an open file'],
					['space D', 'Pick a diagnostic in the workspace']
				]
			}, {
				id: 'helix-insert', name: 'Insert mode', note: 'After i, a or o: you are typing',
				binds: [
					['esc', 'Back to normal mode'],
					['Ctrl+s', 'Save, and back to normal mode'],
					['Ctrl+q', 'Quit'],
					['Ctrl+r', 'Reload the file from disk'],
					['Ctrl+z', 'Undo'],
					['Ctrl+Z', 'Redo'],
					['Ctrl+v', 'Paste the clipboard'],
					['Ctrl+tab', 'Pick an open file'],
					['Ctrl+x', 'Autocomplete'],
					['tab', 'Insert a tab'],
					['Shift+tab', 'Unindent'],
					['enter / Ctrl+j', 'New line'],
					['Ctrl+left', 'Previous word'],
					['Ctrl+right', 'Next word'],
					['left', 'Left'],
					['down', 'Down'],
					['up', 'Up'],
					['right', 'Right'],
					['home', 'Start of the line'],
					['end', 'End of the line'],
					['pgup', 'Page up'],
					['pgdn', 'Page down'],
					['backspace / Ctrl+h / Shift+backspace', 'Delete the previous character'],
					['del / Ctrl+d', 'Delete the next character'],
					['Ctrl+w / Alt+backspace / Ctrl+backspace', 'Delete the previous word'],
					['Alt+d / Alt+del', 'Delete the next word'],
					['Ctrl+u', 'Delete to the start of the line'],
					['Ctrl+k', 'Delete to the end of the line']
				]
			}, {
				id: 'helix-picker', name: 'Pickers', note: 'Any list with a search on top. Just type to search',
				binds: [
					['enter', 'Open'],
					['Alt+enter', 'Open in the background'],
					['Ctrl+s', 'Open in a split below'],
					['Ctrl+v', 'Open in a split to the right'],
					['tab / down / Ctrl+n', 'Next entry'],
					['Shift+tab / up / Ctrl+p', 'Previous entry'],
					['pgdn / Ctrl+d', 'Page down'],
					['pgup / Ctrl+u', 'Page up'],
					['home', 'First entry'],
					['end', 'Last entry'],
					['Ctrl+t', 'Toggle the preview'],
					['esc / Ctrl+c', 'Close']
				]
			}, {
				id: 'helix-prompt', name: 'Command line', note: 'After : or a search',
				binds: [
					['enter', 'Run'],
					['tab', 'Next completion'],
					['Shift+tab', 'Previous completion'],
					['up / Ctrl+p', 'Previous in the history'],
					['down / Ctrl+n', 'Next in the history'],
					['Ctrl+s', 'Insert the word under the cursor'],
					['Ctrl+r', 'Insert a register (type it next)'],
					['left / Ctrl+b', 'Back one character'],
					['right / Ctrl+f', 'Forward one character'],
					['Alt+b / Ctrl+left', 'Back one word'],
					['Alt+f / Ctrl+right', 'Forward one word'],
					['home / Ctrl+a', 'Start of the line'],
					['end / Ctrl+e', 'End of the line'],
					['backspace / Ctrl+h / Shift+backspace', 'Delete the previous character'],
					['del / Ctrl+d', 'Delete the next character'],
					['Ctrl+w / Alt+backspace / Ctrl+backspace', 'Delete the previous word'],
					['Alt+d / Alt+del / Ctrl+del', 'Delete the next word'],
					['Ctrl+u', 'Delete to the start'],
					['Ctrl+k', 'Delete to the end'],
					['esc / Ctrl+c', 'Close']
				]
			}
		]
	}, {
		name: 'yazi',
		groups: [
			{
				id: 'yazi', name: 'Move & open',
				binds: [
					['j / down', 'Next file'],
					['k / up', 'Previous file'],
					['h / left', 'Parent directory'],
					['l / enter', 'Open the file or enter the directory'],
					['right', 'Enter the directory'],
					['o', 'Open the selected files'],
					['O / Shift+enter', 'Open with...'],
					['H', 'Back'],
					['L', 'Forward'],
					['g g / home', 'Top'],
					['G / end', 'Bottom'],
					['Ctrl+u / Shift+pgup', 'Half a page up'],
					['Ctrl+d / Shift+pgdn', 'Half a page down'],
					['Ctrl+b / pgup', 'Page up'],
					['Ctrl+f / pgdn', 'Page down'],
					['J', 'Scroll the preview down'],
					['K', 'Scroll the preview up'],
					['T', 'Maximize the preview'],
					['Ctrl+p', 'Hide the preview'],
					['+', 'Zoom the image in'],
					['-', 'Zoom the image out'],
					['tab', 'File details'],
					['.', 'Show hidden files'],
					['w', 'Tasks'],
					['~ / f1', 'Help'],
					['esc / Ctrl+[', 'Clear the selection or search'],
					['q', 'Quit'],
					['Q', 'Quit, staying in the old directory'],
					['Ctrl+c', 'Close the tab, or quit'],
					['Ctrl+z', 'Suspend to the shell (fg returns)']
				]
			}, {
				id: 'yazi-files', name: 'Select & change files',
				binds: [
					['space', 'Select or unselect the file'],
					['v', 'Select while moving'],
					['V', 'Unselect while moving'],
					['Ctrl+o', 'Other end of the selection'],
					['Ctrl+a', 'Select everything'],
					['Ctrl+r', 'Invert the selection'],
					['y', 'Copy', 'Also to the clipboard, for other apps'],
					['x', 'Cut'],
					['p', 'Paste (into the hovered directory)'],
					['P', 'Paste, overwriting'],
					['Y / X', 'Cancel the copy or cut'],
					['Ctrl+v', 'Paste an image, video or sound from the clipboard'],
					['_', 'Symlink the copied files here'],
					['Ctrl+-', 'Hardlink the copied files here'],
					['a', 'New file (end with / for a directory)'],
					['A', 'New files, in bulk'],
					['r', 'Rename'],
					['d', 'Trash'],
					['D', 'Delete for good'],
					['C', 'Compress'],
					['c m', 'Change permissions'],
					['c a a', 'Archive'],
					['c a p', 'Archive with a password'],
					['c a h', 'Archive with a password, hiding file names'],
					['c a l', 'Archive with a compression level'],
					['c c', 'Copy the path'],
					['c C', 'Copy the URL'],
					['c d', "Copy the directory's path"],
					['c D', "Copy the directory's URL"],
					['c f', 'Copy the file name'],
					['c n', 'Copy the file name without its extension'],
					[';', 'Run a shell command'],
					[':', 'Run a shell command and wait']
				]
			}, {
				id: 'yazi-find', name: 'Search & go to',
				binds: [
					['f', 'Filter the list'],
					['F', 'Smart filter: enters the last match'],
					['/', 'Find the next file'],
					['?', 'Find the previous file'],
					['n', 'Next found'],
					['N', 'Previous found'],
					['s', 'Search by name'],
					['S', 'Search inside files'],
					['Ctrl+s', 'Stop the search'],
					['z', 'Jump with fzf'],
					['Z', 'Jump with zoxide'],
					['g h', 'Home'],
					['g d', 'Downloads'],
					['g t', 'Trash'],
					['g q', 'A project in ~/Projects'],
					['g r', 'Root of the git repo'],
					['g v', 'Changed files in git'],
					['g f', 'Target of the symlink'],
					['g space', 'Type where to go'],
					['g p', 'A remote host', 'Example: each host in borealis.yaziHosts gets its own key'],
					['M', 'USB drives'],
					['E', 'Eject the USB drive']
				]
			}, {
				id: 'yazi-tabs', name: 'Tabs',
				binds: [
					['t t', 'New tab in the hovered directory'],
					['t r', 'Rename the tab'],
					['1-9', 'Go to that tab, or create it'],
					['[', 'Previous tab'],
					[']', 'Next tab'],
					['{', 'Move the tab left'],
					['}', 'Move the tab right']
				]
			}, {
				id: 'yazi-sort', name: 'Sort & details',
				binds: [
					[', m', 'Sort by modified time'],
					[', M', 'Sort by modified time, reversed'],
					[', b', 'Sort by creation time'],
					[', B', 'Sort by creation time, reversed'],
					[', e', 'Sort by extension'],
					[', E', 'Sort by extension, reversed'],
					[', a', 'Sort by alphabet'],
					[', A', 'Sort by alphabet, reversed'],
					[', n', 'Sort naturally (2 before 10)'],
					[', N', 'Sort naturally, reversed'],
					[', s', 'Sort by size'],
					[', S', 'Sort by size, reversed'],
					[', r', 'Shuffle'],
					['m s', 'Show sizes'],
					['m p', 'Show permissions'],
					['m b', 'Show creation times'],
					['m m', 'Show modified times'],
					['m o', 'Show owners'],
					['m n', 'Show nothing']
				]
			}, {
				id: 'yazi-popups', name: 'Popups', note: 'Tasks (w), file details (Tab), open with (O), confirmations and help',
				binds: [
					['j / down', 'Next line'],
					['k / up', 'Previous line'],
					['Ctrl+n', 'Next line in help'],
					['Ctrl+p', 'Previous line in help'],
					['enter', 'Confirm, pick, or inspect the task'],
					['y', 'Yes, in a confirmation'],
					['n', 'No, in a confirmation'],
					['x', 'Cancel the task'],
					['w', 'Close the tasks'],
					['h / left', 'Details of the previous file'],
					['l / right', 'Details of the next file'],
					['c c', 'Copy the selected detail'],
					['tab', 'Close the details'],
					['~ / f1', 'Help'],
					['esc / Ctrl+[ / Ctrl+c', 'Close']
				]
			}, {
				id: 'yazi-input', name: 'Typing', note: 'Rename, search, new file...',
				binds: [
					['enter', 'Submit'],
					['esc / Ctrl+c', 'Cancel'],
					['tab', 'Accept the completion'],
					['down / Ctrl+n / Alt+j', 'Next completion, or newer input'],
					['up / Ctrl+p / Alt+k', 'Previous completion, or older input'],
					['left / Ctrl+b', 'Back one character'],
					['right / Ctrl+f', 'Forward one character'],
					['Alt+b / Ctrl+left', 'Back one word'],
					['Alt+f / Ctrl+right', 'Forward one word'],
					['home / Ctrl+a', 'Start of the line'],
					['end / Ctrl+e', 'End of the line'],
					['Ctrl+A', 'Select to the start'],
					['Ctrl+E', 'Select to the end'],
					['backspace / Ctrl+h', 'Delete the previous character'],
					['del / Ctrl+d', 'Delete the next character'],
					['Ctrl+w / Ctrl+backspace', 'Delete the previous word'],
					['Alt+d / Ctrl+del', 'Delete the next word'],
					['Ctrl+u', 'Delete to the start'],
					['Ctrl+k', 'Delete to the end'],
					['Ctrl+[', 'vi mode']
				]
			}, {
				id: 'yazi-vi', name: 'Typing: vi mode', note: 'After Ctrl + [ while typing',
				binds: [
					['i', 'Insert before the cursor'],
					['a', 'Insert after the cursor'],
					['I', 'Insert at the start'],
					['A', 'Insert at the end'],
					['v', 'Select'],
					['V', 'Select everything'],
					['r', 'Replace a character (type it next)'],
					['h / left', 'Left'],
					['l / right', 'Right'],
					['j / down', 'Newer input'],
					['k / up', 'Older input'],
					['w', 'Next word'],
					['b', 'Previous word'],
					['e', 'End of the word'],
					['W', 'Next word, by spaces'],
					['B', 'Previous word, by spaces'],
					['E', 'End of the word, by spaces'],
					['0', 'Start of the line'],
					['$', 'End of the line'],
					['^ / _', 'First character of the line'],
					['d', 'Cut the selection'],
					['D', 'Cut to the end'],
					['c', 'Change the selection'],
					['C', 'Change to the end'],
					['s', 'Change the character'],
					['S', 'Change the whole line'],
					['x', 'Cut the character'],
					['y', 'Copy the selection'],
					['p', 'Paste after'],
					['P', 'Paste before'],
					['u', 'Undo, or lowercase the selection'],
					['U', 'Uppercase the selection'],
					['Ctrl+r', 'Redo'],
					['~ / f1', 'Help']
				]
			}
		]
	}, {
		name: 'gitui',
		groups: [
			{
				id: 'gitui', name: 'Everywhere', note: 'g in the shell, Ctrl + G in Helix',
				binds: [
					['1', 'Status tab'],
					['2', 'Log tab'],
					['3', 'Files tab'],
					['4', 'Stashing tab'],
					['5', 'Stashes tab'],
					['tab', 'Next tab'],
					['Shift+tab', 'Previous tab'],
					['up', 'Up'],
					['down', 'Down'],
					['left', 'Pane to the left'],
					['right', 'Pane to the right'],
					['pgup', 'Page up'],
					['pgdn', 'Page down'],
					['home / Shift+up', 'Top', 'In the log, Shift + arrows extend the marked commits'],
					['end / Shift+down', 'Bottom', 'In the log, Shift + arrows extend the marked commits'],
					['h', 'Every key in this view'],
					['.', 'Show more keys in the bottom bar'],
					['o', 'Options'],
					['esc', 'Close the popup'],
					['q', 'Quit'],
					['Ctrl+c', 'Force quit']
				]
			}, {
				id: 'gitui-status', name: 'Status', note: 'Tab 1',
				binds: [
					['enter', 'Stage or unstage the file'],
					['a', 'Stage or unstage everything'],
					['w', 'Switch between unstaged and staged'],
					['c', 'Commit'],
					['p', 'Push'],
					['P', 'Force push'],
					['f', 'Pull'],
					['F', 'Fetch'],
					['b', 'Branches'],
					['D', 'Discard the changes'],
					['i', 'Add to .gitignore'],
					['e', 'Edit the file in Helix'],
					['B', 'Blame'],
					['H', 'History of the file'],
					['U', 'Undo the last commit'],
					['S', 'Submodules'],
					['A', 'Abort the merge or rebase'],
					['R', 'Continue the rebase']
				]
			}, {
				id: 'gitui-diff', name: 'Diff', note: 'Right arrow from a file',
				binds: [
					['n', 'Next hunk'],
					['p', 'Previous hunk'],
					['enter', 'Stage or unstage the hunk'],
					['s', 'Stage or unstage the lines'],
					['D', 'Discard the hunk'],
					['d', 'Discard the lines'],
					['Shift+up', 'Select lines up'],
					['Shift+down', 'Select lines down'],
					['y', 'Copy the lines'],
					['left', 'Back to the files']
				]
			}, {
				id: 'gitui-commit', name: 'Commit message', note: 'After c',
				binds: [
					['Ctrl+d', 'Commit'],
					['Ctrl+e', 'Write it in Helix'],
					['Ctrl+a', 'Amend the last commit', 'When naming a tag: annotate it'],
					['Ctrl+n', 'Earlier commit messages'],
					['Ctrl+s', 'Toggle the sign-off line'],
					['Ctrl+f', 'Toggle the commit hooks'],
					['enter', 'New line'],
					['esc', 'Cancel']
				]
			}, {
				id: 'gitui-log', name: 'Log', note: 'Tab 2',
				binds: [
					['enter', "Show the commit's details"],
					['right', "The commit's files"],
					['space', 'Mark the commit'],
					['f', 'Find commits'],
					['C', 'Compare the marked commits'],
					['F', 'Browse the files at this commit'],
					['y', 'Copy the hash'],
					['t', 'Tag the commit'],
					['T', 'All tags'],
					['p', 'Push the tags'],
					['b', 'Branches'],
					['r', 'Reword the commit'],
					['D', 'Revert the commit'],
					['R', 'Reset to this commit'],
					['S', 'Check out this commit']
				]
			}, {
				id: 'gitui-find', name: 'Find popups', note: 'After f: commits, files or branches',
				binds: [
					['enter', 'Find, or go to the match'],
					['up', 'Previous match or option'],
					['down', 'Next match or option'],
					['space', 'Toggle the option'],
					['Ctrl+j', 'Find by commit hash'],
					['esc', 'Close']
				]
			}, {
				id: 'gitui-files', name: 'Files', note: 'Tab 3, or F on a commit. Blame and history too',
				binds: [
					['right / enter', 'Open the directory or file'],
					['left', 'Close the directory'],
					['Shift+right', 'Open everything inside'],
					['Shift+left', 'Close everything inside'],
					['f', 'Find a file'],
					['e', 'Edit the file in Helix'],
					['B', 'Blame'],
					['H', 'History of the file'],
					['L', 'Go to a line, in blame'],
					['y', 'Copy the path']
				]
			}, {
				id: 'gitui-stash', name: 'Stashes', note: 'Tab 4 makes them, tab 5 lists them',
				binds: [
					['s', 'Stash the changes (tab 4)'],
					['u', 'Toggle untracked files (tab 4)'],
					['i', 'Toggle keeping the staged files (tab 4)'],
					['enter', 'Pop the stash (tab 5)'],
					['a', 'Apply the stash, keeping it (tab 5)'],
					['right', 'Look inside the stash (tab 5)'],
					['D', 'Drop the stash (tab 5)']
				]
			}, {
				id: 'gitui-branches', name: 'Branches', note: 'After b',
				binds: [
					['enter', 'Switch to the branch'],
					['c', 'New branch'],
					['r', 'Rename the branch'],
					['D', 'Delete the branch'],
					['m', 'Merge it into this one'],
					['R', 'Rebase onto it'],
					['s', 'Reset to it'],
					['C', 'Compare with it'],
					['f', 'Find a branch'],
					['F', 'Fetch'],
					['right', 'Look inside the branch'],
					['tab', 'Local / remote branches'],
					['Ctrl+r', 'Remotes'],
					['esc', 'Close']
				]
			}, {
				id: 'gitui-lists', name: 'Remotes, tags, submodules', note: 'Ctrl + R in branches, T in the log, S in status',
				binds: [
					['a', 'Remotes: add'],
					['n', 'Remotes: rename'],
					['r', 'Remotes: delete'],
					['u', 'Remotes: change the URL / submodules: update'],
					['enter', 'Tags: go to the commit / submodules: open'],
					['right', 'Tags: read the annotation'],
					['p', 'Tags: push / submodules: go to the parent repo'],
					['D', 'Tags: delete'],
					['esc', 'Close']
				]
			}, {
				id: 'gitui-text', name: 'Text fields', note: 'Commit messages, names, searches',
				binds: [
					['Ctrl+left', 'Back one word'],
					['Ctrl+right', 'Forward one word'],
					['Ctrl+up', 'Previous paragraph'],
					['Ctrl+down', 'Next paragraph'],
					['Ctrl+Alt+left / Ctrl+Alt+b', 'Start of the line', 'tmux takes Ctrl + Alt + arrows'],
					['Ctrl+Alt+right / Ctrl+Alt+f', 'End of the line', 'tmux takes Ctrl + Alt + arrows'],
					['Ctrl+Alt+up / Ctrl+Alt+p', 'Start of the text', 'tmux takes Ctrl + Alt + arrows'],
					['Ctrl+Alt+down / Ctrl+Alt+n', 'End of the text', 'tmux takes Ctrl + Alt + arrows'],
					['backspace', 'Delete the previous character'],
					['del', 'Delete the next character'],
					['Alt+backspace / Ctrl+backspace', 'Delete the previous word'],
					['Alt+d', 'Delete the next word'],
					['Ctrl+k', 'Delete to the end of the line'],
					['Ctrl+j', 'Delete to the start of the line'],
					['Ctrl+u', 'Undo'],
					['Ctrl+r', 'Redo'],
					['Ctrl+y', 'Paste what you deleted'],
					['Ctrl+pgdn', 'Page down'],
					['Alt+pgup', 'Page up']
				]
			}
		]
	}, {
		name: 'm',
		groups: [
			{
				id: 'm', name: 'Monitor',
				binds: [
					['1', 'Toggle the CPU box'],
					['2', 'Toggle the memory and disks box'],
					['3', 'Toggle the network box'],
					['4', 'Toggle the processes box'],
					['5', 'Toggle the GPU box'],
					['j / down', 'Next process'],
					['k / up', 'Previous process'],
					['d / pgdn', 'Page down'],
					['u / pgup', 'Page up'],
					['g / home', 'First process'],
					['G / end', 'Last process'],
					['h / left', 'Sort by the column to the left'],
					['l / right', 'Sort by the column to the right'],
					['r', 'Reverse the sort'],
					['e', 'List, tree or cgroups'],
					['/', 'Filter'],
					['enter', 'Details of the process'],
					['s', 'Send a signal'],
					['t', 'Ask the process to quit (SIGTERM)', 'y confirms'],
					['K', 'Kill the process (SIGKILL)', 'y confirms'],
					['esc', 'Close the details, then deselect'],
					['q / Ctrl+c', 'Quit']
				]
			}, {
				id: 'm-popups', name: 'Filter, signals, confirm', note: 'After /, s, t or K',
				binds: [
					['enter', 'Keep the filter / send the signal'],
					['j / down', 'Next signal'],
					['k / up', 'Previous signal'],
					['y', 'Confirm the kill', 'Any other key cancels'],
					['backspace', 'Delete a character of the filter'],
					['esc', 'Clear the filter / cancel'],
					['q / s', 'Close the signal list']
				]
			}
		]
	}, {
		name: 'Claude Code',
		groups: [
			{
				id: 'claude', name: 'Prompt', note: 'c in the shell',
				binds: [
					['enter', 'Send'],
					['Shift+enter / Ctrl+j', 'New line'],
					['Ctrl+n', 'New session (/clear)'],
					['Ctrl+y', 'Resume a session (/resume)'],
					['Ctrl+f', 'Compact the context (/compact)'],
					['Ctrl+b', 'Side question (/btw)', 'While a command or agent runs, moves it to the background'],
					['Ctrl+x Ctrl+b', 'Move the running task to the background'],
					['Ctrl+q', 'Cycle the permission mode'],
					['Ctrl+p', 'Pick the model'],
					['esc', 'Stop Claude'],
					['esc esc', 'Clear the prompt, or rewind'],
					['Ctrl+c', 'Interrupt, or clear the prompt', 'Twice quits'],
					['Ctrl+d', 'Exit (press twice)'],
					['Ctrl+z', 'Suspend to the shell (fg returns)'],
					['Ctrl+o', 'Transcript, with thinking'],
					['Ctrl+t', 'Toggle the task list'],
					['Ctrl+r', 'Search your old prompts'],
					['Ctrl+s', 'Stash the prompt, or bring it back'],
					['Ctrl+g / Ctrl+x Ctrl+e', 'Write the prompt in Helix'],
					['Ctrl+v', 'Paste an image'],
					['Ctrl+l', 'Redraw the screen'],
					['Ctrl+enter / Ctrl+x Ctrl+s', 'Send the queued messages now'],
					['Ctrl+x enter', 'Queue the message'],
					['Ctrl+x Ctrl+k', 'Stop every background agent (press twice)'],
					['Alt+w', 'Dismiss or restore the ultracode keyword'],
					['space', 'Dictate', 'On an empty prompt; again to stop and send'],
					['/', 'Commands', 'On an empty prompt'],
					['!', 'Run a shell command', 'On an empty prompt'],
					['@', 'Mention a file'],
					['?', 'Shortcut help', 'On an empty prompt'],
					['tab', 'Accept the completion']
				]
			}, {
				id: 'claude-text', name: 'Edit the prompt',
				binds: [
					['up', 'Line up, then your previous prompt'],
					['down', 'Line down, then your next prompt'],
					['Ctrl+a', 'Start of the line'],
					['Ctrl+e', 'End of the line'],
					['Alt+b', 'Back one word'],
					['Alt+f', 'Forward one word', 'In tmux, zooms the pane instead'],
					['Ctrl+w', 'Delete back to the previous space'],
					['Alt+backspace / Ctrl+backspace', 'Delete the previous word'],
					['Alt+d', 'Delete the next word'],
					['Ctrl+u', 'Delete to the start of the line'],
					['Ctrl+k', 'Delete to the end of the line'],
					['Ctrl+_', 'Undo']
				]
			}, {
				id: 'claude-scroll', name: 'Scroll & select',
				binds: [
					['pgup', 'Half a page up'],
					['pgdn', 'Half a page down'],
					['Ctrl+home', 'Start of the conversation'],
					['Ctrl+end', 'Latest message'],
					['scrollup', 'Scroll up'],
					['scrolldown', 'Scroll down'],
					['Shift+left', 'Extend the selection left'],
					['Shift+right', 'Extend the selection right'],
					['Shift+up', 'Extend the selection up'],
					['Shift+down', 'Extend the selection down'],
					['Shift+home', 'Extend the selection to the start of the line'],
					['Shift+end', 'Extend the selection to the end of the line'],
					['Ctrl+C', 'Copy the selection']
				]
			}, {
				id: 'claude-dialogs', name: 'Dialogs & lists', note: 'Permission prompts, pickers, settings',
				binds: [
					['enter', 'Confirm'],
					['esc', 'Decline or close'],
					['down / j / Ctrl+n', 'Next option'],
					['up / k / Ctrl+p', 'Previous option'],
					['pgdn', 'Next page of options'],
					['pgup', 'Previous page of options'],
					['home', 'First option'],
					['end', 'Last option'],
					['space', 'Toggle the option'],
					['tab / right', 'Next tab', 'On a permission prompt, Tab adds a comment'],
					['Shift+tab / left', 'Previous tab', 'On a file permission prompt, Shift + Tab allows it for the session'],
					['Ctrl+x r / Ctrl+x Ctrl+r', 'Report an unwanted permission prompt'],
					['Ctrl+x y', 'Allow the command auto mode blocked'],
					['Ctrl+x o', 'Allow it once'],
					['backspace / del', 'Remove the attached image']
				]
			}, {
				id: 'claude-model', name: 'Model & effort', note: 'Ctrl + P, /model or /effort',
				binds: [
					['left', 'Less effort'],
					['right', 'More effort'],
					['s', 'For this session only'],
					['tab', 'Toggle ultracode (/effort) or fast mode (/fast)'],
					['enter', 'Confirm'],
					['esc', 'Close']
				]
			}, {
				id: 'claude-transcript', name: 'Transcript', note: 'After Ctrl + O',
				binds: [
					['q / esc / Ctrl+c', 'Close'],
					['{', 'Previous prompt of yours'],
					['}', 'Next prompt of yours'],
					['space', 'Page down'],
					['b / Shift+space', 'Page up'],
					['pgdn', 'Half a page down'],
					['pgup', 'Half a page up'],
					['g / home', 'Top'],
					['G / end', 'Bottom'],
					['v', 'Open in Helix'],
					['[', "Write it to the terminal's scrollback"],
					['Ctrl+e', 'Show everything', 'Classic renderer only'],
					['?', 'Shortcut help']
				]
			}, {
				id: 'claude-history', name: 'Prompt search', note: 'After Ctrl + R',
				binds: [
					['Ctrl+r', 'Next match'],
					['Ctrl+s', 'Session, project or everywhere'],
					['enter', 'Send the prompt'],
					['tab / esc', 'Edit the prompt'],
					['Ctrl+c', 'Cancel']
				]
			}, {
				id: 'claude-panels', name: 'Footer, panes & diffs',
				binds: [
					['left', 'Footer: previous item / diff: previous source'],
					['right', 'Footer: next item / diff: next source'],
					['up / k / Ctrl+p', 'Up, or the previous file'],
					['down / j / Ctrl+n', 'Down, or the next file'],
					['enter', 'Open the item'],
					['x', 'Stop the selected agent'],
					['esc', 'Back'],
					['Ctrl+x b', 'Diff panel: what to compare with'],
					['Ctrl+up / Alt+up', 'Diff panel: scroll the files up', 'tmux takes Alt + arrows'],
					['Ctrl+down / Alt+down', 'Diff panel: scroll the files down', 'tmux takes Alt + arrows'],
					['Ctrl+x tab', 'Focus the band above the prompt, then each pane'],
					['Ctrl+x Ctrl+a', 'Collapse or expand the band'],
					['tab', 'Next control in the band'],
					['Shift+tab', 'Previous control in the band'],
					['Ctrl+x left / Ctrl+x up', 'Bigger pane'],
					['Ctrl+x right / Ctrl+x down', 'Smaller pane'],
					['Ctrl+x x', 'Close the pane'],
					['pgup', 'Page the pane up'],
					['pgdn', 'Page the pane down'],
					['home', 'Top of the pane'],
					['end', 'Bottom of the pane']
				]
			}, {
				id: 'claude-settings', name: 'Settings & menus', note: '/config, /usage, /skills, /plugin, /theme',
				binds: [
					['/', 'Search the settings'],
					['enter / space', 'Change the setting'],
					['d', 'Usage: last 24 hours'],
					['w', 'Usage: last 7 days'],
					['r', 'Usage: try loading again'],
					['f', 'Usage: apply the tips / plugins: favorite'],
					['t', 'Skills: sort by tokens'],
					['i', 'Plugins: install the selected'],
					['Ctrl+t', 'Themes: toggle syntax highlighting'],
					['Ctrl+e', 'Themes: edit the custom theme'],
					['esc', 'Close']
				]
			}
		]
	}, {
		name: 'Other apps',
		groups: [
			{
				id: 'zen', name: 'Zen',
				binds: [['Ctrl+y', 'Passwords (PassFF)', 'Fills in a login from your password store']]
			}, {
				id: 'swappy', name: 'swappy', note: 'The image editor: Ctrl + E on an image in the clipboard',
				binds: [
					['b', 'Brush'],
					['e / t', 'Text'],
					['r / s', 'Rectangle'],
					['o', 'Ellipse'],
					['a', 'Arrow'],
					['d', 'Blur'],
					['c', 'Crop'],
					['R', 'Red'],
					['G', 'Green'],
					['B', 'Blue'],
					['C', 'Custom color'],
					['-', 'Thinner'],
					['+', 'Thicker'],
					['=', 'Reset the thickness'],
					['f', 'Toggle filled shapes'],
					['T', 'Toggle transparency'],
					['x / k', 'Clear everything', "Can't be undone"],
					['Ctrl+drag', 'Draw a shape from its center'],
					['Shift+drag', 'Draw a square or circle'],
					['Ctrl+z', 'Undo'],
					['Ctrl+Z / Ctrl+y', 'Redo'],
					['Ctrl+s', 'Save'],
					['Ctrl+S', 'Save as'],
					['Ctrl+c', 'Copy the image'],
					['Ctrl+b', 'Toggle the paint panel'],
					['esc / q / Ctrl+w', 'Quit']
				]
			}, {
				id: 'text-editor', name: 'GNOME Text Editor',
				binds: [
					['Ctrl+n', 'New window'],
					['Ctrl+t', 'New tab'],
					['Ctrl+o', 'Open'],
					['Ctrl+s', 'Save'],
					['Ctrl+S', 'Save as', 'Starts in Downloads'],
					['Ctrl+w', 'Close the tab'],
					['Ctrl+f', 'Find'],
					['Ctrl+h', 'Replace'],
					['Ctrl+i', 'Go to a line'],
					['Ctrl+k', 'Toggle a comment'],
					['Ctrl++', 'Zoom in'],
					['Ctrl+-', 'Zoom out'],
					['Ctrl+0', 'Reset the zoom']
				]
			}
		]
	}
];

// The board: [id, label, width in quarter keys]; every row is 16 keys wide
export type Key = [id: string, label: string, width?: number];
const chars = (s: string): Key[] => [...s].map((c) => [c, c.toUpperCase()]);
export const rows: Key[][] = [
	[['esc', 'Esc'], ...Array.from({ length: 12 }, (_, i): Key => [`f${i + 1}`, `F${i + 1}`]), ['print', 'Print'], ['ins', 'Ins'], ['del', 'Del']],
	[...chars('`1234567890-='), ['backspace', 'Backspace', 8], ['home', 'Home']],
	[['tab', 'Tab', 6], ...chars('qwertyuiop[]'), ['\\', '\\', 6], ['end', 'End']],
	[['caps', 'Caps', 7], ...chars("asdfghjkl;'"), ['enter', 'Enter', 9], ['pgup', 'PgUp']],
	[['Shift', 'Shift', 9], ...chars('zxcvbnm,./'), ['Shift', 'Shift', 7], ['up', '↑'], ['pgdn', 'PgDn']],
	[['Ctrl', 'Ctrl', 6], ['Super', 'Super', 5], ['Alt', 'Alt', 5], ['space', 'Space', 24], ['Alt', 'Alt', 6], ['Ctrl', 'Ctrl', 6], ['left', '←'], ['down', '↓'], ['right', '→']],
	[['power', 'Power'], ['bright-', 'Dimmer'], ['bright+', 'Brighter'], ['mute', 'Mute'], ['vol-', 'Volume −'], ['vol+', 'Volume +'],
		['click', 'Click'], ['middleclick', 'Middle click'], ['rightclick', 'Right click'], ['drag', 'Drag'], ['rightdrag', 'Right drag'], ['scrollup', 'Scroll up'], ['scrolldown', 'Scroll down']]
];

export const MODS = ['Ctrl', 'Super', 'Alt', 'Shift'];
// Characters typed with Shift -> the key they are on
const SHIFTED: Record<string, string> = Object.fromEntries([...'~!@#$%^&*()_+{}|:"<>?'].map((c, i) => [c, "`1234567890-=[]\\;',./"[i]]));
const labels = new Map(rows.flat().map(([id, label]) => [id, label]));

// One step: modifiers held (in MODS order), the keys that do it (several for 1-9), and its keycaps as shown
export type Chord = { mods: string; ids: string[]; caps: string[] };
export type Entry = { id: string; app: App; group: Group; action: string; note?: string; alts: Chord[][]; text: string };

function chord(step: string): Chord {
	const held = new Set<string>();
	let key = step;
	for (let m; (m = key.match(/^(Ctrl|Super|Alt|Shift)\+(?=.)/)); key = key.slice(m[0].length)) held.add(m[1]);
	let label = key === '1-9' ? '1–9' : labels.get(key) ?? key;
	let ids = key === '1-9' ? [...'123456789'] : [key];
	if (/^[A-Z]$/.test(key)) { held.add('Shift'); ids = [key.toLowerCase()]; label = key; }
	else if (SHIFTED[key]) { held.add('Shift'); ids = [SHIFTED[key]]; label = key; }
	for (const id of ids) if (!labels.has(id)) throw new Error(`keybinds: no key "${id}" on the board (${step})`);
	const mods = MODS.filter((m) => held.has(m));
	return { mods: mods.join('+'), ids, caps: [...mods, label] };
}

export const entries: Entry[] = apps.flatMap((app) => app.groups.flatMap((group) => group.binds.map(([keys, action, note]) => {
	// (?!): a step can be the / key itself, "z / / Z /"
	const alts = keys.split(/ \/ (?!\/(?: |$))/).map((alt) => alt.split(' ').map(chord));
	const spelled = alts.map((alt) => alt.map((c) => c.caps.join('+')).join(' ')).join(' ');
	return { id: `${group.id} ${keys}`, app, group, action, note, alts, text: `${action} ${spelled} ${app.name} ${group.name} ${note ?? ''}`.toLowerCase() };
})));

// Where practice starts: enough to get around without the mouse, in the order to learn them
export const essentials: Entry[] = [
	'desktop Super+space',
	'desktop Super+enter',
	'desktop Super+e',
	'windows Super+h / Super+left',
	'windows Super+l / Super+right',
	'windows Super+k / Super+up',
	'windows Super+j / Super+down',
	'windows Super+q',
	'windows Ctrl+Super+l / Ctrl+Super+j / Ctrl+Super+right / Ctrl+Super+down',
	'windows Ctrl+Super+h / Ctrl+Super+k / Ctrl+Super+left / Ctrl+Super+up',
	'windows Super+tab',
	'windows Super+f',
	'windows f11',
	'menus esc',
	'menus enter',
	'launcher down / Ctrl+j',
	'launcher up / Ctrl+k',
	'launcher Shift+1-9 / Ctrl+1-9',
	'desktop Super+v',
	'clipboard Ctrl+c',
	'desktop Super+p',
	'desktop Super+z',
	'desktop print',
	'desktop Super+S / power',
	'desktop Super+c',
	'tmux Alt+enter',
	'tmux Alt+h / Alt+left',
	'tmux Alt+l / Alt+right',
	'tmux Alt+q',
	'tmux Alt+1-9',
	'tmux Alt+space',
	'fish Ctrl+r',
	'fish right / Ctrl+f',
	'desktop Super+n',
	'yazi l / enter',
	'yazi h / left',
	'yazi-files space',
	'yazi-files y',
	'yazi-files p',
	'yazi-files d',
	'yazi q',
	'helix i',
	'helix esc',
	'helix-move w',
	'helix-select x',
	'helix d',
	'helix Ctrl+z / u',
	'helix-space space f',
	'helix Ctrl+s',
	'helix Ctrl+q',
	'helix Ctrl+g',
	'gitui-status a',
	'gitui-status c',
	'gitui-status p',
	'claude Ctrl+n',
	'claude esc'
].map((id) => {
	const entry = entries.find((e) => e.id === id);
	if (!entry) throw new Error(`keybinds: no bind "${id}"`);
	return entry;
});

// How to press it, in words: "Hold Super and tap H", "Tap Space, let go, then tap F"
export const how = (alt: Chord[]) => {
	const mouse = /click|drag|scroll/i;
	const say = alt.map(({ caps }) => {
		const key = caps[caps.length - 1], held = caps.slice(0, -1);
		const act = key === '1–9' ? 'tap a number from 1 to 9' : mouse.test(key) ? key.toLowerCase() : `tap ${key}`;
		return held.length ? `hold ${held.join(' and ')}, then ${act}` : act;
	}).join('; let go; ');
	return say[0].toUpperCase() + say.slice(1);
};
