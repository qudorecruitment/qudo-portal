import { APIResult } from '@/types/api-result';
import { City } from '@/types/city';
import AxiosInstance, { handleAPIError } from '@/utils/api';

export const callGetCities = async (): Promise<APIResult<City[]>> => {
	try {
		const response = await AxiosInstance.get(
			'/city?includeChildren=true&portal_access=true'
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetCityById = async (id: number): Promise<APIResult<City>> => {
	try {
		const response = await AxiosInstance.get(
			`/city/id/${id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callCreateCity = async (
	City: Partial<City>
): Promise<APIResult<City>> => {
	try {
		const response = await AxiosInstance.post('/city', City);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callUpdateCity = async (
	id: number,
	City: Partial<City>
): Promise<APIResult<City>> => {
	try {
		const response = await AxiosInstance.patch(`/city/id/${id}`, City);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callDeleteCity = async (id: number): Promise<APIResult> => {
	try {
		await AxiosInstance.delete(`/city/id/${id}`);
		return {
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetCitiesByName = async (
	name: string
): Promise<APIResult<City[]>> => {
	try {
		const response = await AxiosInstance.get(
			`/city/name/${name}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetCitiesByLongitudeAndLatitude = async (
	longitude: string,
	latitude: string
): Promise<APIResult<City[]>> => {
	try {
		const response = await AxiosInstance.get(
			`/city/longitude/${longitude}/latitude/${latitude}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetCitiesByCountryId = async (
	country_id: number
): Promise<APIResult<City[]>> => {
	try {
		const response = await AxiosInstance.get(
			`/city/country/${country_id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetCitiesByStateId = async (
	state_id: number
): Promise<APIResult<City[]>> => {
	try {
		const response = await AxiosInstance.get(
			`/city/state/${state_id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetCityByNameAndCountryIdAndStateId = async (
	name: string,
	country_id: number,
	state_id: number
): Promise<APIResult<City>> => {
	try {
		const response = await AxiosInstance.get(
			`/city/name/${name}/country/${country_id}/state/${state_id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};
