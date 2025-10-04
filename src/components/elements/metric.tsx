interface MetricProps {
	title: string;
	value: string;
	percentage: string;
	isPositive: boolean;
}

const Metric = ({ title, value, percentage, isPositive }: MetricProps) => {
	return (
		<>
			<h3 className='font-semibold text-md'>{title}</h3>
			<div className='flex flex-col items-center justify-center flex-1'>
				<span className='text-2xl font-semibold'>{value}</span>
				<span
					className={`text-2xl font-semibold ${
						isPositive ? 'text-green-700' : 'text-red-500'
					} `}>
					{percentage}
				</span>
			</div>
		</>
	);
};

export default Metric;
