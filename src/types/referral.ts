import { Job } from '@/types/job';
import { User } from '@/types/user';

export interface Referral {
	id: number;
	user_id: string;
	job_id: string;
	referred_by: string;
	is_deleted: boolean;

	User: User;
	Job: Job;
	ReferredBy: User;
}
