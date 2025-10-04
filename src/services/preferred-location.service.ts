import { APIResult } from '@/types/api-result';
import { PreferredLocation } from '@/types/preferred-location';
import AxiosInstance, { handleAPIError } from '@/utils/api';

export const callGetPreferredLocations = async (): Promise<
	APIResult<PreferredLocation[]>
> => {
	try {
		const response = await AxiosInstance.get(
			'/preferred-location?includeChildren=true&portal_access=true'
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetPreferredLocationById = async (
	id: string
): Promise<APIResult<PreferredLocation>> => {
	try {
		const response = await AxiosInstance.get(
			`/preferred-location/id/${id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callCreatePreferredLocation = async (
	PreferredLocation: Partial<PreferredLocation>
): Promise<APIResult<PreferredLocation>> => {
	try {
		const response = await AxiosInstance.post(
			'/preferred-location',
			PreferredLocation
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callUpdatePreferredLocation = async (
	id: string,
	PreferredLocation: Partial<PreferredLocation>
): Promise<APIResult<PreferredLocation>> => {
	try {
		const response = await AxiosInstance.patch(
			`/preferred-location/id/${id}`,
			PreferredLocation
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callDeletePreferredLocation = async (
	id: string
): Promise<APIResult> => {
	try {
		await AxiosInstance.delete(`/preferred-location/id/${id}`);
		return {
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetPreferredLocationsByCityId = async (
	city_id: number
): Promise<APIResult<PreferredLocation[]>> => {
	try {
		const response = await AxiosInstance.get(
			`/preferred-location/city/${city_id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetPreferredLocationsByUserId = async (
	user_id: string
): Promise<APIResult<PreferredLocation[]>> => {
	try {
		const response = await AxiosInstance.get(
			`/preferred-location/user/${user_id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetPreferredLocationByCityIdAndUserId = async (
	city_id: number,
	user_id: string
): Promise<APIResult<PreferredLocation>> => {
	try {
		const response = await AxiosInstance.get(
			`/preferred-location/city/${city_id}/user/${user_id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};
