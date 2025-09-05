import * as React from 'react'
import {
	Calculator,
	Calendar,
	CreditCard,
	Settings,
	Smile,
	User
} from 'lucide-react'
import {
	CommandDialog,
	CommandEmpty,
	CommandGroup,
	CommandInput,
	CommandItem,
	CommandList,
	CommandSeparator,
	CommandShortcut
} from '@/components/ui/command'
import { getUserActions } from '@/lib/user.actions'
import { store } from '@/lib/storage'
import { UserAction } from '@/lib/types'
import { onMessage } from '@/lib/messaging'

export function CommandPalette() {
	const [open, setOpen] = React.useState(false)
	const [userActions, setUserActions] = React.useState<UserAction[]>([])
	const [showKeybindings, setShowKeybindings] = React.useState(true)

	// React.useEffect(() => {
	// 	const down = (e: KeyboardEvent) => {
	// 		if (e.key === 'j' && (e.metaKey || e.ctrlKey)) {
	// 			e.preventDefault()
	// 			setOpen((open) => !open)
	// 		}
	// 	}

	// 	document.addEventListener('keydown', down)
	// 	return () => document.removeEventListener('keydown', down)
	// }, [])

	React.useEffect(() => {
		// onMessage returns a function to remove the listener, which we can call in the cleanup function
		const removeListener = onMessage('toggleMainDialog', () => {
			setOpen((open) => !open)
		})
		return () => removeListener()
	}, [])

	React.useEffect(() => {
		if (!open) return
		store.showKeybindings.getValue().then(setShowKeybindings)
		getUserActions().then(setUserActions)
		const onWatch = store.showKeybindings.watch(setShowKeybindings)
		return () => onWatch()
	}, [open])

	return (
		<>
			<p className='text-muted-foreground text-sm'>
				Press{' '}
				<kbd className='bg-muted text-muted-foreground pointer-events-none inline-flex h-5 items-center gap-1 rounded border px-1.5 font-mono text-[10px] font-medium opacity-100 select-none'>
					<span className='text-xs'>⌘</span>J
				</kbd>
			</p>
			<CommandDialog open={open} onOpenChange={setOpen}>
				<CommandInput placeholder='Type a command or search...' />
				<CommandList>
					<CommandEmpty>No results found.</CommandEmpty>
					<CommandGroup heading='Quick Actions'>
						{userActions.map((action) => (
							<CommandItem
								key={action.id}
								value={action.title}
								onSelect={() => {
									action.handler()
									setOpen(false)
								}}>
								<span className='flex-1 truncate px-3 text-start'>
									{action.title}
								</span>
								{action.keybinding && showKeybindings && (
									<div className='flex items-center space-x-2'>
										{action.keybinding.map((key, i) => (
											<div>
												<kbd
													key={key}
													className='px-2 py-1 text-foreground bg-accent rounded text-sm text-center'>
													{key}
												</kbd>
												<span>
													{action.keybinding
														?.length &&
													i <
														action.keybinding
															.length -
															1
														? '+'
														: ''}
												</span>
											</div>
										))}
									</div>
								)}
							</CommandItem>
						))}
					</CommandGroup>
					<CommandSeparator />
					<CommandGroup heading='Settings'>
						<CommandItem>
							<User />
							<span>Profile</span>
							<CommandShortcut>⌘P</CommandShortcut>
						</CommandItem>
						<CommandItem>
							<CreditCard />
							<span>Toggle Theme</span>
							<CommandShortcut>⌘T</CommandShortcut>
						</CommandItem>
						<CommandItem>
							<Settings />
							<span>Settings</span>
							<CommandShortcut>⌘S</CommandShortcut>
						</CommandItem>
					</CommandGroup>
				</CommandList>
			</CommandDialog>
		</>
	)
}
