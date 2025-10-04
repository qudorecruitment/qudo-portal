import { Application } from './application';
import { ApplicationStatus } from './application-status';

export interface ApplicationStatusHistory {
	id: string;
	application_id: string;
	application_status_id: number;
	is_deleted: boolean;
	createdAt: string;

	Application: Application;
	ApplicationStatus: ApplicationStatus;
}
