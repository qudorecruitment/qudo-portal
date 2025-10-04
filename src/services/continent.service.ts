import { APIResult } from '@/types/api-result';
import { Continent } from '@/types/continent';
import AxiosInstance, { handleAPIError } from '@/utils/api';

export const callGetContinents = async (): Promise<APIResult<Continent[]>> => {
	try {
		const response = await AxiosInstance.get(
			'/continent?includeChildren=true&portal_access=true'
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetContinentById = async (
	id: number
): Promise<APIResult<Continent>> => {
	try {
		const response = await AxiosInstance.get(
			`/continent/id/${id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callCreateContinent = async (
	Continent: Partial<Continent>
): Promise<APIResult<Continent>> => {
	try {
		const response = await AxiosInstance.post('/continent', Continent);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callUpdateContinent = async (
	id: number,
	Continent: Partial<Continent>
): Promise<APIResult<Continent>> => {
	try {
		const response = await AxiosInstance.patch(
			`/continent/id/${id}`,
			Continent
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callDeleteContinent = async (id: number): Promise<APIResult> => {
	try {
		await AxiosInstance.delete(`/continent/id/${id}`);
		return {
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetContinentByCode = async (
	code: string
): Promise<APIResult<Continent>> => {
	try {
		const response = await AxiosInstance.get(
			`/continent/code/${code}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetContinentByName = async (
	name: string
): Promise<APIResult<Continent>> => {
	try {
		const response = await AxiosInstance.get(
			`/continent/name/${name}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};
