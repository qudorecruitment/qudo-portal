import { APIResult } from '@/types/api-result';
import { LocationType } from '@/types/location-type';
import AxiosInstance, { handleAPIError } from '@/utils/api';

export const callGetLocationTypes = async (): Promise<
	APIResult<LocationType[]>
> => {
	try {
		const response = await AxiosInstance.get(
			'/location-type?includeChildren=true&portal_access=true'
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetLocationTypeById = async (
	id: number
): Promise<APIResult<LocationType>> => {
	try {
		const response = await AxiosInstance.get(
			`/location-type/id/${id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callCreateLocationType = async (
	LocationType: Partial<LocationType>
): Promise<APIResult<LocationType>> => {
	try {
		const response = await AxiosInstance.post(
			'/location-type',
			LocationType
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callUpdateLocationType = async (
	id: number,
	LocationType: Partial<LocationType>
): Promise<APIResult<LocationType>> => {
	try {
		const response = await AxiosInstance.patch(
			`/location-type/id/${id}`,
			LocationType
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callDeleteLocationType = async (
	id: number
): Promise<APIResult> => {
	try {
		await AxiosInstance.delete(`/location-type/id/${id}`);
		return {
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetLocationTypeByName = async (
	name: string
): Promise<APIResult<LocationType>> => {
	try {
		const response = await AxiosInstance.get(
			`/location-type/name/${name}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};
