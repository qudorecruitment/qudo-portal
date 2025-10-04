import { Country } from '@/types/country';

export interface Continent {
	id: number;
	code: string;
	name: string;
	is_deleted: boolean;

	Countries: Country[];
}
