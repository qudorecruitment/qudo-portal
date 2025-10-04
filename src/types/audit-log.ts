import { User } from 'firebase/auth';
import { ActionType } from './action-type';

export interface AuditLog {
	id: string;
	table_name: string;
	record_id: string;
	action_type_id: number;
	user_id: string;
	target_user_id?: string;
	old_values?: string;
	new_values?: string;
	is_deleted: boolean;

	ActionType: ActionType;
	User: User;
	TargetUser: User;
}
