import Card from '@/components/elements/card';
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from '@/components/ui/table';
import { useJobData } from '@/hooks/useJobData';
import { Company } from '@/types/company';
import { Job } from '@/types/job';
import { IconCircleChevronRight, IconEdit } from '@tabler/icons-react';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const RecentJobsCard = ({ company }: { company: Company }) => {
	const navigate = useNavigate();
	const { getJobsByCompanyId } = useJobData();
	const [jobs, setJobs] = useState<Job[]>([]);

	useEffect(() => {
		const getJobs = async () => {
			if (company) {
				const response = await getJobsByCompanyId(
					company.id.toString()
				);
				setJobs(response.data as Job[]);
			}
		};
		getJobs();
	}, [getJobsByCompanyId, company]);

	return (
		<Card>
			<Table>
				<TableHeader>
					<TableRow>
						<TableHead>Code</TableHead>
						<TableHead>Title</TableHead>
						<TableHead className='hidden lg:table-cell'>
							Status
						</TableHead>
						<TableHead className='hidden text-right xl:table-cell'>
							Views
						</TableHead>
						<TableHead className='hidden text-right xl:table-cell'>
							Favourites
						</TableHead>
						<TableHead className='hidden text-right xl:table-cell'>
							Applications
						</TableHead>
						<TableHead className='hidden text-right 2xl:table-cell'>
							Salary
						</TableHead>
						<TableHead></TableHead>
						<TableHead></TableHead>
					</TableRow>
				</TableHeader>
				<TableBody>
					{jobs
						?.sort((a, b) => parseInt(b.id) - parseInt(a.id))
						.slice(0, 5)
						.map((job) => {
							return (
								<TableRow key={job.id}>
									<TableCell className='block overflow-hidden text-ellipsis'>
										{job.code}
									</TableCell>
									<TableCell>{job.title}</TableCell>
									<TableCell className='hidden lg:table-cell'>
										{job.JobStatus?.name}
									</TableCell>
									<TableCell className='hidden text-right xl:table-cell'>
										{job.JobViews ? job.JobViews.length : 0}
									</TableCell>
									<TableCell className='hidden text-right xl:table-cell'>
										{job.JobFavourites
											? job.JobFavourites.length
											: 0}
									</TableCell>
									<TableCell className='hidden text-right xl:table-cell'>
										{job.Applications
											? job.Applications.length
											: 0}
									</TableCell>
									<TableCell className='hidden text-right 2xl:table-cell'>
										{job.min_salary}
										{job.max_salary !== null
											? ` - ${job.max_salary}`
											: ''}
									</TableCell>
									<TableCell>
										<IconEdit
											size={20}
											className='cursor-pointer'
											onClick={() =>
												navigate(
													`/dashboard/jobs/edit/${job.id}`
												)
											}
										/>
									</TableCell>
									<TableCell>
										<IconCircleChevronRight
											size={20}
											className='cursor-pointer'
											onClick={() =>
												navigate(
													`/dashboard/jobs/view/${job.id}`
												)
											}
										/>
									</TableCell>
								</TableRow>
							);
						})}
				</TableBody>
			</Table>
		</Card>
	);
};

export default RecentJobsCard;
