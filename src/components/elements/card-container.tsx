interface CardContainerProps {
	children: React.ReactNode;
}

const CardContainer: React.FC<CardContainerProps> = ({ children }) => {
	return (
		<div className='flex flex-wrap w-full max-w-screen-xl p-4 mx-auto'>
			{children}
		</div>
	);
};

export default CardContainer;
