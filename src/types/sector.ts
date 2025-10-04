import { Job } from '@/types/job';
import { CompanySector } from './company-sector';

export interface Sector {
	id: number;
	name: string;
	is_enabled: boolean;
	is_deleted: boolean;

	Jobs: Job[];
	CompanySectors: CompanySector[];
}
