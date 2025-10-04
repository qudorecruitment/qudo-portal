import { BeatLoader } from 'react-spinners';

interface PrimaryButtonProps {
	text: string;
	onClick?: () => void;
	loading?: boolean;
}

const PrimaryButton = ({ text, onClick, loading }: PrimaryButtonProps) => {
	return (
		<button
			disabled={loading}
			onClick={onClick}
			className='py-2 px-4 rounded-lg bg-[#2581ec] text-white font-medium items-center justify-center flex text-md'
			type='submit'>
			{loading ? (
				<BeatLoader
					color='white'
					size={8}
					className='py-1.5'
				/>
			) : (
				text
			)}
		</button>
	);
};

export default PrimaryButton;
