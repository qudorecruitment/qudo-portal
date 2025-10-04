import { Country } from '@/types/country';
import { Language } from '@/types/language';

export interface CountryLanguage {
	id: number;
	country_id: number;
	language_id: number;
	is_deleted: boolean;

	Country: Country;
	Language: Language;
}
