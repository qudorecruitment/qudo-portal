import { ApplicationStatus } from '@/types/application-status';
import { CV } from '@/types/cv';
import { Job } from '@/types/job';
import { User } from '@/types/user';
import { ApplicationStatusHistory } from './application-status-history';
import { Endorsement } from './endorsement';

export interface Application {
	id: string;
	user_id: string;
	job_id: string;
	company_id: number;
	referred_by?: string | null;
	application_status_id: number;
	cv_id: string;
	is_public: boolean;
	is_deleted: boolean;

	User: User;
	Job: Job;
	CV: CV;
	ReferredBy: User;
	ApplicationStatus: ApplicationStatus;
	ApplicationStatusHistory: ApplicationStatusHistory[];
	Endorsements: Endorsement[];
}
