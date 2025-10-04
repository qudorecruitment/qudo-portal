import { CountryLanguage } from '@/types/country-language';

export interface Language {
	id: number;
	code: string;
	name: string;
	is_deleted: boolean;

	CountryLanguages: CountryLanguage[];
}
