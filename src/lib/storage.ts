// Note the local: prefix, which is used to store the data in local storage
const showKeybindings = storage.defineItem<boolean>('local:showKeybindings', {
	defaultValue: true,
	fallback: true,
	version: 1
})

export const store = {
	showKeybindings
}
