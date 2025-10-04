import { City } from '@/types/city';
import { Continent } from '@/types/continent';
import { CountryLanguage } from '@/types/country-language';
import { State } from '@/types/state';

export interface Country {
	id: number;
	code: string;
	name: string;
	continent_id: number;
	currency_code: string;
	is_enabled: boolean;
	is_deleted: boolean;

	Cities: City[];
	CountryLanguages: CountryLanguage[];
	Continent: Continent;
	States: State[];
}
