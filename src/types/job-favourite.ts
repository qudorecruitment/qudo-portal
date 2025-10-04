import { Job } from './job';
import { User } from './user';

export interface JobFavourite {
	id: string;
	job_id: string;
	user_id: string;
	is_favourite: boolean;
	is_deleted: boolean;

	Job: Job;
	User: User;
}
