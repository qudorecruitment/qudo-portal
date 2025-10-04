import { CompanyLocation } from './company-location';
import { CompanySector } from './company-sector';
import { CompanyUser } from './company-user';
import { Job } from './job';

export interface Company {
	id: number;
	name: string;
	icon: string;
	bio: string;
	is_deleted: boolean;
	has_signed: boolean;

	Jobs: Job[];
	Locations: CompanyLocation[];
	Sectors: CompanySector[];
	Users: CompanyUser[];
}
