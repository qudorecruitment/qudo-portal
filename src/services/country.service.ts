import { APIResult } from '@/types/api-result';
import { Country } from '@/types/country';
import AxiosInstance, { handleAPIError } from '@/utils/api';

export const callGetCountries = async (): Promise<APIResult<Country[]>> => {
	try {
		const response = await AxiosInstance.get(
			'/country?includeChildren=true&portal_access=true'
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetCountryById = async (
	id: number
): Promise<APIResult<Country>> => {
	try {
		const response = await AxiosInstance.get(
			`/country/id/${id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callCreateCountry = async (
	Country: Partial<Country>
): Promise<APIResult<Country>> => {
	try {
		const response = await AxiosInstance.post('/country', Country);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callUpdateCountry = async (
	id: number,
	Country: Partial<Country>
): Promise<APIResult<Country>> => {
	try {
		const response = await AxiosInstance.patch(
			`/country/id/${id}`,
			Country
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callDeleteCountry = async (id: number): Promise<APIResult> => {
	try {
		await AxiosInstance.delete(`/country/id/${id}`);
		return {
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetCountriesByName = async (
	name: string
): Promise<APIResult<Country[]>> => {
	try {
		const response = await AxiosInstance.get(
			`/country/name/${name}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetCountriesByContinentId = async (
	continent_id: number
): Promise<APIResult<Country[]>> => {
	try {
		const response = await AxiosInstance.get(
			`/country/continent/${continent_id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetCountryByCode = async (
	code: string
): Promise<APIResult<Country>> => {
	try {
		const response = await AxiosInstance.get(
			`/country/code/${code}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};
