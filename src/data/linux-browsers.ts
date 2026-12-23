export const fieldNotes = [
	{
		heading: 'Which shortcuts hide the sidebar?',
		items: [
			{
				name: 'Camber',
				version: '0.6.6',
				source: 'https://github.com/yuvrajangadsingh/camber/releases/tag/v0.6.6',
				note: 'Ctrl+S hid the sidebar. Its release notes say the author tested this build on macOS and left Linux and Windows untested.'
			},
			{
				name: 'Compass',
				version: '20261222.2244',
				source: 'https://github.com/Compass-Browser/Compass/releases/tag/v20261222.2244',
				note: 'Ctrl+S hid the sidebar. The first lesson returned to the top after we closed Find. This prerelease offers a tarball and Flatpak.'
			},
			{
				name: 'Tangent',
				version: '0.1.1',
				source: 'https://github.com/davidjbeveridge/tangent/releases/tag/v0.1.1',
				note: 'Use Ctrl+B to hide the sidebar. The title bar stayed visible. The project calls this an early release and documents Linux tests for split view and session restore.'
			},
			{
				name: 'Acira',
				version: '0.1.0-beta.14.8',
				source:
					'https://github.com/Acira-dev/AciraBrowserUpdates/releases/tag/v0.1.0-beta.14.8-linux-d11f73cc',
				note: 'Ctrl+S folded the sidebar into a narrow strip of icons. We tried the x86-64 AppImage.'
			}
		]
	},
	{
		heading: 'What stayed on screen?',
		items: [
			{
				name: '1zero',
				version: '2.1.3',
				source: 'https://www.1zero.app/browser',
				note: 'Reopening the tab worked and triggered an achievement that covered the lesson. Something to check before you present.'
			},
			{
				name: 'Nova',
				version: '1.5.3',
				source: 'https://github.com/unitybtw/nova-browser/releases/tag/v1.5.3',
				note: 'We ran the Debian build. The second lesson reopened in a horizontal tab strip. The address and tab titles were still on screen after Ctrl+S.'
			},
			{
				name: 'Pola',
				version: '1.3.0',
				source: 'https://github.com/tapeo/pola-browser-app/releases/tag/v1.3.0',
				note: 'The sidebar stayed visible after Ctrl+S. Find dropped characters in our automated run. Typing more slowly produced the full match.'
			},
			{
				name: 'Shiira',
				version: '1.0.0',
				source: 'https://github.com/skonester/Shiira/releases/tag/v1.0.0',
				note: 'Ctrl+S left the address bar visible. We ran the Debian build. The project also publishes an AppImage.'
			},
			{
				name: 'Swell',
				version: '0.55.0-alpha',
				source: 'https://github.com/ivantacca/swell/releases/tag/v0.55.0-alpha',
				note: 'Ctrl+Shift+T opened a command bar. The second lesson stayed closed in our test. Swell lists tab restore among its features.'
			}
		]
	},
	{
		heading: 'Where did Ctrl+S open a save dialog?',
		items: [
			{
				name: 'Blanc',
				version: '161.0.8219.976',
				source: 'https://github.com/bnfy/blanc/releases/tag/chromium-beta-linux-161.0.8219.976',
				note: 'We tried the separate Chromium beta for Linux. It installs alongside regular Blanc.'
			},
			{
				name: 'Hilal',
				version: 'Nightly',
				source: 'https://github.com/VastSea0/hilal-browser/releases/tag/nightly',
				note: 'An experimental browser based on Firefox Extended Support Release. We used build 20261223105248. The Nightly download changes over time.'
			},
			{
				name: 'myArc',
				version: '1.1.0',
				source: 'https://github.com/bitbonsai/myarc/releases/tag/v1.1.0',
				note: 'Tab recovery worked. The sidebar had an Import from Arc command that we didn’t test. Debian and RPM packages support x64 and ARM64.'
			},
			{
				name: 'Ressac',
				version: '0.1.43',
				source: 'https://github.com/kodolaHQ/Ressac/releases/tag/v0.1.43',
				note: 'The AppImage opened the lesson with a sidebar and a bottom search bar. The match was still in view when we returned to the tab.'
			},
			{
				name: 'Sval',
				version: '0.1.0-rc.15',
				source: 'https://sval.app/download/',
				note: 'We tried the tarball. This release candidate also offers Debian, RPM and Arch packages. Closing the second tab brought us back to the highlighted word in the first.'
			},
			{
				name: 'Viola',
				version: '0.2.10',
				source: 'https://github.com/nmcmil/Viola-Downloads/releases/tag/v0.2.10',
				note: 'We tried the Debian package. An RPM is available too. We returned to the same passage after closing the other tab.'
			},
			{
				name: 'Yalqen',
				version: '0.5.32',
				source: 'https://github.com/YSamed/yalqen/releases/tag/v0.5.32',
				note: 'The AppImage restored the second lesson. The save dialog offered an offline copy. Both x64 and ARM64 builds are available.'
			}
		]
	}
];
