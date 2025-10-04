import { NavLink } from 'react-router-dom';

interface NavigationLinkProps {
	text: string;
	to?: string;
	end?: boolean;
	children?: React.ReactNode;
	onClick?: () => void;
	noHighlight?: boolean;
}

const NavigationLink = ({
	to,
	end,
	text,
	children,
	onClick,
	noHighlight,
}: NavigationLinkProps) => {
	const linkClassName = ({ isActive }) => {
		const baseClass =
			'flex flex-row items-center justify-start gap-3 px-2 py-3';
		if (noHighlight) {
			return `${baseClass} text-[#848787]`;
		}
		return isActive
			? `${baseClass} text-blue-600`
			: `${baseClass} text-[#848787]`;
	};

	return (
		<NavLink
			to={to ?? ''}
			onClick={onClick}
			end={end}
			className={linkClassName}>
			{children}
			<span className='text-md'>{text}</span>
		</NavLink>
	);
};

export default NavigationLink;
