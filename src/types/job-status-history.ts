import { Job } from './job';
import { JobStatus } from './job-status';

export interface JobStatusHistory {
	id: string;
	job_id: string;
	job_status_id: number;
	is_deleted: boolean;

	Job: Job;
	JobStatus: JobStatus;
}
