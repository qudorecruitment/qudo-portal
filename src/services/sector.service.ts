import { APIResult } from '@/types/api-result';
import { Sector } from '@/types/sector';
import AxiosInstance, { handleAPIError } from '@/utils/api';

export const callGetSectors = async (): Promise<APIResult<Sector[]>> => {
	try {
		const response = await AxiosInstance.get(
			'/sector?includeChildren=true&portal_access=true'
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetSectorById = async (
	id: number
): Promise<APIResult<Sector>> => {
	try {
		const response = await AxiosInstance.get(
			`/sector/id/${id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callCreateSector = async (
	Sector: Partial<Sector>
): Promise<APIResult<Sector>> => {
	try {
		const response = await AxiosInstance.post('/sector', Sector);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callUpdateSector = async (
	id: number,
	Sector: Partial<Sector>
): Promise<APIResult<Sector>> => {
	try {
		const response = await AxiosInstance.patch(`/sector/id/${id}`, Sector);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callDeleteSector = async (id: number): Promise<APIResult> => {
	try {
		await AxiosInstance.delete(`/sector/id/${id}`);
		return {
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetSectorByName = async (
	name: string
): Promise<APIResult<Sector>> => {
	try {
		const response = await AxiosInstance.get(
			`/sector/name/${name}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};
