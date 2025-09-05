import { defineExtensionMessaging } from '@webext-core/messaging'
import { Permissions, PlatformInfo, Tab } from '@/lib/types'

interface ProtocolMap {
	userAction(data: {
		type:
			| 'newTab'
			| 'newWindow'
			| 'muteTab'
			| 'unmuteTab'
			| 'pinTab'
			| 'unpinTab'
			| 'addBookmark'
			| 'removeBookmark'
		tab?: Tab // We will need the tab info for updating its state
	}): void
	getActiveTab(): Promise<Tab>
	getPlatformInfo(): Promise<PlatformInfo>
	isBookmarked(data: { tab: Tab }): Promise<boolean>
	getPermissions(): Promise<Permissions>
	toggleMainDialog(): void
}

export const { sendMessage, onMessage } =
	defineExtensionMessaging<ProtocolMap>()
