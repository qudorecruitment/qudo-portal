import ProfilePicture from './profile-picture';

interface HeaderProps {
	title: string;
}

const Header = ({ title }: HeaderProps) => {
	return (
		<header className='p-4 bg-white shadow'>
			<div className='flex items-center justify-between'>
				<h1 className='text-xl font-bold'>{title}</h1>
				<div className='flex flex-row items-center justify-center gap-4'>
					<ProfilePicture />
				</div>
			</div>
		</header>
	);
};

export default Header;
