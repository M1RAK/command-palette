import { fetchHistory } from '@/lib/helpers'

export default defineContentScript({
	matches: ['<all_urls>'],

	async main(ctx) {
		const history = await fetchHistory(4)
		console.log('history:', history)
	}
})
