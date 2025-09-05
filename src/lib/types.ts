export type UserAction = {
	title: string
	id: string
	handler: () => void
	visible: boolean // To hide actions such as mute/unmute conditionally
	keybinding?: string[]
}

export type Tab = chrome.tabs.Tab
export type PlatformInfo = chrome.runtime.PlatformInfo
export type Permissions = chrome.permissions.Permissions
