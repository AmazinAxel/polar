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
				id: 'windows', name: 'Windows',
				binds: [
					...dirs('Super+', 'Focus window'),
					...dirs('Super+Shift+', 'Move window'),
					...steps('Ctrl+Super+', 'Previous workspace', 'Next workspace'),
					...steps('Ctrl+Super+Shift+', 'Move window to previous workspace', 'Move window to next workspace'),
					['Super+scrollup', 'Previous workspace (scroll)'],
					['Super+scrolldown', 'Next workspace (scroll)'],
					['Ctrl+Super+scrollup', 'Move window to previous workspace (scroll)'],
					['Ctrl+Super+scrolldown', 'Move window to next workspace (scroll)'],
					['Super+tab', 'Last workspace'],
					['Super+q', 'Close window'],
					['Super+f', 'Toggle floating'],
					['Super+drag', 'Move window with mouse'],
					['Super+rightdrag', 'Resize window with mouse'],
					['f11', 'Toggle fullscreen'],
					['Super+-', 'Send window to scratchpad'],
					['Super+=', 'Show or hide scratchpad'],
					['Super+r', 'Resize mode']
				]
			}, {
				id: 'resize', name: 'Resize mode', note: 'Super + R',
				binds: [
					['h / left', 'Narrower'],
					['l / right', 'Wider'],
					['k / up', 'Shorter'],
					['j / down', 'Taller'],
					['enter / esc', 'Leave resize mode']
				]
			}, {
				id: 'desktop', name: 'Apps & shell',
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
					['Super+x', 'Close menu'],
					['Super+S / power', 'Power menu'],
					['print', 'Screenshot'],
					['Super+d', 'Screenshot (laptop)', 'Or side mouse button'],
					['Super+y', 'Color picker'],
					['Super+R', 'Recorder, or stop recording'],
					['Super+t', 'Toggle focus mode'],
					['Super+esc', 'Cancel focus break'],
					['Super+s', 'Toggle streaming mode'],
					['Super+b', 'Switch dark / light theme'],
					['Super+o', 'Dim screen'],
					['Super+i', 'Random wallpaper'],
					['Super+c', 'Close oldest notification'],
					['Super+m', "Oldest notification's 1st action"],
					['Ctrl+Super+m', "Oldest notification's 2nd action"],
					['Super+M', "Oldest notification's 3rd action"]
				]
			}, {
				id: 'media', name: 'Media & sound', note: 'Works on the lock screen too!',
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
				id: 'sideview', name: 'Sideview', note: 'Web panel at the side of the screen',
				binds: [
					['Ctrl+Super+q', 'Open plan page'],
					['Ctrl+Super+w', 'Open assistant'],
					['Ctrl+Super+e', 'Open custom page'],
					['Ctrl+Super+tab', 'Hide, or reopen last page'],
					['Ctrl+Super+r', 'Close sideview'],
					['Super+a', 'Move focus in or out'],
					['Super+g', 'Toggle width'],
					['Ctrl+r', 'Reload page', 'While sideview is focused'],
					['Ctrl+v', 'Paste text, an image or a video', 'While sideview is focused']
				]
			}, {
				id: 'caps', name: 'Caps Lock', note: 'With the claude-caps module',
				binds: [
					['caps', 'Oldest waiting Claude session', 'Or last one you prompted'],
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
				id: 'menus', name: 'Any menu',
				binds: [
					['esc', 'Close'],
					['tab', 'Next field or row'],
					['Shift+tab', 'Previous field or row'],
					...dirs('', 'Move focus', ['left', 'down', 'up', 'right']),
					['enter', 'Activate']
				]
			}, {
				id: 'launcher', name: 'Launcher & passwords', note: 'Super + Space, Super + P',
				binds: [
					['down / Ctrl+j', 'Next row'],
					['up / Ctrl+k', 'Previous row'],
					['enter', 'Open app / copy login'],
					['Shift+1-9 / Ctrl+1-9', 'Open that row'],
					['Shift+enter', 'Start a break for a blocked app', 'In launcher, while focus mode is on'],
					['esc', 'Close']
				]
			}, {
				id: 'clipboard', name: 'Clipboard', note: 'Super + V',
				binds: [
					['down / Ctrl+j / Ctrl+down', 'Next entry'],
					['up / Ctrl+k / Ctrl+up', 'Previous entry'],
					['enter / Ctrl+enter', 'Copy entry'],
					['Shift+1-9 / Ctrl+1-9', 'Copy that row'],
					['Ctrl+c', 'Copy 2nd newest entry', 'Swaps back to what you had before'],
					['Ctrl+e', 'Edit image in swappy'],
					['Ctrl+g', 'Open in image viewer'],
					['Ctrl+m', 'Compress video'],
					['Ctrl+n', 'Show in yazi'],
					['Ctrl+W', 'Wipe whole history'],
					['esc', 'Close']
				]
			}, {
				id: 'compress', name: 'Compress a video', note: 'Ctrl + M in the clipboard',
				binds: [
					['tab', 'Next target size'],
					['Shift+tab', 'Previous target size'],
					['enter', 'Start compressing'],
					['esc', 'Close']
				]
			}, {
				id: 'pass-save', name: 'Save a password', note: 'Ctrl + Super + P',
				binds: [
					['tab', 'Next field, or generate password', 'Copies it too'],
					['Shift+tab', 'Previous field'],
					['enter', 'Next field, then save', 'Again to overwrite'],
					['esc', 'Cancel']
				]
			}, {
				id: 'status', name: 'Status menu', note: 'Super + Z',
				binds: [
					...dirs('', 'Move focus', ['left', 'down', 'up', 'right']),
					['enter / 1-9', 'Use only this audio output'],
					['Shift+enter / Shift+1-9', 'Add or remove this audio output', 'To play on several at once'],
					['scrollup', 'Volume up', "Over media card: player's volume"],
					['scrolldown', 'Volume down', "Over media card: player's volume"],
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
					['J / Shift+down', 'Move device down list'],
					['K / Shift+up', 'Move device up list'],
					['backspace', 'Forget device', 'Or reject a pairing request'],
					['esc', 'Close']
				]
			}, {
				id: 'wifi', name: 'Wi-Fi', note: 'Ctrl + Super + X',
				binds: [
					['q', 'Turn Wi-Fi on / off'],
					['r', 'Scan again'],
					['v', 'Toggle VPN'],
					['j / down', 'Next network'],
					['k / up', 'Previous network'],
					['enter / space / 1-9', 'Join network'],
					['backspace', 'Forget network'],
					['esc', 'Close password field, then menu']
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
				id: 'power', name: 'Power menu', note: 'Super + Shift + S',
				binds: [
					['q', 'Shut down'],
					['r', 'Restart'],
					['s', 'Lock and sleep'],
					['h', 'Lock and hibernate'],
					['l', 'Lock'],
					['d', 'Lock and turn display off'],
					['esc', 'Cancel']
				]
			}, {
				id: 'lock', name: 'Lock screen',
				binds: [
					['enter', 'Unlock'],
					['Ctrl+c', 'Clear password'],
					['Ctrl+s', 'Sleep'],
					['Ctrl+h', 'Hibernate', 'Press twice within 3 seconds'],
					['Ctrl+q', 'Shut down', 'Press twice within 3 seconds'],
					['Ctrl+d', 'Turn display off', 'Any key wakes it']
				]
			}, {
				id: 'record', name: 'Recorder', note: 'Super + Shift + R',
				binds: [
					['space', 'Start recording', 'Super + Shift + R stops it'],
					['c', 'Save last 30 seconds'],
					['r', 'Toggle microphone'],
					['esc', 'Close']
				]
			}, {
				id: 'screenshot', name: 'Screenshot & color picker', note: 'Print, Super + Y',
				binds: [
					['drag', 'Capture a region'],
					['click', 'Capture monitor / pick color'],
					['space', 'Capture monitor'],
					['esc / rightclick / middleclick', 'Cancel']
				]
			}, {
				id: 'assistant', name: 'Assistant', note: 'Ctrl + Super + W',
				binds: [
					['enter', 'Send'],
					['Shift+enter', 'New line'],
					['up', 'Previous message you sent', 'With cursor at start or end'],
					['down', 'Next message you sent', 'With cursor at start or end'],
					['Ctrl+n', 'New chat'],
					['Ctrl+m', 'Toggle fast mode', 'In an empty chat'],
					['Ctrl+c', 'Stop reply'],
					['Ctrl+v', 'Paste text or an image'],
					['esc', 'Remove last attached image'],
					['Ctrl+r', 'Reload, with an empty chat']
				]
			}, {
				id: 'pinentry', name: 'Pinentry', note: 'GPG password prompt',
				binds: [
					['enter', 'Submit or confirm'],
					['esc', 'Cancel']
				]
			}, {
				id: 'fields', name: 'Text fields',
				binds: [
					['Ctrl+a', 'Select all'],
					['Ctrl+c', 'Copy', 'Not in password fields or clipboard menu'],
					['Ctrl+x', 'Cut', 'Not in password fields'],
					['Ctrl+v', 'Paste', 'Not on lock screen'],
					['left', 'Back one character'],
					['right', 'Forward one character'],
					['Ctrl+left', 'Back one word'],
					['Ctrl+right', 'Forward one word'],
					['home', 'Start of line'],
					['end', 'End of line'],
					['Shift+left', 'Select one character back'],
					['Shift+right', 'Select one character forward'],
					['Ctrl+Shift+left', 'Select one word back'],
					['Ctrl+Shift+right', 'Select one word forward'],
					['Shift+home', 'Select to start'],
					['Shift+end', 'Select to end'],
					['backspace', 'Delete previous character'],
					['del', 'Delete next character'],
					['Ctrl+backspace', 'Delete previous word'],
					['Ctrl+del', 'Delete next word']
				]
			}
		]
	}, {
		name: 'tmux',
		groups: [
			{
				id: 'tmux', name: 'Panes & windows', note: 'Mini Sway in your terminal!',
				binds: [
					...dirs('Alt+', 'Focus pane'),
					...dirs('Alt+Shift+', 'Swap with pane'),
					...steps('Ctrl+Alt+', 'Previous window', 'Next window, or a new one'),
					...steps('Ctrl+Alt+Shift+', 'Move pane to previous window', 'Move pane to next window'),
					['Alt+1-9', 'Go to that window, or create it'],
					['Alt+tab', 'Last window'],
					['Alt+enter', 'Split along longer side'],
					['Alt+q', 'Close pane'],
					['Alt+f', 'Zoom pane'],
					['Alt+r', 'Resize mode'],
					['Alt+space', 'Pick a session or window'],
					['Alt+,', 'Rename session'],
					['Alt+=', 'Scratch session popup', 'Again to hide it'],
					['Alt+n', 'yazi popup'],
					['Alt+N', 'yazi popup as root'],
					['Alt+v', 'Copy mode'],
					['Alt+scrollup', 'Previous window (scroll)'],
					['Alt+scrolldown', 'Next window (scroll)'],
					['Ctrl+Alt+scrollup', 'Move pane to previous window (scroll)'],
					['Ctrl+Alt+scrolldown', 'Move pane to next window (scroll)']
				]
			}, {
				id: 'tmux-resize', name: 'Resize mode', note: 'Alt + R',
				binds: dirs('', 'Resize', ['left', 'down', 'up', 'right'])
			}, {
				id: 'tmux-copy', name: 'Copy mode', note: 'Alt + V, or scroll up',
				binds: [
					['v / space', 'Start selecting'],
					['V', 'Select line'],
					['Ctrl+v', 'Toggle block selection'],
					['y', 'Copy and leave'],
					['enter / Ctrl+j', 'Copy, pipe and leave'],
					['D', 'Copy to end of line and leave'],
					['A', 'Append selection to last copy and leave'],
					['o', 'Other end of selection'],
					['esc / Ctrl+[', 'Clear selection'],
					['q / Ctrl+c', 'Leave copy mode'],
					['h / left / backspace / Ctrl+h', 'Left'],
					['j / down', 'Down'],
					['k / up', 'Up'],
					['l / right', 'Right'],
					['w', 'Next word'],
					['b', 'Previous word'],
					['e', 'End of word'],
					['W', 'Next word, by spaces'],
					['B', 'Previous word, by spaces'],
					['E', 'End of word, by spaces'],
					['0 / home', 'Start of line'],
					['^', 'First character of line'],
					['$ / end', 'End of line'],
					['H', 'Top of screen'],
					['M', 'Middle of screen'],
					['L', 'Bottom of screen'],
					['g', 'Top of history'],
					['G', 'Bottom of history'],
					['{', 'Previous paragraph'],
					['}', 'Next paragraph'],
					['%', 'Matching bracket'],
					['Ctrl+u', 'Half a page up'],
					['Ctrl+d', 'Half a page down'],
					['Ctrl+b / pgup', 'Page up'],
					['Ctrl+f / pgdn', 'Page down'],
					['K / Ctrl+y / Ctrl+up', 'Scroll up'],
					['J / Ctrl+e / Ctrl+down', 'Scroll down'],
					['z', 'Center line'],
					['/', 'Search down'],
					['?', 'Search up'],
					['n', 'Next match'],
					['N', 'Previous match'],
					['*', 'Search word under cursor, down'],
					['#', 'Search word under cursor, up'],
					['f', 'Jump to a character...'],
					['F', 'Jump back to a character...'],
					['t', 'Jump to just before a character'],
					['T', 'Jump back to just after a character'],
					[';', 'Repeat jump'],
					[',', 'Repeat jump backwards'],
					[':', 'Go to a line number'],
					['X', 'Set a mark'],
					['Alt+x', 'Jump to mark'],
					['P', 'Toggle position indicator'],
					['r', 'Refresh'],
					['1-9', 'Repeat next command']
				]
			}, {
				id: 'tmux-tree', name: 'Session tree', note: 'Alt + Space',
				binds: [
					['enter', 'Go to item'],
					['j / down', 'Next item'],
					['k / up', 'Previous item'],
					['l / right / +', 'Expand'],
					['h / left / -', 'Collapse'],
					['Alt++', 'Expand everything'],
					['Alt+-', 'Collapse everything'],
					['Shift+up', 'Move window up'],
					['Shift+down', 'Move window down'],
					['x', 'Kill item'],
					['X', 'Kill tagged items'],
					['t', 'Tag item'],
					['T', 'Untag everything'],
					['Ctrl+t', 'Tag everything'],
					[':', 'Run a command on tagged items'],
					['Ctrl+s', 'Search by name'],
					['n', 'Next match'],
					['N', 'Previous match'],
					['f', 'Filter'],
					['c', 'Clear filter'],
					['O', 'Change sort order'],
					['r', 'Reverse sort order'],
					['v', 'Toggle preview'],
					['i', 'Change preview contents'],
					['<', 'Scroll previews left'],
					['>', 'Scroll previews right'],
					['H', 'Jump to pane you came from'],
					['m', 'Mark pane'],
					['M', 'Clear mark'],
					['f1 / Ctrl+h', 'Help'],
					['q / esc', 'Close']
				]
			}, {
				id: 'tmux-mouse', name: 'Mouse',
				binds: [
					['click', 'Focus pane, or switch to that window'],
					['drag', 'Select and copy, or resize on a border'],
					['middleclick', 'Paste'],
					['rightclick', 'Menu'],
					['scrollup', 'Scroll history', 'Over status line: previous window'],
					['scrolldown', 'Scroll back down', 'Over status line: next window'],
					['Alt+drag', 'Move pane'],
					['Ctrl+drag', 'New floating pane'],
					['Ctrl+click', 'Swap with that window', 'On status line']
				]
			}
		]
	}, {
		name: 'Terminal',
		groups: [
			{
				id: 'fish', name: 'fish: run & history', note: 'tmux takes Alt + F H L V, Enter and arrows',
				binds: [
					['enter / Ctrl+j / Ctrl+m / Ctrl+enter', 'Run command'],
					['Shift+enter / Alt+enter', 'New line without running'],
					['tab / Ctrl+i', 'Complete'],
					['Shift+tab', 'Complete and search list'],
					['Ctrl+s', 'Search inside completion list'],
					['right / Ctrl+f', 'Accept gray suggestion', 'At end of line'],
					['Ctrl+r', 'Search history'],
					['up / Ctrl+p', 'Previous command', 'Type first to only match that'],
					['down / Ctrl+n', 'Next command'],
					['pgup', 'Oldest command'],
					['pgdn', 'Newest command'],
					['Alt+up / Alt+.', 'Insert an earlier argument'],
					['Alt+down', 'Insert a later argument'],
					['Shift+del', 'Delete entry from history', 'On a history entry or suggestion'],
					['Ctrl+c', 'Clear command'],
					['Ctrl+d', 'Delete next character, or exit when empty'],
					['esc / Ctrl+[ / Ctrl+g', 'Cancel'],
					['Ctrl+l', 'Clear screen'],
					['Alt+s', 'Put sudo in front'],
					['Alt+e / Alt+v', 'Edit command in Helix'],
					['Alt+p', 'Page output through less'],
					['Alt+#', 'Comment command out'],
					['f1 / Alt+h', 'Manual of command'],
					['Alt+w', 'Describe command'],
					['Alt+l', 'List directory under cursor'],
					['Alt+o', 'Preview file under cursor']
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
					['home / Ctrl+a', 'Start of line'],
					['end / Ctrl+e', 'End of line'],
					['Alt+<', 'Start of whole command'],
					['Alt+>', 'End of whole command'],
					['backspace / Ctrl+h / Shift+backspace', 'Delete previous character'],
					['del', 'Delete next character'],
					['Ctrl+w', 'Cut back to previous / in a path'],
					['Alt+backspace / Ctrl+backspace / Ctrl+Alt+h', 'Cut previous word'],
					['Alt+d / Alt+del', 'Cut next word', 'On an empty line, Alt + D lists directory history'],
					['Ctrl+del', 'Cut next argument'],
					['Ctrl+u', 'Cut to start of line'],
					['Ctrl+k', 'Cut to end of line'],
					['Ctrl+y', 'Paste what you cut'],
					['Alt+y', 'Swap it for an earlier cut', 'After Ctrl + Y'],
					['Ctrl+x', 'Copy command to clipboard'],
					['Ctrl+v', 'Paste clipboard'],
					['Ctrl+z / Ctrl+/ / Ctrl+_', 'Undo'],
					['Ctrl+Z / Alt+/', 'Redo'],
					['Ctrl+t', 'Swap last two characters'],
					['Alt+t', 'Swap last two words'],
					['Alt+u', 'Uppercase word'],
					['Alt+c', 'Capitalize word'],
					['Ctrl+space / Shift+space', 'Plain space, completing nothing']
				]
			}, {
				id: 'foot', name: 'foot',
				binds: [
					['Ctrl+C', 'Copy'],
					['Ctrl+V', 'Paste'],
					['Shift+ins / middleclick', 'Paste last selection'],
					['Ctrl+N', 'New terminal in this directory'],
					['Ctrl+O', 'Open a link: type letters'],
					['Ctrl+R', 'Search scrollback'],
					['Shift+pgup', 'Scroll up'],
					['Shift+pgdn', 'Scroll down'],
					['Ctrl+Z', 'Jump to previous prompt'],
					['Ctrl+X', 'Jump to next prompt'],
					['Ctrl++ / Ctrl+= / Ctrl+scrollup', 'Bigger text'],
					['Ctrl+- / Ctrl+scrolldown', 'Smaller text'],
					['Ctrl+0', 'Reset text size'],
					['Ctrl+U', 'Type a character by Unicode number'],
					['drag', 'Select'],
					['Ctrl+drag', 'Select a block'],
					['rightclick', 'Extend selection'],
					['Ctrl+rightclick', 'Extend selection by character'],
					['Shift+drag', 'Select even when app takes mouse']
				]
			}, {
				id: 'foot-links', name: 'foot: links', note: 'Ctrl + Shift + O',
				binds: [
					['t', 'Show or hide full links'],
					['esc / Ctrl+c / Ctrl+d / Ctrl+g', 'Cancel']
				]
			}, {
				id: 'foot-search', name: 'foot: search', note: 'Ctrl + Shift + R',
				binds: [
					['Ctrl+r', 'Previous match'],
					['Ctrl+s', 'Next match'],
					['enter', 'Keep match selected and close'],
					['esc / Ctrl+c / Ctrl+g', 'Cancel'],
					['Shift+right', 'Extend match by a character'],
					['Ctrl+w / Ctrl+Shift+right', 'Extend match by a word'],
					['Ctrl+W', 'Extend match to next space'],
					['Shift+down', 'Extend match down a line'],
					['Shift+left', 'Extend match back a character'],
					['Ctrl+Shift+left', 'Extend match back a word'],
					['Shift+up', 'Extend match up a line'],
					['left / Ctrl+b', 'Back one character'],
					['right / Ctrl+f', 'Forward one character'],
					['Ctrl+left / Alt+b', 'Back one word'],
					['Ctrl+right / Alt+f', 'Forward one word'],
					['home / Ctrl+a', 'Start of search'],
					['end / Ctrl+e', 'End of search'],
					['backspace', 'Delete previous character'],
					['del', 'Delete next character'],
					['Alt+backspace / Ctrl+backspace', 'Delete previous word'],
					['Alt+d / Ctrl+del', 'Delete next word'],
					['Ctrl+u', 'Delete to start'],
					['Ctrl+k', 'Delete to end'],
					['Ctrl+v / Ctrl+V / Ctrl+y', 'Paste'],
					['Shift+ins', 'Paste last selection'],
					['Shift+pgup', 'Scroll up'],
					['Shift+pgdn', 'Scroll down']
				]
			}, {
				id: 'less', name: 'less',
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
					['Alt+u', 'Toggle match highlight'],
					['F', 'Follow new output', 'Ctrl + C stops'],
					['m', 'Mark this spot...'],
					["'", 'Go to a mark...'],
					['v', 'Open in Helix'],
					['r', 'Redraw'],
					['=', 'Position in file'],
					['h', 'Help']
				]
			}, {
				id: 'fzf', name: 'fzf', note: 'z and g q in yazi',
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
					['home / Ctrl+a', 'Start of search'],
					['end / Ctrl+e', 'End of search'],
					['backspace / Ctrl+h', 'Delete previous character'],
					['Ctrl+w / Alt+backspace', 'Delete previous word'],
					['Alt+d', 'Delete next word'],
					['Ctrl+u', 'Delete to start'],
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
				id: 'helix', name: 'Normal: files & edits',
				binds: [
					['i', 'Insert before selection'],
					['a', 'Insert after selection'],
					['I', 'Insert at start of line'],
					['A', 'Insert at end of line'],
					['o', 'New line below'],
					['O', 'New line above'],
					['v', 'Select mode'],
					['esc', 'Back to normal mode'],
					['Ctrl+s', 'Save'],
					['Ctrl+q', 'Quit'],
					['Ctrl+r', 'Reload file from disk'],
					['Ctrl+z / u', 'Undo'],
					['Ctrl+Z / U', 'Redo'],
					['Alt+u', 'Back in time'],
					['Alt+U', 'Forward in time'],
					['Ctrl+c', 'Copy to clipboard'],
					['Ctrl+v', 'Paste clipboard'],
					['Ctrl+tab', 'Pick an open file'],
					['Ctrl+g', 'Save everything and open gitui'],
					['d', 'Delete (and yank)'],
					['Alt+d', 'Delete without yanking'],
					['Alt+c', 'Change without yanking'],
					['c', 'Toggle comments', 'To change text, use d then i'],
					['y', 'Yank (copy inside Helix)'],
					['p', 'Paste yank after'],
					['P', 'Paste yank before'],
					['r', 'Replace each character...'],
					['R', 'Replace with yank'],
					['tab / >', 'Indent'],
					['Shift+tab / <', 'Unindent'],
					['=', 'Format selection'],
					['J', 'Join lines'],
					['Alt+J', 'Join lines and select spaces'],
					['~', 'Switch case'],
					['`', 'Lowercase'],
					['Alt+`', 'Uppercase'],
					['Ctrl+a', 'Increase number'],
					['Ctrl+x', 'Decrease number'],
					['"', 'Pick a register...'],
					['Q', 'Record a macro, or stop'],
					['q', 'Play macro'],
					[':', 'Command line'],
					['|', 'Pipe selection through a command'],
					['Alt+|', 'Pipe to a command, ignoring output'],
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
					['e', 'End of word'],
					['W', 'Next word, by spaces'],
					['B', 'Previous word, by spaces'],
					['E', 'End of word, by spaces'],
					['Ctrl+left', 'Previous word (arrows)'],
					['Ctrl+right', 'Next word (arrows)'],
					['home', 'Start of line'],
					['end', 'End of line'],
					['f', 'To a character...'],
					['F', 'Back to a character...'],
					['t', 'Until a character...'],
					['T', 'Back until a character...'],
					['Alt+.', 'Repeat last f / t'],
					['G', 'Go to typed line number'],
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
					['*', 'Search for selection, whole words'],
					['Alt+*', 'Search for selection']
				]
			}, {
				id: 'helix-select', name: 'Normal: selections',
				binds: [
					['x', 'Select line, again for next'],
					['X', 'Grow to whole lines'],
					['Alt+x', 'Shrink to whole lines'],
					['%', 'Select whole file'],
					['s', 'Select matches inside selection'],
					['S', 'Split selection on matches'],
					['Alt+s', 'Split selection into lines'],
					['Alt+-', 'Merge selections'],
					['Alt+_', 'Merge touching selections'],
					['C', 'Add a cursor on line below'],
					['Alt+C', 'Add a cursor on line above'],
					[',', 'Keep only main selection'],
					['Alt+,', 'Drop main selection'],
					['K', 'Keep selections matching a regex'],
					['Alt+K', 'Drop selections matching a regex'],
					[';', 'Shrink selection to cursor'],
					['Alt+;', 'Flip ends of selection'],
					['Alt+:', 'Make selections point forward'],
					['&', 'Align selections in a column'],
					['_', 'Trim spaces off selection'],
					['(', 'Make previous selection main'],
					[')', 'Make next selection main'],
					['Alt+(', 'Rotate contents of selections back'],
					['Alt+)', 'Rotate contents of selections forward'],
					['Alt+o / Alt+up', 'Grow to parent syntax node'],
					['Alt+i / Alt+down', 'Shrink to child syntax node'],
					['Alt+p / Alt+left', 'Previous sibling node'],
					['Alt+n / Alt+right', 'Next sibling node'],
					['Alt+a', 'Select all sibling nodes'],
					['Alt+I / Alt+Shift+down', 'Select all child nodes'],
					['Alt+e', 'End of parent node'],
					['Alt+b', 'Start of parent node']
				]
			}, {
				id: 'helix-goto', name: 'g: go to', note: 'Normal mode',
				binds: [
					['g g', 'Start of file'],
					['g e', 'End of file'],
					['g h', 'Start of line'],
					['g l', 'End of line'],
					['g s', 'First character of line'],
					['g |', 'Typed column number'],
					['g t', 'Top of screen'],
					['g c', 'Center of screen'],
					['g b', 'Bottom of screen'],
					['g w', 'Any word: type two letters'],
					['g d', 'Definition'],
					['g D', 'Declaration'],
					['g y', 'Type definition'],
					['g r', 'References'],
					['g i', 'Implementation'],
					['g f', 'File under cursor'],
					['g a', 'Last accessed file'],
					['g m', 'Last modified file'],
					['g n', 'Next open file'],
					['g p', 'Previous open file'],
					['g .', 'Last change'],
					['g j', 'Down one real line'],
					['g k', 'Up one real line']
				]
			}, {
				id: 'helix-space', name: 'Space menu', note: 'Normal mode',
				binds: [
					['space f', 'Pick a file in current directory'],
					['space F', 'Pick a file in workspace'],
					['space e', 'File explorer'],
					['space .', "File explorer in this file's directory"],
					['space g', 'Pick a changed file'],
					['space j', 'Pick from jump list'],
					["space '", 'Reopen last picker'],
					['space /', 'Search whole workspace'],
					['space ?', 'Every command'],
					['space m', 'Move or rename file'],
					['space o', 'Copy file here and open it'],
					['space x', 'Delete file and close it'],
					['space b n', 'Next git change'],
					['space b N', 'Previous git change'],
					['space b r', 'Reset git change'],
					['space D', 'Diff file against HEAD'],
					['space s', 'Pick a symbol in file'],
					['space S', 'Pick a symbol in workspace'],
					['space d', 'Pick a diagnostic'],
					['space a', 'Code actions'],
					['space k', 'Documentation of symbol'],
					['space r', 'Rename symbol'],
					['space h', 'Select every use of symbol'],
					['space c', 'Toggle comments'],
					['space C', 'Toggle block comments'],
					['space Alt+c', 'Toggle line comments'],
					['space y', 'Copy to clipboard'],
					['space Y', 'Copy main selection to clipboard'],
					['space p', 'Paste clipboard after'],
					['space P', 'Paste clipboard before'],
					['space R', 'Replace with clipboard']
				]
			}, {
				id: 'helix-window', name: 'Splits', note: 'Normal mode',
				binds: [
					['Ctrl+w w / Ctrl+w Ctrl+w / space w w / space w Ctrl+w', 'Next split'],
					['Ctrl+w v / Ctrl+w Ctrl+v / space w v / space w Ctrl+v', 'Split right'],
					['Ctrl+w s / Ctrl+w Ctrl+s / space w s / space w Ctrl+s', 'Split below'],
					['Ctrl+w q / Ctrl+w Ctrl+q / space w q / space w Ctrl+q', 'Close split'],
					['Ctrl+w o / Ctrl+w Ctrl+o / space w o / space w Ctrl+o', 'Close every other split'],
					['Ctrl+w t / Ctrl+w Ctrl+t / space w t / space w Ctrl+t', 'Flip split direction'],
					['Ctrl+w h / Ctrl+w Ctrl+h / Ctrl+w left / space w h / space w Ctrl+h / space w left', 'Focus split left'],
					['Ctrl+w j / Ctrl+w Ctrl+j / Ctrl+w down / space w j / space w Ctrl+j / space w down', 'Focus split below'],
					['Ctrl+w k / Ctrl+w Ctrl+k / Ctrl+w up / space w k / space w Ctrl+k / space w up', 'Focus split above'],
					['Ctrl+w l / Ctrl+w Ctrl+l / Ctrl+w right / space w l / space w Ctrl+l / space w right', 'Focus split right'],
					['Ctrl+w H / space w H', 'Swap with split left'],
					['Ctrl+w J / space w J', 'Swap with split below'],
					['Ctrl+w K / space w K', 'Swap with split above'],
					['Ctrl+w L / space w L', 'Swap with split right'],
					['Ctrl+w f / space w f', 'Open file under cursor below'],
					['Ctrl+w F / space w F', 'Open file under cursor right'],
					['Ctrl+w n s / Ctrl+w n Ctrl+s / space w n s / space w n Ctrl+s', 'New empty file below'],
					['Ctrl+w n v / Ctrl+w n Ctrl+v / space w n v / space w n Ctrl+v', 'New empty file right']
				]
			}, {
				id: 'helix-match', name: 'm [ ]: match & jump', note: 'Normal mode',
				binds: [
					['m m', 'Matching bracket'],
					['m s', 'Surround with a character...'],
					['m r', 'Replace surrounding character...'],
					['m d', 'Delete surrounding character...'],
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
				id: 'helix-view', name: 'z: view', note: 'Z stays open until Esc',
				binds: [
					['z z / z c / Z z / Z c', 'Center line'],
					['z t / Z t', 'Line to top'],
					['z b / Z b', 'Line to bottom'],
					['z m / Z m', 'Center column'],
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
				id: 'helix-debug', name: 'Space G: debug', note: 'Stays open until Esc',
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
					['space G Ctrl+c', "Edit breakpoint's condition"],
					['space G Ctrl+l', "Edit breakpoint's log message"],
					['space G s t', 'Switch thread'],
					['space G s f', 'Switch stack frame'],
					['space G e', 'Break on exceptions'],
					['space G E', "Don't break on exceptions"]
				]
			}, {
				id: 'helix-extend', name: 'Select mode', note: 'v, normal keys work too',
				binds: [
					['v / esc', 'Back to normal mode'],
					['h / left', 'Extend left'],
					['j / down', 'Extend down'],
					['k / up', 'Extend up'],
					['l / right', 'Extend right'],
					['w', 'Extend to next word'],
					['b', 'Extend to previous word'],
					['e', 'Extend to end of word'],
					['W', 'Extend to next word, by spaces'],
					['B', 'Extend to previous word, by spaces'],
					['E', 'Extend to end of word, by spaces'],
					['Ctrl+left', 'Extend to previous word (arrows)'],
					['Ctrl+right', 'Extend to next word (arrows)'],
					['home', 'Extend to start of line'],
					['end', 'Extend to end of line'],
					['f', 'Extend to a character...'],
					['F', 'Extend back to a character...'],
					['t', 'Extend until a character...'],
					['T', 'Extend back until a character...'],
					['n', 'Add next match'],
					['N', 'Add previous match'],
					['Alt+e', 'Extend to end of parent node'],
					['Alt+b', 'Extend to start of parent node'],
					['c', 'Toggle comments'],
					['Ctrl+c', 'Copy to clipboard'],
					['g g', 'Extend to start of file'],
					['g e', 'Extend to end of file'],
					['g |', 'Extend to typed column number'],
					['g j', 'Extend down one real line'],
					['g k', 'Extend up one real line'],
					['g w', 'Extend to any word: type two letters'],
					['space f', 'Pick a file in workspace'],
					['space F', 'Pick a file in current directory'],
					['space b', 'Pick an open file'],
					['space D', 'Pick a diagnostic in workspace']
				]
			}, {
				id: 'helix-insert', name: 'Insert mode', note: 'i, a or o',
				binds: [
					['esc', 'Back to normal mode'],
					['Ctrl+s', 'Save, and back to normal mode'],
					['Ctrl+q', 'Quit'],
					['Ctrl+r', 'Reload file from disk'],
					['Ctrl+z', 'Undo'],
					['Ctrl+Z', 'Redo'],
					['Ctrl+v', 'Paste clipboard'],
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
					['home', 'Start of line'],
					['end', 'End of line'],
					['pgup', 'Page up'],
					['pgdn', 'Page down'],
					['backspace / Ctrl+h / Shift+backspace', 'Delete previous character'],
					['del / Ctrl+d', 'Delete next character'],
					['Ctrl+w / Alt+backspace / Ctrl+backspace', 'Delete previous word'],
					['Alt+d / Alt+del', 'Delete next word'],
					['Ctrl+u', 'Delete to start of line'],
					['Ctrl+k', 'Delete to end of line']
				]
			}, {
				id: 'helix-picker', name: 'Pickers',
				binds: [
					['enter', 'Open'],
					['Alt+enter', 'Open in background'],
					['Ctrl+s', 'Open in a split below'],
					['Ctrl+v', 'Open in a split right'],
					['tab / down / Ctrl+n', 'Next entry'],
					['Shift+tab / up / Ctrl+p', 'Previous entry'],
					['pgdn / Ctrl+d', 'Page down'],
					['pgup / Ctrl+u', 'Page up'],
					['home', 'First entry'],
					['end', 'Last entry'],
					['Ctrl+t', 'Toggle preview'],
					['esc / Ctrl+c', 'Close']
				]
			}, {
				id: 'helix-prompt', name: 'Command line', note: ': or a search',
				binds: [
					['enter', 'Run'],
					['tab', 'Next completion'],
					['Shift+tab', 'Previous completion'],
					['up / Ctrl+p', 'Previous in history'],
					['down / Ctrl+n', 'Next in history'],
					['Ctrl+s', 'Insert word under cursor'],
					['Ctrl+r', 'Insert a register...'],
					['left / Ctrl+b', 'Back one character'],
					['right / Ctrl+f', 'Forward one character'],
					['Alt+b / Ctrl+left', 'Back one word'],
					['Alt+f / Ctrl+right', 'Forward one word'],
					['home / Ctrl+a', 'Start of line'],
					['end / Ctrl+e', 'End of line'],
					['backspace / Ctrl+h / Shift+backspace', 'Delete previous character'],
					['del / Ctrl+d', 'Delete next character'],
					['Ctrl+w / Alt+backspace / Ctrl+backspace', 'Delete previous word'],
					['Alt+d / Alt+del / Ctrl+del', 'Delete next word'],
					['Ctrl+u', 'Delete to start'],
					['Ctrl+k', 'Delete to end'],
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
					['l / enter', 'Open file or enter directory'],
					['right', 'Enter directory'],
					['o', 'Open selected files'],
					['O / Shift+enter', 'Open with...'],
					['H', 'Back'],
					['L', 'Forward'],
					['g g / home', 'Top'],
					['G / end', 'Bottom'],
					['Ctrl+u / Shift+pgup', 'Half a page up'],
					['Ctrl+d / Shift+pgdn', 'Half a page down'],
					['Ctrl+b / pgup', 'Page up'],
					['Ctrl+f / pgdn', 'Page down'],
					['J', 'Scroll preview down'],
					['K', 'Scroll preview up'],
					['T', 'Maximize preview'],
					['Ctrl+p', 'Hide preview'],
					['+', 'Zoom image in'],
					['-', 'Zoom image out'],
					['tab', 'File details'],
					['.', 'Show hidden files'],
					['w', 'Tasks'],
					['~ / f1', 'Help'],
					['esc / Ctrl+[', 'Clear selection or search'],
					['q', 'Quit'],
					['Q', 'Quit, staying in old directory'],
					['Ctrl+c', 'Close tab, or quit'],
					['Ctrl+z', 'Suspend to shell (fg returns)']
				]
			}, {
				id: 'yazi-files', name: 'Select & change files',
				binds: [
					['space', 'Select or unselect file'],
					['v', 'Select while moving'],
					['V', 'Unselect while moving'],
					['Ctrl+o', 'Other end of selection'],
					['Ctrl+a', 'Select everything'],
					['Ctrl+r', 'Invert selection'],
					['y', 'Copy', 'Also to clipboard, for other apps'],
					['x', 'Cut'],
					['p', 'Paste (into hovered directory)'],
					['P', 'Paste, overwriting'],
					['Y / X', 'Cancel copy or cut'],
					['Ctrl+v', 'Paste an image, video or sound from clipboard'],
					['_', 'Symlink copied files here'],
					['Ctrl+-', 'Hardlink copied files here'],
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
					['c c', 'Copy path'],
					['c C', 'Copy URL'],
					['c d', "Copy directory's path"],
					['c D', "Copy directory's URL"],
					['c f', 'Copy file name'],
					['c n', 'Copy file name without extension'],
					[';', 'Run a shell command'],
					[':', 'Run a shell command and wait']
				]
			}, {
				id: 'yazi-find', name: 'Search & go to',
				binds: [
					['f', 'Filter list'],
					['F', 'Smart filter: enters last match'],
					['/', 'Find next file'],
					['?', 'Find previous file'],
					['n', 'Next found'],
					['N', 'Previous found'],
					['s', 'Search by name'],
					['S', 'Search inside files'],
					['Ctrl+s', 'Stop search'],
					['z', 'Jump with fzf'],
					['Z', 'Jump with zoxide'],
					['g h', 'Home'],
					['g d', 'Downloads'],
					['g t', 'Trash'],
					['g q', 'A project in ~/Projects'],
					['g r', 'Root of git repo'],
					['g v', 'Changed files in git'],
					['g f', 'Target of symlink'],
					['g space', 'Type where to go'],
					['g p', 'A remote host', 'One key per host in borealis.yaziHosts'],
					['M', 'USB drives'],
					['E', 'Eject USB drive']
				]
			}, {
				id: 'yazi-tabs', name: 'Tabs',
				binds: [
					['t t', 'New tab in hovered directory'],
					['t r', 'Rename tab'],
					['1-9', 'Go to that tab, or create it'],
					['[', 'Previous tab'],
					[']', 'Next tab'],
					['{', 'Move tab left'],
					['}', 'Move tab right']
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
				id: 'yazi-popups', name: 'Popups', note: 'Tasks, details, open with, help',
				binds: [
					['j / down', 'Next line'],
					['k / up', 'Previous line'],
					['Ctrl+n', 'Next line in help'],
					['Ctrl+p', 'Previous line in help'],
					['enter', 'Confirm, pick, or inspect task'],
					['y', 'Yes, in a confirmation'],
					['n', 'No, in a confirmation'],
					['x', 'Cancel task'],
					['w', 'Close tasks'],
					['h / left', 'Details of previous file'],
					['l / right', 'Details of next file'],
					['c c', 'Copy selected detail'],
					['tab', 'Close details'],
					['~ / f1', 'Help'],
					['esc / Ctrl+[ / Ctrl+c', 'Close']
				]
			}, {
				id: 'yazi-input', name: 'Typing',
				binds: [
					['enter', 'Submit'],
					['esc / Ctrl+c', 'Cancel'],
					['tab', 'Accept completion'],
					['down / Ctrl+n / Alt+j', 'Next completion, or newer input'],
					['up / Ctrl+p / Alt+k', 'Previous completion, or older input'],
					['left / Ctrl+b', 'Back one character'],
					['right / Ctrl+f', 'Forward one character'],
					['Alt+b / Ctrl+left', 'Back one word'],
					['Alt+f / Ctrl+right', 'Forward one word'],
					['home / Ctrl+a', 'Start of line'],
					['end / Ctrl+e', 'End of line'],
					['Ctrl+A', 'Select to start'],
					['Ctrl+E', 'Select to end'],
					['backspace / Ctrl+h', 'Delete previous character'],
					['del / Ctrl+d', 'Delete next character'],
					['Ctrl+w / Ctrl+backspace', 'Delete previous word'],
					['Alt+d / Ctrl+del', 'Delete next word'],
					['Ctrl+u', 'Delete to start'],
					['Ctrl+k', 'Delete to end'],
					['Ctrl+[', 'vi mode']
				]
			}, {
				id: 'yazi-vi', name: 'Typing: vi mode', note: 'Ctrl + [ while typing',
				binds: [
					['i', 'Insert before cursor'],
					['a', 'Insert after cursor'],
					['I', 'Insert at start'],
					['A', 'Insert at end'],
					['v', 'Select'],
					['V', 'Select everything'],
					['r', 'Replace a character...'],
					['h / left', 'Left'],
					['l / right', 'Right'],
					['j / down', 'Newer input'],
					['k / up', 'Older input'],
					['w', 'Next word'],
					['b', 'Previous word'],
					['e', 'End of word'],
					['W', 'Next word, by spaces'],
					['B', 'Previous word, by spaces'],
					['E', 'End of word, by spaces'],
					['0', 'Start of line'],
					['$', 'End of line'],
					['^ / _', 'First character of line'],
					['d', 'Cut selection'],
					['D', 'Cut to end'],
					['c', 'Change selection'],
					['C', 'Change to end'],
					['s', 'Change character'],
					['S', 'Change whole line'],
					['x', 'Cut character'],
					['y', 'Copy selection'],
					['p', 'Paste after'],
					['P', 'Paste before'],
					['u', 'Undo, or lowercase selection'],
					['U', 'Uppercase selection'],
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
					['left', 'Left pane'],
					['right', 'Right pane'],
					['pgup', 'Page up'],
					['pgdn', 'Page down'],
					['home / Shift+up', 'Top', 'In log, Shift + arrows extend marked commits'],
					['end / Shift+down', 'Bottom', 'In log, Shift + arrows extend marked commits'],
					['h', 'Every key in this view'],
					['.', 'Show more keys in bottom bar'],
					['o', 'Options'],
					['esc', 'Close popup'],
					['q', 'Quit'],
					['Ctrl+c', 'Force quit']
				]
			}, {
				id: 'gitui-status', name: 'Status', note: 'Tab 1',
				binds: [
					['enter', 'Stage or unstage file'],
					['a', 'Stage or unstage everything'],
					['w', 'Switch between unstaged and staged'],
					['c', 'Commit'],
					['p', 'Push'],
					['P', 'Force push'],
					['f', 'Pull'],
					['F', 'Fetch'],
					['b', 'Branches'],
					['D', 'Discard changes'],
					['i', 'Add to .gitignore'],
					['e', 'Edit file in Helix'],
					['B', 'Blame'],
					['H', 'History of file'],
					['U', 'Undo last commit'],
					['S', 'Submodules'],
					['A', 'Abort merge or rebase'],
					['R', 'Continue rebase']
				]
			}, {
				id: 'gitui-diff', name: 'Diff', note: 'Right from a file',
				binds: [
					['n', 'Next hunk'],
					['p', 'Previous hunk'],
					['enter', 'Stage or unstage hunk'],
					['s', 'Stage or unstage lines'],
					['D', 'Discard hunk'],
					['d', 'Discard lines'],
					['Shift+up', 'Select lines up'],
					['Shift+down', 'Select lines down'],
					['y', 'Copy lines'],
					['left', 'Back to files']
				]
			}, {
				id: 'gitui-commit', name: 'Commit message', note: 'c',
				binds: [
					['Ctrl+d', 'Commit'],
					['Ctrl+e', 'Write it in Helix'],
					['Ctrl+a', 'Amend last commit', 'When naming a tag: annotate it'],
					['Ctrl+n', 'Earlier commit messages'],
					['Ctrl+s', 'Toggle sign-off line'],
					['Ctrl+f', 'Toggle commit hooks'],
					['enter', 'New line'],
					['esc', 'Cancel']
				]
			}, {
				id: 'gitui-log', name: 'Log', note: 'Tab 2',
				binds: [
					['enter', "Show commit's details"],
					['right', "The commit's files"],
					['space', 'Mark commit'],
					['f', 'Find commits'],
					['C', 'Compare marked commits'],
					['F', 'Browse files at this commit'],
					['y', 'Copy hash'],
					['t', 'Tag commit'],
					['T', 'All tags'],
					['p', 'Push tags'],
					['b', 'Branches'],
					['r', 'Reword commit'],
					['D', 'Revert commit'],
					['R', 'Reset to this commit'],
					['S', 'Check out this commit']
				]
			}, {
				id: 'gitui-find', name: 'Find popups', note: 'f',
				binds: [
					['enter', 'Find, or go to match'],
					['up', 'Previous match or option'],
					['down', 'Next match or option'],
					['space', 'Toggle option'],
					['Ctrl+j', 'Find by commit hash'],
					['esc', 'Close']
				]
			}, {
				id: 'gitui-files', name: 'Files', note: 'Tab 3, or F on a commit',
				binds: [
					['right / enter', 'Open directory or file'],
					['left', 'Close directory'],
					['Shift+right', 'Open everything inside'],
					['Shift+left', 'Close everything inside'],
					['f', 'Find a file'],
					['e', 'Edit file in Helix'],
					['B', 'Blame'],
					['H', 'History of file'],
					['L', 'Go to a line, in blame'],
					['y', 'Copy path']
				]
			}, {
				id: 'gitui-stash', name: 'Stashes', note: 'Tabs 4 and 5',
				binds: [
					['s', 'Stash changes (tab 4)'],
					['u', 'Toggle untracked files (tab 4)'],
					['i', 'Toggle keeping staged files (tab 4)'],
					['enter', 'Pop stash (tab 5)'],
					['a', 'Apply stash, keeping it (tab 5)'],
					['right', 'Look inside stash (tab 5)'],
					['D', 'Drop stash (tab 5)']
				]
			}, {
				id: 'gitui-branches', name: 'Branches', note: 'b',
				binds: [
					['enter', 'Switch to branch'],
					['c', 'New branch'],
					['r', 'Rename branch'],
					['D', 'Delete branch'],
					['m', 'Merge it into this one'],
					['R', 'Rebase onto it'],
					['s', 'Reset to it'],
					['C', 'Compare with it'],
					['f', 'Find a branch'],
					['F', 'Fetch'],
					['right', 'Look inside branch'],
					['tab', 'Local / remote branches'],
					['Ctrl+r', 'Remotes'],
					['esc', 'Close']
				]
			}, {
				id: 'gitui-lists', name: 'Remotes, tags, submodules',
				binds: [
					['a', 'Remotes: add'],
					['n', 'Remotes: rename'],
					['r', 'Remotes: delete'],
					['u', 'Remotes: change URL / submodules: update'],
					['enter', 'Tags: go to commit / submodules: open'],
					['right', 'Tags: read annotation'],
					['p', 'Tags: push / submodules: go to parent repo'],
					['D', 'Tags: delete'],
					['esc', 'Close']
				]
			}, {
				id: 'gitui-text', name: 'Text fields',
				binds: [
					['Ctrl+left', 'Back one word'],
					['Ctrl+right', 'Forward one word'],
					['Ctrl+up', 'Previous paragraph'],
					['Ctrl+down', 'Next paragraph'],
					['Ctrl+Alt+left / Ctrl+Alt+b', 'Start of line', 'tmux takes Ctrl + Alt + arrows'],
					['Ctrl+Alt+right / Ctrl+Alt+f', 'End of line', 'tmux takes Ctrl + Alt + arrows'],
					['Ctrl+Alt+up / Ctrl+Alt+p', 'Start of text', 'tmux takes Ctrl + Alt + arrows'],
					['Ctrl+Alt+down / Ctrl+Alt+n', 'End of text', 'tmux takes Ctrl + Alt + arrows'],
					['backspace', 'Delete previous character'],
					['del', 'Delete next character'],
					['Alt+backspace / Ctrl+backspace', 'Delete previous word'],
					['Alt+d', 'Delete next word'],
					['Ctrl+k', 'Delete to end of line'],
					['Ctrl+j', 'Delete to start of line'],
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
					['1', 'Toggle CPU box'],
					['2', 'Toggle memory and disks box'],
					['3', 'Toggle network box'],
					['4', 'Toggle processes box'],
					['5', 'Toggle GPU box'],
					['j / down', 'Next process'],
					['k / up', 'Previous process'],
					['d / pgdn', 'Page down'],
					['u / pgup', 'Page up'],
					['g / home', 'First process'],
					['G / end', 'Last process'],
					['h / left', 'Sort by previous column'],
					['l / right', 'Sort by next column'],
					['r', 'Reverse sort'],
					['e', 'List, tree or cgroups'],
					['/', 'Filter'],
					['enter', 'Details of process'],
					['s', 'Send a signal'],
					['t', 'Ask process to quit (SIGTERM)', 'y confirms'],
					['K', 'Kill process (SIGKILL)', 'y confirms'],
					['esc', 'Close details, then deselect'],
					['q / Ctrl+c', 'Quit']
				]
			}, {
				id: 'm-popups', name: 'Filter, signals, confirm', note: '/, s, t or K',
				binds: [
					['enter', 'Keep filter / send signal'],
					['j / down', 'Next signal'],
					['k / up', 'Previous signal'],
					['y', 'Confirm kill', 'Any other key cancels'],
					['backspace', 'Delete a character of filter'],
					['esc', 'Clear filter / cancel'],
					['q / s', 'Close signal list']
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
					['Ctrl+f', 'Compact context (/compact)'],
					['Ctrl+b', 'Side question (/btw)', 'While a command or agent runs, moves it to background'],
					['Ctrl+x Ctrl+b', 'Move running task to background'],
					['Ctrl+q', 'Cycle permission mode'],
					['Ctrl+p', 'Pick model'],
					['esc', 'Stop Claude'],
					['esc esc', 'Clear prompt, or rewind'],
					['Ctrl+c', 'Interrupt, or clear prompt', 'Twice quits'],
					['Ctrl+d', 'Exit (twice)'],
					['Ctrl+z', 'Suspend to shell (fg returns)'],
					['Ctrl+o', 'Transcript, with thinking'],
					['Ctrl+t', 'Toggle task list'],
					['Ctrl+r', 'Search your old prompts'],
					['Ctrl+s', 'Stash prompt, or bring it back'],
					['Ctrl+g / Ctrl+x Ctrl+e', 'Write prompt in Helix'],
					['Ctrl+v', 'Paste an image'],
					['Ctrl+l', 'Redraw screen'],
					['Ctrl+enter / Ctrl+x Ctrl+s', 'Send queued messages now'],
					['Ctrl+x enter', 'Queue message'],
					['Ctrl+x Ctrl+k', 'Stop every background agent (twice)'],
					['Alt+w', 'Dismiss or restore ultracode keyword'],
					['space', 'Dictate', 'On an empty prompt; again to stop and send'],
					['/', 'Commands', 'On an empty prompt'],
					['!', 'Run a shell command', 'On an empty prompt'],
					['@', 'Mention a file'],
					['?', 'Shortcut help', 'On an empty prompt'],
					['tab', 'Accept completion']
				]
			}, {
				id: 'claude-text', name: 'Edit the prompt',
				binds: [
					['up', 'Line up, then your previous prompt'],
					['down', 'Line down, then your next prompt'],
					['Ctrl+a', 'Start of line'],
					['Ctrl+e', 'End of line'],
					['Alt+b', 'Back one word'],
					['Alt+f', 'Forward one word', 'In tmux, zooms pane instead'],
					['Ctrl+w', 'Delete back to previous space'],
					['Alt+backspace / Ctrl+backspace', 'Delete previous word'],
					['Alt+d', 'Delete next word'],
					['Ctrl+u', 'Delete to start of line'],
					['Ctrl+k', 'Delete to end of line'],
					['Ctrl+_', 'Undo']
				]
			}, {
				id: 'claude-scroll', name: 'Scroll & select',
				binds: [
					['pgup', 'Half a page up'],
					['pgdn', 'Half a page down'],
					['Ctrl+home', 'Start of conversation'],
					['Ctrl+end', 'Latest message'],
					['scrollup', 'Scroll up'],
					['scrolldown', 'Scroll down'],
					['Shift+left', 'Extend selection left'],
					['Shift+right', 'Extend selection right'],
					['Shift+up', 'Extend selection up'],
					['Shift+down', 'Extend selection down'],
					['Shift+home', 'Extend selection to start of line'],
					['Shift+end', 'Extend selection to end of line'],
					['Ctrl+C', 'Copy selection']
				]
			}, {
				id: 'claude-dialogs', name: 'Dialogs & lists',
				binds: [
					['enter', 'Confirm'],
					['esc', 'Decline or close'],
					['down / j / Ctrl+n', 'Next option'],
					['up / k / Ctrl+p', 'Previous option'],
					['pgdn', 'Next page of options'],
					['pgup', 'Previous page of options'],
					['home', 'First option'],
					['end', 'Last option'],
					['space', 'Toggle option'],
					['tab / right', 'Next tab', 'On a permission prompt, Tab adds a comment'],
					['Shift+tab / left', 'Previous tab', 'On a file permission prompt, Shift + Tab allows it for session'],
					['Ctrl+x r / Ctrl+x Ctrl+r', 'Report an unwanted permission prompt'],
					['Ctrl+x y', 'Allow command auto mode blocked'],
					['Ctrl+x o', 'Allow it once'],
					['backspace / del', 'Remove attached image']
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
				id: 'claude-transcript', name: 'Transcript', note: 'Ctrl + O',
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
					['[', "Write it to terminal's scrollback"],
					['Ctrl+e', 'Show everything', 'Classic renderer only'],
					['?', 'Shortcut help']
				]
			}, {
				id: 'claude-history', name: 'Prompt search', note: 'Ctrl + R',
				binds: [
					['Ctrl+r', 'Next match'],
					['Ctrl+s', 'Session, project or everywhere'],
					['enter', 'Send prompt'],
					['tab / esc', 'Edit prompt'],
					['Ctrl+c', 'Cancel']
				]
			}, {
				id: 'claude-panels', name: 'Footer, panes & diffs',
				binds: [
					['left', 'Footer: previous item / diff: previous source'],
					['right', 'Footer: next item / diff: next source'],
					['up / k / Ctrl+p', 'Up, or previous file'],
					['down / j / Ctrl+n', 'Down, or next file'],
					['enter', 'Open item'],
					['x', 'Stop selected agent'],
					['esc', 'Back'],
					['Ctrl+x b', 'Diff panel: what to compare with'],
					['Ctrl+up / Alt+up', 'Diff panel: scroll files up', 'tmux takes Alt + arrows'],
					['Ctrl+down / Alt+down', 'Diff panel: scroll files down', 'tmux takes Alt + arrows'],
					['Ctrl+x tab', 'Focus band above prompt, then each pane'],
					['Ctrl+x Ctrl+a', 'Collapse or expand band'],
					['tab', 'Next control in band'],
					['Shift+tab', 'Previous control in band'],
					['Ctrl+x left / Ctrl+x up', 'Bigger pane'],
					['Ctrl+x right / Ctrl+x down', 'Smaller pane'],
					['Ctrl+x x', 'Close pane'],
					['pgup', 'Page pane up'],
					['pgdn', 'Page pane down'],
					['home', 'Top of pane'],
					['end', 'Bottom of pane']
				]
			}, {
				id: 'claude-settings', name: 'Settings & menus', note: '/config, /usage, /skills, /plugin, /theme',
				binds: [
					['/', 'Search settings'],
					['enter / space', 'Change setting'],
					['d', 'Usage: last 24 hours'],
					['w', 'Usage: last 7 days'],
					['r', 'Usage: try loading again'],
					['f', 'Usage: apply tips / plugins: favorite'],
					['t', 'Skills: sort by tokens'],
					['i', 'Plugins: install selected'],
					['Ctrl+t', 'Themes: toggle syntax highlighting'],
					['Ctrl+e', 'Themes: edit custom theme'],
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
				id: 'swappy', name: 'swappy', note: 'Ctrl + E in the clipboard',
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
					['=', 'Reset thickness'],
					['f', 'Toggle filled shapes'],
					['T', 'Toggle transparency'],
					['x / k', 'Clear everything', "Can't be undone"],
					['Ctrl+drag', 'Draw a shape from center'],
					['Shift+drag', 'Draw a square or circle'],
					['Ctrl+z', 'Undo'],
					['Ctrl+Z / Ctrl+y', 'Redo'],
					['Ctrl+s', 'Save'],
					['Ctrl+S', 'Save as'],
					['Ctrl+c', 'Copy image'],
					['Ctrl+b', 'Toggle paint panel'],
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
					['Ctrl+w', 'Close tab'],
					['Ctrl+f', 'Find'],
					['Ctrl+h', 'Replace'],
					['Ctrl+i', 'Go to a line'],
					['Ctrl+k', 'Toggle a comment'],
					['Ctrl++', 'Zoom in'],
					['Ctrl+-', 'Zoom out'],
					['Ctrl+0', 'Reset zoom']
				]
			}
		]
	}
];

// The board: [id, label, width in quarter keys]; every row is 16 keys wide, but the last
export type Key = [id: string, label: string, width?: number];
const chars = (s: string): Key[] => [...s].map((c) => [c, c.toUpperCase()]);
export const rows: Key[][] = [
	[['esc', 'Esc'], ...Array.from({ length: 12 }, (_, i): Key => [`f${i + 1}`, `F${i + 1}`]), ['print', 'Print'], ['ins', 'Ins'], ['del', 'Del']],
	[...chars('`1234567890-='), ['backspace', 'Backspace', 8], ['home', 'Home']],
	[['tab', 'Tab', 6], ...chars('qwertyuiop[]'), ['\\', '\\', 6], ['end', 'End']],
	[['caps', 'Caps', 7], ...chars("asdfghjkl;'"), ['enter', 'Enter', 9], ['pgup', 'PgUp']],
	[['Shift', 'Shift', 9], ...chars('zxcvbnm,./'), ['Shift', 'Shift', 7], ['up', '↑'], ['pgdn', 'PgDn']],
	[['Ctrl', 'Ctrl', 6], ['Super', 'Super', 5], ['Alt', 'Alt', 5], ['space', 'Space', 24], ['Alt', 'Alt', 6], ['Ctrl', 'Ctrl', 6], ['left', '←'], ['down', '↓'], ['right', '→']],
	[['power', 'Power'], ['bright-', 'Dimmer', 4.5], ['bright+', 'Brighter', 5], ['mute', 'Mute'], ['vol-', 'Vol −'], ['vol+', 'Vol +'],
		['click', 'Click'], ['middleclick', 'Middle click', 7], ['rightclick', 'Right click', 6], ['drag', 'Drag'], ['rightdrag', 'Right drag', 6], ['scrollup', 'Scroll up', 6], ['scrolldown', 'Scroll down', 7]]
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
