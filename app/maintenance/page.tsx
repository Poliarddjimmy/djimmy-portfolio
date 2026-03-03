
export default function MaintenancePage() {
	return (
		<div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 dark:bg-black">
			<div className="bg-white dark:bg-zinc-900 rounded-xl shadow-lg p-8 flex flex-col items-center">
				<svg width="64" height="64" fill="none" viewBox="0 0 24 24" className="mb-4 text-yellow-500">
					<path fill="currentColor" d="M12 2a1 1 0 0 1 .92.606l8 18A1 1 0 0 1 20 22H4a1 1 0 0 1-.92-1.394l8-18A1 1 0 0 1 12 2Zm0 3.618L5.618 20h12.764L12 5.618ZM11 9h2v5h-2V9Zm0 6h2v2h-2v-2Z" />
				</svg>
				<h1 className="text-3xl font-bold mb-2 text-gray-900 dark:text-white">We'll be back soon!</h1>
				<p className="text-gray-600 dark:text-gray-300 mb-4 text-center max-w-md">
					Sorry for the inconvenience. We're performing some maintenance at the moment. We'll be back online shortly!
				</p>
				<span className="text-xs text-gray-400">&copy; {new Date().getFullYear()} djimmy-portfolio</span>
			</div>
		</div>
	);
}
