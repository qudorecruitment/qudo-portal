import { Link } from 'react-router-dom';

const NotFound = () => {
	return (
		<div className='flex flex-col items-center justify-center flex-1 w-full h-full gap-4 min-h-dvh'>
			<h1 className='text-2xl font-semibold'>404 - Page not found</h1>
			<Link
				className='text-[#2581ec] text-xl'
				to={'/'}>
				Go Home
			</Link>
		</div>
	);
};

export default NotFound;
