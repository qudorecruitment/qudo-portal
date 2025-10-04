import Card from '@/components/elements/card';
import { ApplicationStatusHistory } from '@/types/application-status-history';

const StatusHistoryCard = ({
	history,
}: {
	history: ApplicationStatusHistory[];
}) => (
	<>
		{history.map((stat) => (
			<Card key={stat.id}>
				<div className='flex flex-row items-center justify-between flex-1 w-full gap-2 p-2'>
					<span>{stat.ApplicationStatus.name}</span>
					<span>{new Date(stat.createdAt).toLocaleDateString()}</span>
				</div>
			</Card>
		))}
	</>
);

export default StatusHistoryCard;
