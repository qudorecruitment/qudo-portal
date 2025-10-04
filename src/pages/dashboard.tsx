import Card from '@/components/elements/card';
import RecentApplicationsCard from '@/components/elements/recent-applications-card';
import RecentJobsCard from '@/components/elements/recent-jobs-card';
import { useApplicationData } from '@/hooks/useApplicationData';
import { useJobData } from '@/hooks/useJobData';
import useAuthStore from '@/stores/useAuthStore';
import { Application } from '@/types/application';
import { Job } from '@/types/job';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
	const { getJobsByCompanyId } = useJobData();
	const { getApplicationByCompanyId } = useApplicationData();
	const [averageApplications, setAverageApplications] = useState<string>('');
	const { company } = useAuthStore();

	const [jobs, setJobs] = useState<Job[]>([]);
	const [applications, setApplications] = useState<Application[]>([]);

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

	useEffect(() => {
		const getApplications = async () => {
			if (company) {
				const response = await getApplicationByCompanyId(company.id);
				if (response.isSuccess && response.data) {
					setApplications(response.data);
				}
			}
		};

		getApplications();
	}, [getApplicationByCompanyId, company]);

	useEffect(() => {
		if (
			applications.length === 0 ||
			jobs.filter((j) => j.job_status_id === 1).length === 0
		) {
			setAverageApplications('0');
		} else {
			setAverageApplications(
				(
					applications.length /
					jobs.filter((j) => j.job_status_id === 1).length
				).toFixed(2)
			);
		}
	}, [applications, jobs, company]);

	return (
		<div className='flex flex-col justify-start flex-1 w-full'>
			<div className='mb-8'>
				<h1 className='text-2xl font-semibold'>Welcome back!</h1>
			</div>
			<div className='mb-8'>
				<Card>
					<div className='flex flex-row justify-between gap-4 p-4'>
						<div className='flex flex-row items-center justify-center'>
							<h2 className='pr-8 text-5xl'>
								{averageApplications}
							</h2>
							<p className='text-lg'>
								Average no. candidates per job
							</p>
						</div>
					</div>
				</Card>
			</div>
			<div className='grid grid-cols-1 gap-8 lg:grid-cols-2 max-w-[1260px] mb-8'>
				<Card>
					<div className='flex flex-row justify-between gap-4 p-4'>
						<div>
							<h2 className='pb-2 text-5xl'>
								{
									jobs.filter((j) => j.job_status_id === 1)
										.length
								}
							</h2>
							<p className='text-lg'>Open jobs</p>
							<p>{jobs.length} total jobs</p>
						</div>
						<div className='flex items-center justify-end'>
							<Link to={'/dashboard/jobs'}>View &rarr;</Link>
						</div>
					</div>
				</Card>
				<Card>
					<div className='flex flex-row justify-between gap-4 p-4'>
						<div>
							<h2 className='pb-2 text-5xl'>
								{
									applications.filter((j) =>
										[1, 2, 4].includes(
											j.application_status_id
										)
									).length
								}
							</h2>
							<p className='text-lg'>Active applications</p>
							<p>{applications.length} total applications</p>
						</div>
						<div className='flex items-center justify-end'>
							<Link to={'/dashboard/applications'}>
								View &rarr;
							</Link>
						</div>
					</div>
				</Card>
			</div>
			<div className='grid grid-cols-1 max-w-[1260px] mb-8'>
				{applications && applications.length > 0 && (
					<>
						<h3 className='mb-4 text-xl font-semibold'>
							Recent Applications
						</h3>
						<RecentApplicationsCard company={company!} />
					</>
				)}
			</div>
			<div className='grid grid-cols-1 max-w-[1260px]'>
				{jobs &&
					jobs.filter((job) => job.job_status_id === 1).length >
						0 && (
						<>
							<h3 className='mb-4 text-xl font-semibold'>
								Recent Jobs
							</h3>
							<RecentJobsCard company={company!} />
						</>
					)}
			</div>
		</div>
	);
};

export default Dashboard;
