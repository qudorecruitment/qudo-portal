import { User } from '@/types/user';

export interface Role {
	id: number;
	name: string;
	is_deleted: boolean;

	Users: User[];
}
