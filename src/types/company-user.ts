import { Company } from './company';
import { User } from './user';

export interface CompanyUser {
	id: number;
	company_id: number;
	user_id: string;
	is_deleted: boolean;

	Company: Company;
	User: User;
}
