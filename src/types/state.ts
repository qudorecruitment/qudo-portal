import { City } from '@/types/city';
import { Country } from '@/types/country';

export interface State {
	id: number;
	code: string;
	name: string;
	country_id: number;
	is_enabled: boolean;
	is_deleted: boolean;

	Cities: City[];
	Country: Country;
}
