interface ResponsiveContainerProps {
	children: React.ReactNode;
}

const ResponsiveContainer = ({ children }: ResponsiveContainerProps) => {
	return (
		<div className='grid grid-cols-1 gap-4 sm:grid-cols-2 md md:grid-cols-3'>
			{children}
		</div>
	);
};

export default ResponsiveContainer;
