import {
	callCreateCountry,
	callDeleteCountry,
	callGetCountries,
	callGetCountriesByContinentId,
	callGetCountriesByName,
	callGetCountryByCode,
	callGetCountryById,
	callUpdateCountry,
} from '@/services/country.service';
import { APIResult } from '@/types/api-result';
import { Country } from '@/types/country';
import { useMemo } from 'react';

export const useCountryData = () => {
	const getCountries = async (): Promise<APIResult<Country[]>> => {
		return await callGetCountries();
	};

	const getCountryById = async (id: number): Promise<APIResult<Country>> => {
		return await callGetCountryById(id);
	};

	const createCountry = async (
		Country: Partial<Country>
	): Promise<APIResult<Country>> => {
		return await callCreateCountry(Country);
	};

	const updateCountry = async (
		id: number,
		Country: Partial<Country>
	): Promise<APIResult<Country>> => {
		return await callUpdateCountry(id, Country);
	};

	const deleteCountry = async (id: number): Promise<APIResult> => {
		return await callDeleteCountry(id);
	};

	const getCountriesByName = async (
		name: string
	): Promise<APIResult<Country[]>> => {
		return await callGetCountriesByName(name);
	};

	const getCountriesByContinentId = async (
		continent_id: number
	): Promise<APIResult<Country[]>> => {
		return await callGetCountriesByContinentId(continent_id);
	};

	const getCountryByCode = async (
		code: string
	): Promise<APIResult<Country>> => {
		return await callGetCountryByCode(code);
	};

	return useMemo(
		() => ({
			getCountries,
			getCountryById,
			getCountryByCode,
			getCountriesByContinentId,
			getCountriesByName,
			createCountry,
			updateCountry,
			deleteCountry,
		}),
		[]
	);
};
