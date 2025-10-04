import { Application } from '@/types/application';
import { User } from '@/types/user';

export interface CV {
	id: string;
	code: string;
	name: string;
	file: string;
	user_id: string;
	is_deleted: boolean;

	Applications: Application[];
	User: User;
}
