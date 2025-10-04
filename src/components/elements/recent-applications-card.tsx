import Card from '@/components/elements/card';
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from '@/components/ui/table';
import { useApplicationData } from '@/hooks/useApplicationData';
import { Application } from '@/types/application';
import { Company } from '@/types/company';
import { IconCheck, IconCircleChevronRight, IconX } from '@tabler/icons-react';
import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const RecentApplicationsCard = ({ company }: { company: Company }) => {
	const navigate = useNavigate();

	const { getApplicationByCompanyId } = useApplicationData();
	const [applications, setApplications] = useState<Application[] | null>(
		null
	);

	const fetchApplications = useCallback(async () => {
		if (company) {
			const response = await getApplicationByCompanyId(company.id);
			if (response.isSuccess && response.data) {
				setApplications(response.data);
			}
		}
	}, [company, getApplicationByCompanyId]);

	useEffect(() => {
		fetchApplications();
	}, [fetchApplications]);

	return (
		<Card>
			<Table>
				<TableHeader>
					<TableRow>
						<TableHead>Code</TableHead>
						<TableHead>Applicant</TableHead>
						<TableHead className='hidden lg:table-cell'>
							Title
						</TableHead>
						<TableHead className='hidden xl:table-cell'>
							Status
						</TableHead>
						<TableHead className='hidden text-center md:table-cell'>
							Referral
						</TableHead>
						<TableHead className='text-right'>
							<span className='hidden lg:inline-block'>
								Endorsements
							</span>
							<span className='inline-block lg:hidden'>
								Ends.
							</span>
						</TableHead>

						<TableHead className='hidden text-right 2xl:table-cell'>
							Salary
						</TableHead>
						<TableHead></TableHead>
					</TableRow>
				</TableHeader>
				<TableBody>
					{applications
						?.sort((a, b) => parseInt(b.id) - parseInt(a.id))
						.slice(0, 5)
						?.map((app) => {
							return (
								<TableRow key={app.id}>
									<TableCell className='block overflow-hidden text-ellipsis'>
										{app.Job.code}
									</TableCell>
									<TableCell>
										{app.User.first_name}{' '}
										{app.User.last_name}
									</TableCell>
									<TableCell className='hidden lg:table-cell'>
										{app.Job.title}
									</TableCell>
									<TableCell className='hidden xl:table-cell'>
										{app.ApplicationStatus.name}
									</TableCell>
									<TableCell className='hidden text-right md:table-cell'>
										{app.referred_by === null ? (
											<div className='flex justify-center'>
												<IconX
													size={20}
													className='stroke-[4px] text-red-500'
												/>
											</div>
										) : (
											<div className='flex justify-center'>
												<IconCheck
													className='text-green-600 stroke-[4px]'
													size={20}
												/>
											</div>
										)}
									</TableCell>
									<TableCell className='text-right'>
										{app.Endorsements.length}
									</TableCell>

									<TableCell className='hidden text-right 2xl:table-cell'>
										{app.Job.min_salary}
										{app.Job.max_salary !== null
											? ` - ${app.Job.max_salary}`
											: ''}
									</TableCell>
									<TableCell>
										<IconCircleChevronRight
											className='cursor-pointer'
											onClick={() =>
												navigate(
													`/dashboard/applications/${app.id}`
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

export default RecentApplicationsCard;
