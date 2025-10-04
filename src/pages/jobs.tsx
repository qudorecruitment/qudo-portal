import Card from '@/components/elements/card';
import DropDown from '@/components/elements/drop-down';
import PrimaryButton from '@/components/elements/primary-button';
import TextInput from '@/components/elements/text-input';
import { useApplicationStatusData } from '@/hooks/useApplicationStatusData';
import { useJobData } from '@/hooks/useJobData';
import { useStaticStore } from '@/stores/static-store';
import useAuthStore from '@/stores/useAuthStore';
import { ApplicationStatus } from '@/types/application-status';
import { Job } from '@/types/job';
import * as TablerIcons from '@tabler/icons-react';
import {
	IconCircleChevronRight,
	IconEdit,
	IconEye,
	IconHeartFilled,
} from '@tabler/icons-react';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Tooltip } from 'react-tooltip';

const Jobs = () => {
	const { company } = useAuthStore();
	const { getJobsByCompanyId } = useJobData();
	const { getApplicationStatusesByCompanyId } = useApplicationStatusData();
	const { cities, sectors, jobStatuses } = useStaticStore();

	const navigate = useNavigate();

	const [jobs, setJobs] = useState<Job[]>([]);
	const [originalJobs, setOriginalJobs] = useState<Job[]>([]);
	const [flattened, setFlattened] = useState<
		FlattenedStatus[][] | undefined
	>();

	const [search, setSearch] = useState<string>('');

	const [selectedSector, setSelectedSector] = useState<number | undefined>();
	const [selectedCity, setSelectedCity] = useState<number | undefined>();
	const [selectedJobStatus, setSelectedJobStatus] = useState<
		number | undefined
	>();

	interface FlattenedStatus {
		id: number;
		name: string;
		icon: string;
		title?: string;
		isCustom?: boolean;
	}

	const groupStatusFlows = (statuses: ApplicationStatus[]) => {
		const statusMap = new Map(
			statuses.map((status) => [status.id, status])
		);

		const rootStatuses = statuses.filter((status) => status.is_root);
		const flows: FlattenedStatus[][] = [];

		const traverseFlow = (
			statusId: number | undefined | null
		): FlattenedStatus[] => {
			if (statusId === undefined || statusId === null) return [];

			const status = statusMap.get(statusId);
			if (!status) return [];

			const currentFlow: FlattenedStatus[] = [
				{
					id: status.id,
					name: status.name,
					icon: status.icon,
					title: status.flow_name ?? undefined,
					isCustom: status.company_id ? true : false,
				},
			];

			// First traverse rejection path if it exists
			if (status.reject_to_status_id !== undefined) {
				currentFlow.push(...traverseFlow(status.reject_to_status_id));
			}

			// Then traverse proceed path
			if (status.proceed_to_status_id !== undefined) {
				currentFlow.push(...traverseFlow(status.proceed_to_status_id));
			}

			return currentFlow;
		};

		// Process each root status and its flow
		rootStatuses.forEach((rootStatus) => {
			const flow = traverseFlow(rootStatus.id);
			flows.push(flow);
		});

		setFlattened(flows);
	};

	useEffect(() => {
		(async () => {
			if (company) {
				const statusResult = await getApplicationStatusesByCompanyId(
					company.id
				);
				if (statusResult.isSuccess && statusResult.data) {
					groupStatusFlows(statusResult.data);
				}
			}
		})();
	}, [company, getApplicationStatusesByCompanyId]);

	const DynamicIcon = ({ name }: { name: string }) => {
		const IconCompanent = TablerIcons[name];
		if (!IconCompanent) {
			const IconQuestionMark = TablerIcons.IconQuestionMark;
			return <IconQuestionMark color={'#848787'} />;
		}

		return <IconCompanent color={'#848787'} />;
	};

	useEffect(() => {
		const getJobs = async () => {
			if (company) {
				const response = await getJobsByCompanyId(
					company.id.toString()
				);
				const jobResult = response.data as Job[];
				setJobs(jobResult);
				setOriginalJobs(jobResult);
			}
		};
		getJobs();
	}, [getJobsByCompanyId, company]);

	const searchJobs = async () => {
		let jobQuery = originalJobs;
		if (search !== '') {
			jobQuery = jobQuery.filter((job) => {
				return (
					job.title.toLowerCase().includes(search.toLowerCase()) ||
					job.code.toLowerCase().includes(search.toLowerCase()) ||
					job.description
						.toLowerCase()
						.includes(search.toLowerCase()) ||
					job.short_description
						.toLowerCase()
						.includes(search.toLowerCase())
				);
			});
		}
		if (selectedSector !== undefined) {
			jobQuery = jobQuery.filter((job) => {
				return job.sector_id === selectedSector;
			});
		}
		if (selectedCity !== undefined) {
			jobQuery = jobQuery.filter((job) => {
				return job.city_id === selectedCity;
			});
		}
		if (selectedJobStatus !== undefined) {
			jobQuery = jobQuery.filter((job) => {
				return job.job_status_id === selectedJobStatus;
			});
		}
		setJobs(jobQuery);
	};

	const resetJobs = async () => {
		setSearch('');
		setSelectedSector(undefined);
		setSelectedCity(undefined);
		setSelectedJobStatus(undefined);
		setJobs(originalJobs);
	};

	return (
		<div className='flex flex-col justify-start flex-1 w-full gap-4'>
			<h3 className='text-xl font-semibold'>Search Jobs</h3>
			<div className='w-full max-w-[1260px] mb-4'>
				<Card>
					<div className='flex flex-row items-center justify-center flex-1 gap-4 mb-2'>
						<div className='flex flex-1'>
							<TextInput
								placeholder='Search...'
								type='text'
								name='search'
								value={search}
								onChange={(e) => setSearch(e.target.value)}
							/>
						</div>
						<div>
							<PrimaryButton
								text='Search'
								onClick={searchJobs}
							/>
						</div>
						<div>
							<button
								className='flex items-center justify-center px-6 py-2 font-medium bg-gray-200 rounded-lg text-md'
								onClick={resetJobs}>
								Reset
							</button>
						</div>
					</div>
					<div className='flex flex-row items-center justify-start flex-1 gap-4 mb-2'>
						<div>
							<label
								htmlFor='sector'
								className='text-lg'>
								Sector:{' '}
							</label>
						</div>
						<div className='flex flex-1'>
							<DropDown
								name='sector'
								value={selectedSector}
								onChange={(e) => {
									const value =
										e.target.value === ''
											? undefined
											: parseInt(e.target.value);
									setSelectedSector(value);
								}}
								data={sectors}
								type='Sector'
							/>
						</div>
						<div>
							<label
								htmlFor='city'
								className='text-lg'>
								City:{' '}
							</label>
						</div>
						<div className='flex flex-1'>
							<DropDown
								name='city'
								value={selectedCity ?? undefined}
								onChange={(e) => {
									const value =
										e.target.value === ''
											? undefined
											: parseInt(e.target.value);
									setSelectedCity(value);
								}}
								data={cities}
								type='City'
							/>
						</div>
						<div>
							<label
								htmlFor='job-status'
								className='text-lg'>
								Job Status:{' '}
							</label>
						</div>
						<div className='flex flex-1'>
							<DropDown
								name='job-status'
								value={selectedJobStatus ?? undefined}
								onChange={(e) => {
									const value =
										e.target.value === ''
											? undefined
											: parseInt(e.target.value);
									setSelectedJobStatus(value);
								}}
								data={jobStatuses}
								type='Job Status'
							/>
						</div>
					</div>
				</Card>
			</div>
			<div className='flex max-w-[1260px] w-full items-end justify-end flex-1 mb-4'>
				<PrimaryButton
					text='Create New Job'
					onClick={() => navigate('/dashboard/jobs/create')}
				/>
			</div>
			<div>
				{jobs.length === 0 && (
					<Card>
						<div className='flex items-center justify-center h-24'>
							<h3 className='text-lg font-semibold'>
								No Jobs Found
							</h3>
						</div>
					</Card>
				)}
				{jobs.map((job) => (
					<div
						className='mb-4'
						key={job.id}>
						<Card>
							<div className='flex flex-row p-4'>
								<div className='flex flex-col items-start justify-center flex-1 gap-2'>
									<h4 className='text-lg font-semibold'>
										{job.title}
									</h4>
									<div className='flex flex-col gap-0 xl:gap-4 xl:flex-row'>
										<span>{job.code}</span>
										<span className='hidden xl:inline-block'>
											|
										</span>
										<span>{job.Sector.name}</span>
										<span className='hidden xl:inline-block'>
											|
										</span>
										<span>{job.City.name}</span>
										<span className='hidden xl:inline-block'>
											|
										</span>
										<span>
											{job.min_salary}{' '}
											{job.max_salary &&
												` - ${job.max_salary}`}
										</span>
									</div>
									<div className='flex flex-row gap-4'>
										<div className='flex flex-row items-center justify-center gap-2'>
											<IconEye size={20} />
											<span>{job.JobViews.length}</span>
										</div>
										<div className='flex flex-row items-center justify-center gap-2'>
											<IconHeartFilled size={20} />
											<span>
												{
													job.JobFavourites.filter(
														(f) => f.is_favourite
													).length
												}
											</span>
										</div>
									</div>
								</div>
								<div className='flex items-start justify-center mr-4 xl:items-center'>
									<span className='px-8 py-4 font-semibold text-blue-900 uppercase bg-blue-300 rounded-full'>
										{job.JobStatus.name}
									</span>
								</div>
							</div>
							<div className='flex flex-col gap-4 pb-4 pl-4 pr-4 xl:flex-row'>
								<div className='flex items-center justify-start'>
									<h2 className='pr-4 text-5xl'>
										{job.Applications.length}{' '}
									</h2>
									{job.Applications.length === 1
										? 'Candidate'
										: 'Candidates'}{' '}
								</div>
								<div className='flex items-center justify-start flex-1 gap-0 xl:gap-4 xl:justify-end'>
									{flattened
										?.find((flow) => {
											return (
												flow[0].id ===
												job.initial_application_status_id
											);
										})
										?.map((status, index, array) => (
											<div
												key={index}
												className='flex items-center flex-shrink-0 gap-0 xl:gap-2'>
												<div
													className='flex items-center gap-2 cursor-pointer'
													data-tooltip-id='tooltip'
													data-tooltip-content={
														status.name
													}>
													<Tooltip id='tooltip' />
													<DynamicIcon
														name={status.icon}
													/>
													{
														job.Applications.filter(
															(app) =>
																app.application_status_id ===
																status.id
														).length
													}
												</div>
												{index < array.length - 1 && (
													<div className='flex-shrink-0 px-2 text-gray-400'>
														|
													</div>
												)}
											</div>
										))}
								</div>
							</div>
							<div className='flex flex-row items-center justify-end gap-6'>
								<div
									className='flex flex-row gap-2 cursor-pointer'
									onClick={() =>
										navigate(
											`/dashboard/jobs/edit/${job.id}`
										)
									}>
									<IconEdit size={24} />
									Edit
								</div>
								<div
									className='flex flex-row gap-2 cursor-pointer'
									onClick={() =>
										navigate(
											`/dashboard/jobs/view/${job.id}`
										)
									}>
									<IconCircleChevronRight size={24} />
									View
								</div>
							</div>
						</Card>
					</div>
				))}
			</div>
		</div>
	);
};

export default Jobs;
