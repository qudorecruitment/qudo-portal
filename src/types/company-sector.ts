import { Company } from './company';
import { Sector } from './sector';

export interface CompanySector {
	id: number;
	company_id: number;
	sector_id: number;
	is_deleted: boolean;

	Company: Company;
	Sector: Sector;
}
