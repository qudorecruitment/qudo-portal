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
import { FormEvent, useEffect, useState } from 'react';
import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';
import { useNavigate } from 'react-router-dom';

const CreateJob = () => {
	const [code, setCode] = useState('');
	const [title, setTitle] = useState('');
	const [shortDescription, setShortDescription] = useState('');
	const [description, setDescription] = useState('');
	const [cityId, setCityId] = useState<number | undefined>();
	const [sectorId, setSectorId] = useState<number | undefined>();
	const [contractTypeId, setContractTypeId] = useState<number | undefined>();
	const [jobStatusId, setJobStatusId] = useState<number | undefined>();
	const [locationTypeId, setLocationTypeId] = useState<number | undefined>();
	const [minSalary, setMinSalary] = useState('');
	const [maxSalary, setMaxSalary] = useState('');
	const [initialApplicationStatus, setInitialApplicationStatus] = useState<
		number | undefined
	>();
	const [keySkill1, setKeySkill1] = useState('');
	const [keySkill2, setKeySkill2] = useState('');
	const [keySkill3, setKeySkill3] = useState('');
	const [keySkill4, setKeySkill4] = useState('');
	const [keySkill5, setKeySkill5] = useState('');
	const [initialApplicationStatuses, setInitialApplicationStatuses] =
		useState<ApplicationStatus[]>([]);

	const { getApplicationStatusRootsByCompanyId } = useApplicationStatusData();

	const { company, internalUser } = useAuthStore();

	const { cities, sectors, contractTypes, jobStatuses, locationTypes } =
		useStaticStore();

	const { createJob } = useJobData();
	const navigate = useNavigate();

	useEffect(() => {
		(async () => {
			if (!company) {
				return;
			}
			const applicationStatuses =
				await getApplicationStatusRootsByCompanyId(company?.id);
			if (applicationStatuses.isSuccess && applicationStatuses.data) {
				setInitialApplicationStatuses(applicationStatuses.data);
				setInitialApplicationStatus(applicationStatuses.data[0].id);
			}
		})();
	}, [company, getApplicationStatusRootsByCompanyId]);

	const handleCreateJob = async (e: FormEvent) => {
		e.preventDefault();
		const minSalaryValue = parseInt(
			minSalary.replace('£', '').replace(',', '')
		);
		const maxSalaryValue = parseInt(
			maxSalary.replace('£', '').replace(',', '')
		);
		const response = await createJob({
			code,
			title,
			short_description: shortDescription,
			description,
			city_id: cityId,
			sector_id: sectorId,
			contract_type_id: contractTypeId,
			job_status_id: jobStatusId,
			location_type_id: locationTypeId,
			min_salary: minSalary,
			max_salary: maxSalary,
			min_salary_value: minSalaryValue,
			max_salary_value: maxSalaryValue,
			company_id: company?.id,
			created_by: internalUser?.id,
			initial_application_status_id: initialApplicationStatus,
			key_skill_1: keySkill1 === '' ? undefined : keySkill1,
			key_skill_2: keySkill2 === '' ? undefined : keySkill2,
			key_skill_3: keySkill3 === '' ? undefined : keySkill3,
			key_skill_4: keySkill4 === '' ? undefined : keySkill4,
			key_skill_5: keySkill5 === '' ? undefined : keySkill5,
		});
		if (response.isSuccess) {
			navigate('/dashboard/jobs');
		}
	};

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
					<BreadcrumbItem>Create Job</BreadcrumbItem>
				</BreadcrumbList>
			</Breadcrumb>
			<span>Complete the form below to create a new job</span>
			<div className='flex items-center justify-start w-full'>
				<div className='flex-1 max-w-[650px]'>
					<form
						className='flex flex-col w-full gap-4'
						onSubmit={handleCreateJob}>
						<label
							htmlFor='code'
							className='text-[#102031] text-md font-semibold -mb-3'>
							Code
						</label>
						<TextInput
							placeholder='Code'
							value={code}
							type='text'
							name='code'
							onChange={(e) => setCode(e.target.value)}
						/>
						<label
							htmlFor='title'
							className='text-[#102031] text-md font-semibold -mb-3'>
							Title
						</label>
						<TextInput
							placeholder='Title'
							value={title}
							type='text'
							name='title'
							onChange={(e) => setTitle(e.target.value)}
						/>
						<label
							htmlFor='short_description'
							className='text-[#102031] text-md font-semibold -mb-3'>
							Short Description
						</label>
						<ReactQuill
							theme='snow'
							value={shortDescription}
							onChange={(e) => setShortDescription(e)}
							placeholder='Short Description'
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
							htmlFor='description'
							className='text-[#102031] text-md font-semibold -mb-3'>
							Description
						</label>
						<ReactQuill
							theme='snow'
							value={description}
							onChange={(e) => setDescription(e)}
							placeholder='Description'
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
							value={cityId}
							onChange={(e) => {
								const value =
									e.target.value === ''
										? undefined
										: parseInt(e.target.value);
								setCityId(value);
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
							value={sectorId}
							onChange={(e) => {
								const value =
									e.target.value === ''
										? undefined
										: parseInt(e.target.value);
								setSectorId(value);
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
							value={contractTypeId}
							onChange={(e) => {
								const value =
									e.target.value === ''
										? undefined
										: parseInt(e.target.value);
								setContractTypeId(value);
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
							value={jobStatusId}
							onChange={(e) => {
								const value =
									e.target.value === ''
										? undefined
										: parseInt(e.target.value);
								setJobStatusId(value);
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
							value={locationTypeId}
							onChange={(e) => {
								const value =
									e.target.value === ''
										? undefined
										: parseInt(e.target.value);
								setLocationTypeId(value);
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
							value={minSalary}
							type='text'
							onChange={(e) => setMinSalary(e.target.value)}
						/>
						<label
							htmlFor='max_salary'
							className='text-[#102031] text-md font-semibold -mb-3'>
							Maximum Salary
						</label>
						<TextInput
							name='max_salary'
							placeholder='Max Salary'
							value={maxSalary}
							type='text'
							onChange={(e) => setMaxSalary(e.target.value)}
						/>
						<label
							htmlFor='initial_application_status'
							className='text-[#102031] text-md font-semibold -mb-3'>
							Workflow
						</label>
						<select
							name='initial_application_status'
							id='initial_application_status'
							value={initialApplicationStatus}
							onChange={(e) => {
								const value =
									e.target.value === ''
										? undefined
										: parseInt(e.target.value);
								setInitialApplicationStatus(value);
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
							value={keySkill1}
							type='text'
							onChange={(e) => setKeySkill1(e.target.value)}
						/>
						<TextInput
							name='key_skill_2'
							placeholder='Key Skill 2'
							value={keySkill2}
							type='text'
							onChange={(e) => setKeySkill2(e.target.value)}
						/>
						<TextInput
							name='key_skill_3'
							placeholder='Key Skill 3'
							value={keySkill3}
							type='text'
							onChange={(e) => setKeySkill3(e.target.value)}
						/>
						<TextInput
							name='key_skill_4'
							placeholder='Key Skill 4'
							value={keySkill4}
							type='text'
							onChange={(e) => setKeySkill4(e.target.value)}
						/>
						<TextInput
							name='key_skill_5'
							placeholder='Key Skill 5'
							value={keySkill5}
							type='text'
							onChange={(e) => setKeySkill5(e.target.value)}
						/>
						<PrimaryButton text='Create Job' />
					</form>
				</div>
			</div>
		</div>
	);
};

export default CreateJob;
