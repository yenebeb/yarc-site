export const fieldNotes = [
	{
		heading: 'Hid the sidebar cleanly',
		items: [
			{
				name: 'Camber',
				version: '0.6.6',
				source: 'https://github.com/yuvrajangadsingh/camber/releases/tag/v0.6.6',
				note: 'Ctrl+S tucked the sidebar away. Its release notes mention the build was tested on macOS and left untested on Linux and Windows.'
			},
			{
				name: 'Compass',
				version: '20261222.2244',
				source: 'https://github.com/Compass-Browser/Compass/releases/tag/v20261222.2244',
				note: 'Ctrl+S hid the sidebar, though closing Find jumped the page back to the top. Ships as a tarball and Flatpak prerelease.'
			},
			{
				name: 'Tangent',
				version: '0.1.1',
				source: 'https://github.com/davidjbeveridge/tangent/releases/tag/v0.1.1',
				note: 'Ctrl+B hid the sidebar while leaving the title bar visible. An early release that already documents Linux tests for split view and session restore.'
			},
			{
				name: 'Acira',
				version: '0.1.0-beta.14.8',
				source:
					'https://github.com/Acira-dev/AciraBrowserUpdates/releases/tag/v0.1.0-beta.14.8-linux-d11f73cc',
				note: 'Ctrl+S collapsed the sidebar down to a slim strip of icons in the x86-64 AppImage.'
			}
		]
	},
	{
		heading: 'Kept bars or quirks on screen',
		items: [
			{
				name: '1zero',
				version: '2.1.3',
				source: 'https://www.1zero.app/browser',
				note: 'Reopening the closed tab worked, and popped up an achievement overlay across the page.'
			},
			{
				name: 'Nova',
				version: '1.5.3',
				source: 'https://github.com/unitybtw/nova-browser/releases/tag/v1.5.3',
				note: 'The Debian package reopened tabs in a horizontal strip, and the address and tab bars stayed visible after Ctrl+S.'
			},
			{
				name: 'Pola',
				version: '1.3.0',
				source: 'https://github.com/tapeo/pola-browser-app/releases/tag/v1.3.0',
				note: 'The sidebar stayed on screen after Ctrl+S. Fast typing dropped characters in Find, while slower typing matched normally.'
			},
			{
				name: 'Shiira',
				version: '1.0.0',
				source: 'https://github.com/skonester/Shiira/releases/tag/v1.0.0',
				note: 'Ctrl+S left the address bar in view on the Debian package. An AppImage is also available.'
			},
			{
				name: 'Swell',
				version: '0.55.0-alpha',
				source: 'https://github.com/ivantacca/swell/releases/tag/v0.55.0-alpha',
				note: 'Ctrl+Shift+T opened a command bar instead of bringing the closed tab back, even though tab restore is listed among its features.'
			}
		]
	},
	{
		heading: 'Ctrl+S opened a save dialog instead',
		items: [
			{
				name: 'Blanc',
				version: '161.0.8219.976',
				source: 'https://github.com/bnfy/blanc/releases/tag/chromium-beta-linux-161.0.8219.976',
				note: 'Tested the separate Chromium beta for Linux, which installs alongside regular Blanc.'
			},
			{
				name: 'Hilal',
				version: 'Nightly',
				source: 'https://github.com/VastSea0/hilal-browser/releases/tag/nightly',
				note: 'An experimental Firefox ESR browser (build 20261223105248); Nightly builds change frequently.'
			},
			{
				name: 'myArc',
				version: '1.1.0',
				source: 'https://github.com/bitbonsai/myarc/releases/tag/v1.1.0',
				note: 'Tab restore worked, and the sidebar includes an Import from Arc option we did not test. Offers Debian and RPM packages for x64 and ARM64.'
			},
			{
				name: 'Ressac',
				version: '0.1.43',
				source: 'https://github.com/kodolaHQ/Ressac/releases/tag/v0.1.43',
				note: 'The AppImage ran with a sidebar and bottom search bar, and kept our scroll position when returning to the first tab.'
			},
			{
				name: 'Sval',
				version: '0.1.0-rc.15',
				source: 'https://sval.app/download/',
				note: 'Tested the tarball; Debian, RPM, and Arch packages are also offered. Closing the second tab returned straight to our highlight in the first.'
			},
			{
				name: 'Viola',
				version: '0.2.10',
				source: 'https://github.com/nmcmil/Viola-Downloads/releases/tag/v0.2.10',
				note: 'Tested the Debian package (an RPM is available too), and returning to the first tab kept our place.'
			},
			{
				name: 'Yalqen',
				version: '0.5.32',
				source: 'https://github.com/YSamed/yalqen/releases/tag/v0.5.32',
				note: 'The AppImage restored the closed tab normally and offers both x64 and ARM64 Linux builds.'
			}
		]
	}
];
