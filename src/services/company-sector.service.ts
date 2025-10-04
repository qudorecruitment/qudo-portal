import { APIResult } from '@/types/api-result';
import { CompanySector } from '@/types/company-sector';
import AxiosInstance, { handleAPIError } from '@/utils/api';

export const callGetCompanySectors = async (): Promise<
	APIResult<CompanySector[]>
> => {
	try {
		const response = await AxiosInstance.get(
			'/company-sector?includeChildren=true&portal_access=true'
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetCompanySectorById = async (
	id: number
): Promise<APIResult<CompanySector>> => {
	try {
		const response = await AxiosInstance.get(
			`/company-sector/id/${id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callCreateCompanySector = async (
	CompanySector: Partial<CompanySector>
): Promise<APIResult<CompanySector>> => {
	try {
		const response = await AxiosInstance.post(
			'/company-sector',
			CompanySector
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callUpdateCompanySector = async (
	id: number,
	CompanySector: Partial<CompanySector>
): Promise<APIResult<CompanySector>> => {
	try {
		const response = await AxiosInstance.patch(
			`/company-sector/id/${id}`,
			CompanySector
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callDeleteCompanySector = async (
	id: number
): Promise<APIResult> => {
	try {
		await AxiosInstance.delete(`/company-sector/id/${id}`);
		return {
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetCompanySectorsByCompanyId = async (
	company_id: number
): Promise<APIResult<CompanySector[]>> => {
	try {
		const response = await AxiosInstance.get(
			`/company-sector/company/${company_id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetCompanySectorsBySectorId = async (
	sector_id: number
): Promise<APIResult<CompanySector[]>> => {
	try {
		const response = await AxiosInstance.get(
			`/company-sector/sector/${sector_id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetCompanySectorByCompanyIdAndSectorId = async (
	company_id: number,
	sector_id: number
): Promise<APIResult<CompanySector>> => {
	try {
		const response = await AxiosInstance.get(
			`/company-sector/company/${company_id}/sector/${sector_id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};
