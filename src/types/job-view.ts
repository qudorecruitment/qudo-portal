import { Job } from './job';
import { User } from './user';

export interface JobView {
	id: string;
	job_id: string;
	user_id: string;
	is_deleted: boolean;

	Job: Job;
	User: User;
}
