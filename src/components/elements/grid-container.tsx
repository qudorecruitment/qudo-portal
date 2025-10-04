interface GridContainerProps {
	children: React.ReactNode;
}

const GridContainer: React.FC<GridContainerProps> = ({ children }) => {
	return (
		<div className='flex-1 p-4'>
			<div className='grid grid-cols-1 gap-4 xs:grid-cols-2 md:grid-cols-3'>
				{children}
			</div>
		</div>
	);
};

export default GridContainer;
