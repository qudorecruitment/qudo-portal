import { Job } from '@/types/job';
import { JobStatusHistory } from './job-status-history';

export interface JobStatus {
	id: number;
	name: string;
	is_deleted: boolean;

	Jobs: Job[];
	JobStatusHistory: JobStatusHistory[];
}
