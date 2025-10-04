import { Country } from '@/types/country';
import { Job } from '@/types/job';
import { State } from '@/types/state';
import { CompanyLocation } from './company-location';

export interface City {
	id: number;
	name: string;
	country_id: number;
	state_id?: number;
	latitude: string;
	longitude: string;
	is_enabled: boolean;
	is_deleted: boolean;

	Country: Country;
	State?: State;
	Jobs: Job[];
	CompanyLocations: CompanyLocation[];
}
