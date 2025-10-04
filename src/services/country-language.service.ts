import { APIResult } from '@/types/api-result';
import { CountryLanguage } from '@/types/country-language';
import AxiosInstance, { handleAPIError } from '@/utils/api';

export const callGetCountryLanguages = async (): Promise<
	APIResult<CountryLanguage[]>
> => {
	try {
		const response = await AxiosInstance.get(
			'/country-language?includeChildren=true&portal_access=true'
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetCountryLanguageById = async (
	id: number
): Promise<APIResult<CountryLanguage>> => {
	try {
		const response = await AxiosInstance.get(
			`/country-language/id/${id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callCreateCountryLanguage = async (
	CountryLanguage: Partial<CountryLanguage>
): Promise<APIResult<CountryLanguage>> => {
	try {
		const response = await AxiosInstance.post(
			'/country-language',
			CountryLanguage
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callUpdateCountryLanguage = async (
	id: number,
	CountryLanguage: Partial<CountryLanguage>
): Promise<APIResult<CountryLanguage>> => {
	try {
		const response = await AxiosInstance.patch(
			`/country-language/id/${id}`,
			CountryLanguage
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callDeleteCountryLanguage = async (
	id: number
): Promise<APIResult> => {
	try {
		await AxiosInstance.delete(`/country-language/id/${id}`);
		return {
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetCountryLanguagesByCountryId = async (
	country_id: number
): Promise<APIResult<CountryLanguage[]>> => {
	try {
		const response = await AxiosInstance.get(
			`/country-language/country/${country_id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetCountryLanguagesByLanguageId = async (
	language_id: number
): Promise<APIResult<CountryLanguage[]>> => {
	try {
		const response = await AxiosInstance.get(
			`/country-language/language/${language_id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetCountryLanguageByCountryIdAndLanguageId = async (
	country_id: number,
	language_id: number
): Promise<APIResult<CountryLanguage[]>> => {
	try {
		const response = await AxiosInstance.get(
			`/country-language/country/${country_id}/language/${language_id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};
