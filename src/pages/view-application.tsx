import Card from '@/components/elements/card';
import JobDetailCard from '@/components/elements/job-detail-card';
import Modal from '@/components/elements/modal';
import StatusHistoryCard from '@/components/elements/status-history-card';
import UserProfileCard from '@/components/elements/user-profile-card';
import {
	Breadcrumb,
	BreadcrumbItem,
	BreadcrumbLink,
	BreadcrumbList,
	BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { useApplicationData } from '@/hooks/useApplicationData';
import { useApplicationRejectionData } from '@/hooks/useApplicationRejectionData';
import { useApplicationStatusData } from '@/hooks/useApplicationStatusData';
import { useApplicationStatusHistoryData } from '@/hooks/useApplicationStatusHistoryData';
import { useJobData } from '@/hooks/useJobData';
import { Application } from '@/types/application';
import { ApplicationStatus } from '@/types/application-status';
import { ApplicationStatusHistory } from '@/types/application-status-history';
import { Job } from '@/types/job';
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';

const ViewApplication = () => {
	const { id } = useParams();
	const { getApplicationStatuses } = useApplicationStatusData();
	const { getApplicationById, updateApplication } = useApplicationData();
	const { getJobById } = useJobData();
	const {
		getApplicationStatusHistoryByApplicationId,
		createApplicationStatusHistory,
	} = useApplicationStatusHistoryData();

	const { createApplicationRejection } = useApplicationRejectionData();

	const [proceedToStatus, setProceedToStatus] = useState<
		ApplicationStatus | undefined
	>(undefined);
	const [rejectToStatus, setRejectToStatus] = useState<
		ApplicationStatus | undefined
	>(undefined);
	const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

	const [application, setApplication] = useState<Application | null>(null);
	const [job, setJob] = useState<Job | null>(null);
	const [statusHistory, setStatusHistory] = useState<
		ApplicationStatusHistory[] | null
	>(null);

	useEffect(() => {
		const fetchApplicationData = async (applicationId: string) => {
			const statusResponse = await getApplicationStatuses();
			if (!statusResponse.isSuccess || !statusResponse.data) return;

			const applicationResponse = await getApplicationById(applicationId);
			if (!applicationResponse.isSuccess || !applicationResponse.data)
				return;

			setApplication(applicationResponse.data);

			updateNextStatuses(
				applicationResponse.data.ApplicationStatus,
				statusResponse.data
			);

			await fetchJob(applicationResponse.data.Job.id);
			await fetchStatusHistory(applicationId);
		};

		const updateNextStatuses = (
			status: ApplicationStatus,
			statuses: ApplicationStatus[]
		) => {
			if (status.proceed_to_status_id) {
				const statusIndex = statuses.find(
					(s) => s.id === status.proceed_to_status_id
				);
				if (statusIndex) {
					setProceedToStatus(statusIndex);
				}
			}
			if (status.reject_to_status_id) {
				const statusIndex = statuses.find(
					(s) => s.id === status.reject_to_status_id
				);
				if (statusIndex) {
					setRejectToStatus(statusIndex);
				}
			}
		};

		const fetchJob = async (jobId: string) => {
			const jobResponse = await getJobById(jobId);
			if (jobResponse.isSuccess && jobResponse.data) {
				setJob(jobResponse.data);
			}
		};

		const fetchStatusHistory = async (applicationId: string) => {
			const statusHistoryResponse =
				await getApplicationStatusHistoryByApplicationId(applicationId);
			if (statusHistoryResponse.isSuccess && statusHistoryResponse.data) {
				setStatusHistory(statusHistoryResponse.data);
			}
		};

		if (id) {
			fetchApplicationData(id);
		}
	}, [
		id,
		getApplicationById,
		getApplicationStatuses,
		getJobById,
		getApplicationStatusHistoryByApplicationId,
	]);

	if (job === null || application === null) {
		return <div>Loading...</div>;
	}

	const handleDownload = () => {
		const link = document.createElement('a');
		link.href = application.CV.file;
		link.download = 'cv.pdf';
		document.body.appendChild(link);
		link.click();
		document.body.removeChild(link);
	};

	const showRejectionReason = async () => {
		setIsModalOpen(true);
	};

	const handleReject = async (data: {
		rejection_reason_id: number;
		rejection_reason?: string;
	}) => {
		const rejectionResult = await createApplicationRejection({
			application_id: application.id,
			rejection_reason_id: data.rejection_reason_id,
			rejection_reason: data.rejection_reason,
		});
		if (rejectionResult.isSuccess) {
			const result = await updateApplication(application.id, {
				company_id: application.company_id,
				user_id: application.user_id,
				job_id: application.job_id,
				referred_by: application.referred_by ?? undefined,
				cv_id: application.cv_id,
				is_public: application.is_public,
				application_status_id: rejectToStatus?.id,
			});
			if (result.isSuccess) {
				const statusResult = await createApplicationStatusHistory({
					application_id: application.id,
					application_status_id: rejectToStatus?.id,
				});
				if (statusResult.isSuccess) {
					window.location.reload();
				}
			}
		}
	};

	const handleProceed = async () => {
		const result = await updateApplication(application.id, {
			company_id: application.company_id,
			user_id: application.user_id,
			job_id: application.job_id,
			referred_by: application.referred_by ?? undefined,
			cv_id: application.cv_id,
			is_public: application.is_public,
			application_status_id: proceedToStatus?.id,
		});
		if (result.isSuccess) {
			const statusResult = await createApplicationStatusHistory({
				application_id: application.id,
				application_status_id: proceedToStatus?.id,
			});
			if (statusResult.isSuccess) {
				window.location.reload();
			}
		}
	};

	return (
		<div className='flex flex-col flex-1 max-w-[1260px] gap-4'>
			<Breadcrumb>
				<BreadcrumbList>
					<BreadcrumbItem>
						<BreadcrumbLink href='/dashboard/applications'>
							Applications
						</BreadcrumbLink>
					</BreadcrumbItem>
					<BreadcrumbSeparator />
					<BreadcrumbItem>View Application</BreadcrumbItem>
				</BreadcrumbList>
			</Breadcrumb>
			<div className='grid grid-cols-1 gap-8 xl:grid-cols-2'>
				<div className='flex flex-col gap-4'>
					<UserProfileCard
						name={`${application.User.first_name} ${application.User.last_name}`}
						status={application.ApplicationStatus.name}
						onDownload={handleDownload}
						proceedStatus={proceedToStatus}
						rejectStatus={rejectToStatus}
						handleProceed={handleProceed}
						handleReject={showRejectionReason}
						showActions
					/>
					{application.referred_by !== null && (
						<>
							<h3 className='mt-4 text-xl font-semibold'>
								Referral
							</h3>
							<Card>
								<div className='flex flex-row items-center justify-center'>
									<div className='flex flex-1'>
										{`${application.ReferredBy.first_name} ${application.ReferredBy.last_name}`}
									</div>
									<div>
										<Link
											to={'https://www.linkedin.com'}
											className='text-blue-500'>
											View LinkedIn Profile
										</Link>
									</div>
								</div>
							</Card>
						</>
					)}
					{application.Endorsements.length > 0 && (
						<>
							<h3 className='mt-4 text-xl font-semibold'>
								Endorsements
							</h3>
							{application.Endorsements.map((endorsement) => (
								<Card key={endorsement.id}>
									<div className='flex flex-row items-center justify-center'>
										<div className='flex flex-1'>
											{`${endorsement.Endorser?.first_name} ${endorsement.Endorser?.last_name}`}
										</div>
										<div>
											<Link
												to={'https://www.linkedin.com'}
												className='text-blue-500'>
												View LinkedIn Profile
											</Link>
										</div>
									</div>
								</Card>
							))}
						</>
					)}
					<h3 className='mt-4 text-xl font-semibold'>
						Status History
					</h3>
					{statusHistory && (
						<StatusHistoryCard history={statusHistory} />
					)}
				</div>
				<div className='flex flex-col gap-4'>
					{job && <JobDetailCard job={job} />}
				</div>
			</div>
			<Modal
				isOpen={isModalOpen}
				onClose={() => setIsModalOpen(false)}
				onConfirm={handleReject}
				title={'Rejection Reason'}
			/>
		</div>
	);
};

export default ViewApplication;
