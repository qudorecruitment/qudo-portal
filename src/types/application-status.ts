import { Application } from '@/types/application';
import { ApplicationStatusHistory } from './application-status-history';

export interface ApplicationStatus {
	id: number;
	flow_name?: string;
	company_id?: number;
	is_root: boolean;
	name: string;
	proceed_to_status_id?: number | null;
	reject_to_status_id?: number | null;
	icon: string;
	is_rejection: boolean;
	is_deleted: boolean;

	Applications: Application[];
	ApplicationStatusHistory: ApplicationStatusHistory[];

	ProceedToStatus?: ApplicationStatus;
	RejectToStatus?: ApplicationStatus;
}
