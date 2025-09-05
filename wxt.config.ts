import { defineConfig } from 'wxt'

// See https://wxt.dev/api/config.html
export default defineConfig({
	modules: ['@wxt-dev/module-react'],
	srcDir: 'src',
	manifest: {
		name: 'Command Palette',
		description: 'A command palette to quickly perform browser actions',
		permissions: ['storage'],
		optional_permissions: ['bookmarks'],
		commands: {
			toggleMainDialog: {
				suggested_key: {
					default: 'Alt+J'
				},
				description: 'Toggle the command palette.'
			}
		}
	}
})
