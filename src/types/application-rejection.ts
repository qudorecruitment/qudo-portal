import { Application } from '@/types/application';
import { RejectionReason } from '@/types/rejection-reason';

export interface ApplicationRejection {
	id: number;
	application_id: string;
	rejection_reason_id: number;
	rejection_reason: string;
	is_deleted: boolean;

	Application: Application;
	RejectionReason: RejectionReason;
}
