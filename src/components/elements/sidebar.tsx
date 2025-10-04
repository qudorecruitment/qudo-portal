import { Link } from 'react-router-dom';

const Sidebar = () => {
	return (
		<aside className='w-64 text-black'>
			<div className='flex items-center justify-start gap-2 p-4'>
				<img
					src='/icon.png'
					alt='Logo'
					className='w-[48px] aspect-auto'
				/>
				<div className='text-gray-600'>
					<div className='text-sm'>Gary Connell</div>
					<div className='overflow-hidden text-xs text-ellipsis line-clamp-1 whitespace-nowrap'>
						abcdefghijklm@nopqrstuvwxyzab
					</div>
				</div>
			</div>
			<nav>
				<ul>
					<li>
						<Link
							to='/dashboard'
							className='block px-6 py-3 text-xl hover:bg-[#003e99]'>
							Home
						</Link>
					</li>
					<li>
						<Link
							to='/dashboard/jobs'
							className='block px-6 py-3 text-xl hover:bg-[#003e99]'>
							Jobs
						</Link>
					</li>
					<li>
						<Link
							to='/dashboard/applications'
							className='block px-6 py-3 text-xl hover:bg-[#003e99]'>
							Applications
						</Link>
					</li>
					<li>
						<Link
							to='/dashboard/profile'
							className='block px-6 py-3 text-xl hover:bg-[#003e99]'>
							Profile
						</Link>
					</li>
				</ul>
			</nav>
		</aside>
	);
};

export default Sidebar;
