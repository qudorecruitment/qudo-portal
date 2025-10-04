import Card from '@/components/elements/card';
import DropDown from '@/components/elements/drop-down';
import PrimaryButton from '@/components/elements/primary-button';
import TextInput from '@/components/elements/text-input';
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from '@/components/ui/table';
import { useApplicationData } from '@/hooks/useApplicationData';
import { useJobData } from '@/hooks/useJobData';
import { useStaticStore } from '@/stores/static-store';
import useAuthStore from '@/stores/useAuthStore';
import { Application } from '@/types/application';
import { IconCheck, IconCircleChevronRight, IconX } from '@tabler/icons-react';
import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Applications = () => {
	const { getApplications } = useApplicationData();
	const { getJobsByCompanyId } = useJobData();
	const [applications, setApplications] = useState<Application[] | null>(
		null
	);
	const [originalApplications, setOriginalApplications] = useState<
		Application[] | null
	>(null);
	const [search, setSearch] = useState<string>('');

	const [selectedSector, setSelectedSector] = useState<number | undefined>();
	const [selectedCity, setSelectedCity] = useState<number | undefined>();
	const [selectedJobStatus, setSelectedJobStatus] = useState<
		number | undefined
	>();

	const { company } = useAuthStore();
	const { cities, sectors, jobStatuses } = useStaticStore();
	const navigate = useNavigate();

	const fetchApplications = useCallback(async () => {
		if (company) {
			const response = await getApplications();
			if (response.isSuccess && response.data) {
				const jobsResponse = await getJobsByCompanyId(
					company.id.toString()
				);
				if (jobsResponse.isSuccess && jobsResponse.data) {
					const jobId = jobsResponse.data.map((job) => job.id);
					setApplications(
						response.data.filter((app) =>
							jobId.includes(app.Job.id)
						)
					);
					setOriginalApplications(
						response.data.filter((app) =>
							jobId.includes(app.Job.id)
						)
					);
				}
			}
		}
	}, [company, getApplications, getJobsByCompanyId]);

	useEffect(() => {
		fetchApplications();
	}, [fetchApplications]);

	const searchApplications = async () => {
		let applicationQuery = originalApplications;
		if (applicationQuery === null) return;
		if (search !== '') {
			applicationQuery = applicationQuery.filter((application) => {
				return (
					application.Job.title
						.toLowerCase()
						.includes(search.toLowerCase()) ||
					application.Job.code
						.toLowerCase()
						.includes(search.toLowerCase()) ||
					application.Job.description
						.toLowerCase()
						.includes(search.toLowerCase()) ||
					application.Job.short_description
						.toLowerCase()
						.includes(search.toLowerCase())
				);
			});
		}
		if (selectedSector !== undefined) {
			applicationQuery = applicationQuery.filter((application) => {
				return application.Job.sector_id === selectedSector;
			});
		}
		if (selectedCity !== undefined) {
			applicationQuery = applicationQuery.filter((application) => {
				return application.Job.city_id === selectedCity;
			});
		}
		if (selectedJobStatus !== undefined) {
			applicationQuery = applicationQuery.filter((application) => {
				return application.Job.job_status_id === selectedJobStatus;
			});
		}
		setApplications(applicationQuery);
	};

	const resetApplications = async () => {
		setSearch('');
		setSelectedSector(undefined);
		setSelectedCity(undefined);
		setSelectedJobStatus(undefined);
		setApplications(originalApplications);
	};

	return (
		<div>
			<div className='flex flex-col justify-start flex-1 w-full gap-4'>
				<h3 className='text-xl font-semibold'>Search Applications</h3>
				<div className='w-full max-w-[1260px] mb-4'>
					<Card>
						<div className='flex flex-1 flex-row gap-4 items-center justify-center mb-2'>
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
									onClick={searchApplications}
								/>
							</div>
							<div>
								<button
									className='py-2 px-6 rounded-lg bg-gray-200 font-medium items-center justify-center flex text-md'
									onClick={resetApplications}>
									Reset
								</button>
							</div>
						</div>
						<div className='flex flex-1 flex-row gap-4 items-center justify-start mb-2'>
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
			</div>
			<div>
				<h3 className='mb-4 text-xl font-semibold'>Applications</h3>
				{applications && applications.length === 0 && (
					<Card>
						<div className='flex items-center justify-center h-24'>
							<h3 className='text-lg font-semibold'>
								No Applications Found
							</h3>
						</div>
					</Card>
				)}
				{applications && applications.length > 0 && (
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
										City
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
									?.sort(
										(a, b) =>
											parseInt(b.id) - parseInt(a.id)
									)
									.map((app) => {
										const city = cities?.find(
											(city) =>
												city.id === app.Job.city_id
										);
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
													{city?.name}
												</TableCell>
												<TableCell className='hidden text-right md:table-cell'>
													{app.referred_by ===
													null ? (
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
				)}
			</div>
		</div>
	);
};

export default Applications;
