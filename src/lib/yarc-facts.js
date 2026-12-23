// YARC's side of the comparison tables, from the YARC README and docs.
export const yarc = {
	engine: 'Chromium, through Electron',
	licence: 'GPL-3.0-or-later',
	platforms:
		'macOS 13+ (Apple silicon and Intel), Windows 10 and 11 (x64 and Arm), Linux x86-64 (AppImage, .deb with an apt repository, Arch package)',
	extensions: 'Chrome Web Store, per profile (Manifest V3)',
	account: 'None',
	collected: 'Nothing: no telemetry, no usage counts, no crash reports',
	sync: 'End-to-end encrypted, through Google Drive, OneDrive, Dropbox, iCloud Drive, a folder you already sync, your own WebDAV server or your own network. No YARC server',
	drm: "No Widevine: Netflix, Disney+ and the Spotify web player don't play",
	signed: 'Not signed by Apple or Microsoft yet, so the first launch needs one extra click',
	phone: 'None, desktop only',
	arcImport:
		'Spaces, profiles, favorites, pinned tabs, folders, Today tabs, archive and history; Boosts as Bends on the Mac Arc ran on. No passwords',
	price: 'Free',
	ai: 'None built in. AI apps you already use can work with the tabs you allow, over MCP, off by default',
	who: 'One person in their spare time, with contributors on GitHub'
};
