import useAuthStore from '@/stores/useAuthStore';

const ProfilePicture = () => {
	const { company } = useAuthStore();

	if (company === undefined) return null;

	return (
		<div className='profile-picture'>
			<img
				src={company?.icon}
				alt='Profile Picture'
				className='w-8 h-8 rounded-full'
			/>
		</div>
	);
};

export default ProfilePicture;
