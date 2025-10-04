import { Outlet } from 'react-router-dom';

const AuthLayout = () => {
	return (
		<div className='flex items-center justify-center min-h-dvh bg-[#f4f5f7] p-6'>
			<div className='flex flex-col gap-4'>
				<img
					src='/logo.png'
					alt='Logo'
					className='w-[200px] self-center sm:w-[250px] aspect-auto'
				/>
				<Outlet />
			</div>
		</div>
	);
};

export default AuthLayout;
