import { User } from '@/types/user';

export interface Notification {
	id: string;
	code: string;
	user_id: string;
	message: string;
	link?: string;
	is_read: boolean;
	is_deleted: boolean;

	User: User;
}
