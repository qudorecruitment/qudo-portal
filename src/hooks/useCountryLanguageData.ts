import {
	callCreateCountryLanguage,
	callDeleteCountryLanguage,
	callGetCountryLanguageByCountryIdAndLanguageId,
	callGetCountryLanguageById,
	callGetCountryLanguages,
	callGetCountryLanguagesByCountryId,
	callGetCountryLanguagesByLanguageId,
	callUpdateCountryLanguage,
} from '@/services/country-language.service';
import { APIResult } from '@/types/api-result';
import { CountryLanguage } from '@/types/country-language';
import { useMemo } from 'react';

export const useCountryLanguageData = () => {
	const getCountryLanguages = async (): Promise<
		APIResult<CountryLanguage[]>
	> => {
		return await callGetCountryLanguages();
	};

	const getCountryLanguageById = async (
		id: number
	): Promise<APIResult<CountryLanguage>> => {
		return await callGetCountryLanguageById(id);
	};

	const createCountryLanguage = async (
		CountryLanguage: Partial<CountryLanguage>
	): Promise<APIResult<CountryLanguage>> => {
		return await callCreateCountryLanguage(CountryLanguage);
	};

	const updateCountryLanguage = async (
		id: number,
		CountryLanguage: Partial<CountryLanguage>
	): Promise<APIResult<CountryLanguage>> => {
		return await callUpdateCountryLanguage(id, CountryLanguage);
	};

	const deleteCountryLanguage = async (id: number): Promise<APIResult> => {
		return await callDeleteCountryLanguage(id);
	};

	const getCountryLanguagesByCountryId = async (
		country_id: number
	): Promise<APIResult<CountryLanguage[]>> => {
		return await callGetCountryLanguagesByCountryId(country_id);
	};

	const getCountryLanguagesByLanguageId = async (
		language_id: number
	): Promise<APIResult<CountryLanguage[]>> => {
		return await callGetCountryLanguagesByLanguageId(language_id);
	};

	const getCountryLanguageByCountryIdAndLanguageId = async (
		country_id: number,
		language_id: number
	): Promise<APIResult<CountryLanguage[]>> => {
		return await callGetCountryLanguageByCountryIdAndLanguageId(
			country_id,
			language_id
		);
	};

	return useMemo(
		() => ({
			getCountryLanguages,
			getCountryLanguageById,
			getCountryLanguagesByCountryId,
			getCountryLanguagesByLanguageId,
			getCountryLanguageByCountryIdAndLanguageId,
			createCountryLanguage,
			updateCountryLanguage,
			deleteCountryLanguage,
		}),
		[]
	);
};
