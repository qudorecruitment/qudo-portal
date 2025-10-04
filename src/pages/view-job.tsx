import ApplicationCard from '@/components/elements/application-card';
import JobDetailCard from '@/components/elements/job-detail-card';
import {
	Breadcrumb,
	BreadcrumbItem,
	BreadcrumbLink,
	BreadcrumbList,
	BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { useApplicationData } from '@/hooks/useApplicationData';
import { useJobData } from '@/hooks/useJobData';
import { Application } from '@/types/application';
import { Job } from '@/types/job';
import { useEffect, useState } from 'react';
import 'react-quill-new/dist/quill.snow.css';
import { useNavigate, useParams } from 'react-router-dom';

const ViewJob = () => {
	const { id } = useParams();
	const { getJobById } = useJobData();
	const { getApplicationsByJobId } = useApplicationData();
	const navigate = useNavigate();
	const [job, setJob] = useState<Job | null>(null);
	const [applications, setApplications] = useState<Application[] | null>(
		null
	);

	useEffect(() => {
		(async () => {
			if (id) {
				const response = await getJobById(id);
				if (response.isSuccess && response.data) {
					setJob(response.data);
					const appResponse = await getApplicationsByJobId(id);
					if (appResponse.isSuccess && appResponse.data) {
						setApplications(appResponse.data);
					}
				}
			}
		})();
	}, [id, getJobById, getApplicationsByJobId]);

	if (job === null) {
		return <div>Loading...</div>;
	}

	return (
		<div className='flex flex-col flex-1 max-w-[1260px] gap-4'>
			<Breadcrumb>
				<BreadcrumbList>
					<BreadcrumbItem>
						<BreadcrumbLink href='/dashboard/jobs'>
							Jobs
						</BreadcrumbLink>
					</BreadcrumbItem>
					<BreadcrumbSeparator />
					<BreadcrumbItem>{job.title}</BreadcrumbItem>
				</BreadcrumbList>
			</Breadcrumb>
			<div className='grid grid-cols-1 gap-8 xl:grid-cols-2'>
				<div className='flex flex-col gap-4'>
					<JobDetailCard job={job} />
				</div>
				<div>
					{applications && applications.length > 0 && (
						<>
							<h1 className='mb-4 text-2xl font-semibold'>
								Applications
							</h1>
							<div className='flex flex-col flex-1 gap-4'>
								{applications.map((app) => (
									<ApplicationCard
										key={app.id}
										application={app}
										onNavigate={(appId) =>
											navigate(
												`/dashboard/applications/${appId}`
											)
										}
									/>
								))}
							</div>
						</>
					)}
				</div>
			</div>
		</div>
	);
};

export default ViewJob;
