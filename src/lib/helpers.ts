import { HistoryItem } from '@/lib/types'
import { sendMessage } from '@/lib/messaging'

export function fetchHistory(size: number): Promise<HistoryItem[]> {
	try {
		const history = sendMessage('getHistory', { size: size })
		return history
	} catch (error) {
		console.error('Error getting history', error)
		return Promise.resolve([])
	}
}
