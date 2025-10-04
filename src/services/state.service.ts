import { APIResult } from '@/types/api-result';
import { State } from '@/types/state';
import AxiosInstance, { handleAPIError } from '@/utils/api';

export const callGetStates = async (): Promise<APIResult<State[]>> => {
	try {
		const response = await AxiosInstance.get(
			'/state?includeChildren=true&portal_access=true'
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetStateById = async (
	id: number
): Promise<APIResult<State>> => {
	try {
		const response = await AxiosInstance.get(
			`/state/id/${id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callCreateState = async (
	State: Partial<State>
): Promise<APIResult<State>> => {
	try {
		const response = await AxiosInstance.post('/state', State);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callUpdateState = async (
	id: number,
	State: Partial<State>
): Promise<APIResult<State>> => {
	try {
		const response = await AxiosInstance.patch(`/state/id/${id}`, State);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callDeleteState = async (id: number): Promise<APIResult> => {
	try {
		await AxiosInstance.delete(`/state/id/${id}`);
		return {
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetStatesByCountryId = async (
	country_id: number
): Promise<APIResult<State[]>> => {
	try {
		const response = await AxiosInstance.get(
			`/state/country/${country_id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetStatesByName = async (
	name: string
): Promise<APIResult<State[]>> => {
	try {
		const response = await AxiosInstance.get(
			`/state/name/${name}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetStateByCode = async (
	code: string
): Promise<APIResult<State>> => {
	try {
		const response = await AxiosInstance.get(
			`/state/code/${code}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};
