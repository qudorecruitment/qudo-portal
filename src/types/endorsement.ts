import { Application } from './application';
import { User } from './user';

export interface Endorsement {
	id: string;
	application_id: string;
	endorser_id: string;
	comment: string;
	is_deleted: boolean;
	createdAt: string;

	Applications: Application[];
	Endorser: User;
}
