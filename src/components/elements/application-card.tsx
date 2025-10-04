import Card from '@/components/elements/card';
import { Application } from '@/types/application';
import {
	IconCircleChevronRight,
	IconThumbUpFilled,
	IconUsers,
} from '@tabler/icons-react';

const ApplicationCard = ({
	application,
	onNavigate,
}: {
	application: Application;
	onNavigate: (id: string) => void;
}) => (
	<Card key={application.id}>
		<div className='flex flex-col flex-1 w-full gap-2 p-2'>
			<span className='text-lg'>
				{application.User.first_name} {application.User.last_name}
			</span>
			<div className='flex flex-row justify-between flex-1 w-full mb-6'>
				<span className='text-md'>Applied: 2024-08-01</span>
				<span className='text-md'>
					Status: {application.ApplicationStatus.name}
				</span>
			</div>
			<div className='flex flex-row justify-between flex-1 w-full gap-4'>
				<div className='flex flex-row gap-2'>
					<IconThumbUpFilled size={20} /> 20
				</div>
				<div className='flex flex-row gap-2'>
					<IconUsers size={20} /> John Smith
				</div>
				<div className='flex flex-1'></div>
				<div>
					<IconCircleChevronRight
						className='cursor-pointer'
						onClick={() => onNavigate(application.id)}
					/>
				</div>
			</div>
		</div>
	</Card>
);

export default ApplicationCard;
