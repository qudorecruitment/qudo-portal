import { City } from './city';
import { Company } from './company';

export interface CompanyLocation {
	id: number;
	company_id: number;
	city_id: number;
	is_deleted: boolean;

	Company: Company;
	City: City;
}
