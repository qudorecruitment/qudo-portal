interface DropDownProps {
	value: number | undefined;
	onChange: (event: React.ChangeEvent<HTMLSelectElement>) => void;
	data: any[];
	type?: string;
	name: string;
}

const DropDown = ({ value, onChange, data, type, name }: DropDownProps) => {
	const sortedData = [...data].sort((a, b) => a.name.localeCompare(b.name));

	return (
		<select
			name={name}
			id={name}
			value={value ?? ''}
			onChange={onChange}
			className='form-select flex-1 bg-[#fcfcfc] px-4 py-2 w-full border-[1px] border-[#cacaca] rounded-xl text-[#102031] shadow-sm appearance-none bg-no-repeat overflow-ellipsis'>
			{type && (
				<option
					value=''
					disabled>
					-- Select a {type} --
				</option>
			)}
			{sortedData.map((item) => (
				<option
					key={item.id}
					value={item.id}>
					{item.name}
				</option>
			))}
		</select>
	);
};

export default DropDown;
