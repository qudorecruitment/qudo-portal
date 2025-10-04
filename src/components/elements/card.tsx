interface CardProps {
	children?: React.ReactNode;
}

const Card = ({ children }: CardProps) => {
	return (
		<div className='flex flex-col w-full gap-4 p-4 border shadow-lg rounded-xl max-w-[1260px]'>
			{children}
		</div>
	);
};

export default Card;
