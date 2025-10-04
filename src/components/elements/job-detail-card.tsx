import Card from '@/components/elements/card';
import { Job } from '@/types/job';

const JobDetailCard = ({ job }: { job: Job }) => (
	<>
		<Card>
			<div className='flex flex-col items-center gap-6 p-4'>
				<h1 className='flex-1 text-2xl font-semibold text-center'>
					{job.title}
				</h1>
				<div className='flex flex-row justify-around flex-1 gap-4'>
					<p>{job.City.name}</p>|<p>{job.ContractType.name}</p>|
					<p>{job.LocationType.name}</p>
				</div>
				<div
					className='text-justify'
					dangerouslySetInnerHTML={{
						__html: job.short_description,
					}}></div>
			</div>
		</Card>
		<Card>
			<div className='p-4'>
				<div>
					<span>Salary: {job.min_salary}</span>
					{job.max_salary && <span> - {job.max_salary}</span>}
				</div>
				<div>Sector: {job.Sector.name}</div>
			</div>
		</Card>
		<Card>
			<div
				className='p-4'
				dangerouslySetInnerHTML={{
					__html: job.description,
				}}></div>
		</Card>
		{job.key_skill_1 ||
		job.key_skill_2 ||
		job.key_skill_3 ||
		job.key_skill_4 ||
		job.key_skill_5 ? (
			<Card>
				<div className='p-4'>
					<h2 className='text-lg font-semibold'>Key Skills</h2>
					{job.key_skill_1 && <div>{job.key_skill_1}</div>}
					{job.key_skill_2 && <div>{job.key_skill_2}</div>}
					{job.key_skill_3 && <div>{job.key_skill_3}</div>}
					{job.key_skill_4 && <div>{job.key_skill_4}</div>}
					{job.key_skill_5 && <div>{job.key_skill_5}</div>}
				</div>
			</Card>
		) : null}
	</>
);

export default JobDetailCard;
