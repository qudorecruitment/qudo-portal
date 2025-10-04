type TextInputProps = {
	placeholder: string;
	value: string;
	onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
	type: 'text' | 'password';
	name: string;
	disabled?: boolean;
};

const TextInput = ({
	placeholder,
	value,
	onChange,
	type,
	name,
	disabled,
}: TextInputProps) => {
	return (
		<input
			name={name}
			id={name}
			type={type}
			value={value}
			onChange={onChange}
			placeholder={placeholder}
			autoCapitalize='off'
			autoComplete='email'
			disabled={disabled}
			inputMode='email'
			className={`flex-1 bg-[#fcfcfc] px-4 py-2 w-100 border-[1px] border-[#cacaca] rounded-lg text-[#102031] shadow-sm text-md`}
		/>
	);
};

export default TextInput;
