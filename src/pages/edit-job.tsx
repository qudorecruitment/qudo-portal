import DropDown from '@/components/elements/drop-down';
import PrimaryButton from '@/components/elements/primary-button';
import TextInput from '@/components/elements/text-input';
import {
	Breadcrumb,
	BreadcrumbItem,
	BreadcrumbLink,
	BreadcrumbList,
	BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { useApplicationStatusData } from '@/hooks/useApplicationStatusData';
import { useJobData } from '@/hooks/useJobData';
import { useStaticStore } from '@/stores/static-store';
import useAuthStore from '@/stores/useAuthStore';
import { ApplicationStatus } from '@/types/application-status';
import { Job } from '@/types/job';
import { debounce } from 'lodash';
import { useCallback, useEffect, useRef, useState } from 'react';
import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';
import { useNavigate, useParams } from 'react-router-dom';

const EditJob = () => {
	const { id } = useParams();
	const shortDescriptionRef = useRef<ReactQuill>(null);
	const descriptionRef = useRef<ReactQuill>(null);
	const navigate = useNavigate();

	const { getJobByIdBase, updateJob } = useJobData();
	const [job, setJob] = useState<Job | null>(null);
	const [initialApplicationStatuses, setInitialApplicationStatuses] =
		useState<ApplicationStatus[]>([]);
	const { internalUser, company } = useAuthStore();
	const { getApplicationStatusRootsByCompanyId } = useApplicationStatusData();

	const { cities, sectors, contractTypes, locationTypes, jobStatuses } =
		useStaticStore();

	useEffect(() => {
		(async () => {
			if (id) {
				const response = await getJobByIdBase(id);
				if (response.isSuccess && response.data) {
					setJob(response.data);
				}
			}
		})();
	}, [id, getJobByIdBase]);

	useEffect(() => {
		(async () => {
			if (!company) {
				return;
			}
			const applicationStatuses =
				await getApplicationStatusRootsByCompanyId(company?.id);
			if (applicationStatuses.isSuccess && applicationStatuses.data) {
				setInitialApplicationStatuses(applicationStatuses.data);
			}
		})();
	}, [company, getApplicationStatusRootsByCompanyId]);

	const debouncedShortDescriptionUpdate = useCallback(
		debounce((newShortDescription: string) => {
			setJob((prev) =>
				prev
					? {
							...prev,
							short_description: newShortDescription,
					  }
					: null
			);
		}, 300), // 300ms delay
		[] // Empty dependency array since we don't want this to recreate
	);

	const debouncedDescriptionUpdate = useCallback(
		debounce((newDescription: string) => {
			setJob((prev) =>
				prev
					? {
							...prev,
							description: newDescription,
					  }
					: null
			);
		}, 300), // 300ms delay
		[] // Empty dependency array since we don't want this to recreate
	);

	const handleEditJob = async (e) => {
		e.preventDefault();
		if (id && job) {
			job.min_salary_value = parseInt(
				job.min_salary.replace('£', '').replace(',', '')
			);
			if (job.max_salary) {
				job.max_salary_value = parseInt(
					job.max_salary?.replace('£', '').replace(',', '')
				);
			} else {
				job.max_salary_value = undefined;
			}
			const result = await updateJob(id, {
				city_id: job.city_id,
				code: job.code,
				contract_type_id: job.contract_type_id,
				description: job.description,
				job_status_id: job.job_status_id,
				location_type_id: job.location_type_id,
				max_salary: job.max_salary,
				min_salary: job.min_salary,
				sector_id: job.sector_id,
				short_description: job.short_description,
				title: job.title,
				min_salary_value: job.min_salary_value,
				max_salary_value: job.max_salary_value,
				company_id: job.company_id,
				initial_application_status_id:
					job.initial_application_status_id,
				created_by: internalUser?.id,
				key_skill_1: job.key_skill_1 === '' ? null : job.key_skill_1,
				key_skill_2: job.key_skill_2 === '' ? null : job.key_skill_2,
				key_skill_3: job.key_skill_3 === '' ? null : job.key_skill_3,
				key_skill_4: job.key_skill_4 === '' ? null : job.key_skill_4,
				key_skill_5: job.key_skill_5 === '' ? null : job.key_skill_5,
			});
			if (result.isSuccess) {
				navigate('/dashboard/jobs');
			}
		}
	};

	const handleShortDescriptionFocus = () => {
		if (shortDescriptionRef.current) {
			const editor = shortDescriptionRef.current.getEditor();
			const length = editor.getLength();
			editor.setSelection(length, 0);
			shortDescriptionRef.current.focus();
		}
	};

	const handleDescriptionFocus = () => {
		if (descriptionRef.current) {
			const editor = descriptionRef.current.getEditor();
			const length = editor.getLength();
			editor.setSelection(length, 0);
			descriptionRef.current.focus();
		}
	};

	if (!job) {
		return <div>Loading...</div>;
	}

	return (
		<div className='flex flex-col gap-4 max-w-[1260px]'>
			<Breadcrumb>
				<BreadcrumbList>
					<BreadcrumbItem>
						<BreadcrumbLink href='/dashboard/jobs'>
							Jobs
						</BreadcrumbLink>
					</BreadcrumbItem>
					<BreadcrumbSeparator />
					<BreadcrumbItem>Edit Job</BreadcrumbItem>
				</BreadcrumbList>
			</Breadcrumb>
			<span>Edit your job below</span>
			<div className='flex items-center justify-start w-full'>
				<div className='flex-1 max-w-[650px]'>
					<form
						className='flex flex-col w-full gap-4'
						onSubmit={handleEditJob}>
						<label
							htmlFor='code'
							className='text-[#102031] text-md font-semibold -mb-3'>
							Code
						</label>
						<TextInput
							name='code'
							placeholder='Code'
							value={job.code}
							type='text'
							onChange={(e) =>
								setJob({ ...job, code: e.target.value })
							}
						/>
						<label
							htmlFor='title'
							className='text-[#102031] text-md font-semibold -mb-3'>
							Title
						</label>
						<TextInput
							name='title'
							placeholder='Title'
							value={job.title}
							type='text'
							onChange={(e) =>
								setJob({ ...job, title: e.target.value })
							}
						/>
						<label
							className='text-[#102031] text-md font-semibold -mb-3'
							onClick={handleShortDescriptionFocus}>
							Short Description
						</label>
						<ReactQuill
							ref={shortDescriptionRef}
							theme='snow'
							id='short_description'
							value={job.short_description}
							onChange={debouncedShortDescriptionUpdate}
							modules={{
								toolbar: [
									['bold', 'italic', 'underline'],
									['link'],
									[{ list: 'ordered' }, { list: 'bullet' }],
								],
							}}
							className='flex-1 bg-[#fcfcfc] w-100 rounded-lg text-[#102031] shadow-sm text-md [&_.ql-editor]:px-4 [&_.ql-editor]:py-6 [&_.ql-editor]:text-[16px] [&_.ql-container]:rounded-b-lg [&_.ql-toolbar]:rounded-t-lg'
						/>
						<label
							className='text-[#102031] text-md font-semibold -mb-3'
							onClick={handleDescriptionFocus}>
							Description
						</label>
						<ReactQuill
							ref={descriptionRef}
							theme='snow'
							value={job.description}
							onChange={debouncedDescriptionUpdate}
							id='description'
							modules={{
								toolbar: [
									['bold', 'italic', 'underline'],
									['link'],
									[{ list: 'ordered' }, { list: 'bullet' }],
								],
							}}
							className='flex-1 bg-[#fcfcfc] w-100 rounded-lg text-[#102031] shadow-sm text-md [&_.ql-editor]:px-4 [&_.ql-editor]:py-6 [&_.ql-editor]:text-[16px] [&_.ql-container]:rounded-b-lg [&_.ql-toolbar]:rounded-t-lg'
						/>
						<label
							htmlFor='city'
							className='text-[#102031] text-md font-semibold -mb-3'>
							City
						</label>
						<DropDown
							name='city'
							value={job.city_id}
							onChange={(e) => {
								const value =
									e.target.value === ''
										? undefined
										: parseInt(e.target.value);
								if (value) {
									setJob({ ...job, city_id: value });
								}
							}}
							data={cities}
							type='City'
						/>
						<label
							htmlFor='sector'
							className='text-[#102031] text-md font-semibold -mb-3'>
							Sector
						</label>
						<DropDown
							name='sector'
							value={job.sector_id}
							onChange={(e) => {
								const value =
									e.target.value === ''
										? undefined
										: parseInt(e.target.value);
								if (value) {
									setJob({ ...job, sector_id: value });
								}
							}}
							data={sectors}
							type='Sector'
						/>
						<label
							htmlFor='contract_type'
							className='text-[#102031] text-md font-semibold -mb-3'>
							Contract Type
						</label>
						<DropDown
							name='contract_type'
							value={job.contract_type_id}
							onChange={(e) => {
								const value =
									e.target.value === ''
										? undefined
										: parseInt(e.target.value);
								if (value) {
									setJob({ ...job, contract_type_id: value });
								}
							}}
							data={contractTypes}
							type='Contract Type'
						/>
						<label
							htmlFor='job_status'
							className='text-[#102031] text-md font-semibold -mb-3'>
							Job Status
						</label>
						<DropDown
							name='job_status'
							value={job.job_status_id}
							onChange={(e) => {
								const value =
									e.target.value === ''
										? undefined
										: parseInt(e.target.value);
								if (value) {
									setJob({ ...job, job_status_id: value });
								}
							}}
							data={jobStatuses}
							type='Job Status'
						/>
						<label
							htmlFor='location_type'
							className='text-[#102031] text-md font-semibold -mb-3'>
							Location Type
						</label>
						<DropDown
							name='location_type'
							value={job.location_type_id}
							onChange={(e) => {
								const value =
									e.target.value === ''
										? undefined
										: parseInt(e.target.value);
								if (value) {
									setJob({ ...job, location_type_id: value });
								}
							}}
							data={locationTypes}
							type='Location Type'
						/>
						<label
							htmlFor='min_salary'
							className='text-[#102031] text-md font-semibold -mb-3'>
							Minimum Salary
						</label>
						<TextInput
							name='min_salary'
							placeholder='Min Salary'
							value={job.min_salary}
							type='text'
							onChange={(e) =>
								setJob({ ...job, min_salary: e.target.value })
							}
						/>
						<label
							htmlFor='max_salary'
							className='text-[#102031] text-md font-semibold -mb-3'>
							Maximum Salary
						</label>
						<TextInput
							name='max_salary'
							placeholder='Max Salary'
							value={job.max_salary ?? ''}
							type='text'
							onChange={(e) =>
								setJob({ ...job, max_salary: e.target.value })
							}
						/>
						<label
							htmlFor='initial_application_status'
							className='text-[#102031] text-md font-semibold -mb-3'>
							Workflow
						</label>
						<select
							name='initial_application_status'
							id='initial_application_status'
							value={job.initial_application_status_id}
							onChange={(e) => {
								const value =
									e.target.value === ''
										? undefined
										: parseInt(e.target.value);
								if (value) {
									setJob({
										...job,
										initial_application_status_id: value,
									});
								}
							}}
							className='form-select flex-1 bg-[#fcfcfc] px-4 py-2 w-100 border-[1px] border-[#cacaca] rounded-xl text-[#102031] shadow-sm appearance-none bg-no-repeat'>
							<option
								value=''
								disabled>
								-- Select a Workflow --
							</option>
							{initialApplicationStatuses.map((status) => (
								<option
									key={status.id}
									value={status.id}>
									{status.flow_name}
								</option>
							))}
						</select>
						<h3 className='text-lg font-semibold'>
							(Optional) Specify Key Skills
						</h3>
						<TextInput
							name='key_skill_1'
							placeholder='Key Skill 1'
							value={job.key_skill_1 ?? ''}
							type='text'
							onChange={(e) =>
								setJob({ ...job, key_skill_1: e.target.value })
							}
						/>
						<TextInput
							name='key_skill_2'
							placeholder='Key Skill 2'
							value={job.key_skill_2 ?? ''}
							type='text'
							onChange={(e) =>
								setJob({ ...job, key_skill_2: e.target.value })
							}
						/>
						<TextInput
							name='key_skill_3'
							placeholder='Key Skill 3'
							value={job.key_skill_3 ?? ''}
							type='text'
							onChange={(e) =>
								setJob({ ...job, key_skill_3: e.target.value })
							}
						/>
						<TextInput
							name='key_skill_4'
							placeholder='Key Skill 4'
							value={job.key_skill_4 ?? ''}
							type='text'
							onChange={(e) =>
								setJob({ ...job, key_skill_4: e.target.value })
							}
						/>
						<TextInput
							name='key_skill_5'
							placeholder='Key Skill 5'
							value={job.key_skill_5 ?? ''}
							type='text'
							onChange={(e) =>
								setJob({ ...job, key_skill_5: e.target.value })
							}
						/>
						<PrimaryButton text='Update Job' />
					</form>
				</div>
			</div>
		</div>
	);
};

export default EditJob;
