import { APIResult } from '@/types/api-result';
import { PreferredSector } from '@/types/preferred-sector';
import AxiosInstance, { handleAPIError } from '@/utils/api';

export const callGetPreferredSectors = async (): Promise<
	APIResult<PreferredSector[]>
> => {
	try {
		const response = await AxiosInstance.get(
			'/preferred-sector?includeChildren=true&portal_access=true'
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetPreferredSectorById = async (
	id: string
): Promise<APIResult<PreferredSector>> => {
	try {
		const response = await AxiosInstance.get(
			`/preferred-sector/id/${id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callCreatePreferredSector = async (
	PreferredSector: Partial<PreferredSector>
): Promise<APIResult<PreferredSector>> => {
	try {
		const response = await AxiosInstance.post(
			'/preferred-sector',
			PreferredSector
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callUpdatePreferredSector = async (
	id: string,
	PreferredSector: Partial<PreferredSector>
): Promise<APIResult<PreferredSector>> => {
	try {
		const response = await AxiosInstance.patch(
			`/preferred-sector/id/${id}`,
			PreferredSector
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callDeletePreferredSector = async (
	id: string
): Promise<APIResult> => {
	try {
		await AxiosInstance.delete(`/preferred-sector/id/${id}`);
		return {
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetPreferredSectorsBySectorId = async (
	sector_id: number
): Promise<APIResult<PreferredSector[]>> => {
	try {
		const response = await AxiosInstance.get(
			`/preferred-sector/sector/${sector_id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetPreferredSectorsByUserId = async (
	user_id: string
): Promise<APIResult<PreferredSector[]>> => {
	try {
		const response = await AxiosInstance.get(
			`/preferred-sector/user/${user_id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetPreferredSectorBySectorIdAndUserId = async (
	sector_id: number,
	user_id: string
): Promise<APIResult<PreferredSector>> => {
	try {
		const response = await AxiosInstance.get(
			`/preferred-sector/sector/${sector_id}/user/${user_id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};
