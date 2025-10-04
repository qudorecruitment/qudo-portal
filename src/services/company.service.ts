import { APIResult } from '@/types/api-result';
import { Company } from '@/types/company';
import AxiosInstance, { handleAPIError } from '@/utils/api';

export const callGetCompanies = async (): Promise<APIResult<Company[]>> => {
	try {
		const response = await AxiosInstance.get(
			'/company?includeChildren=true&portal_access=true'
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetCompanyById = async (
	id: number
): Promise<APIResult<Company>> => {
	try {
		const response = await AxiosInstance.get(
			`/company/id/${id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callCreateCompany = async (
	Company: Partial<Company>
): Promise<APIResult<Company>> => {
	try {
		const response = await AxiosInstance.post('/company', Company);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callUpdateCompany = async (
	id: number,
	Company: Partial<Company>
): Promise<APIResult<Company>> => {
	try {
		const response = await AxiosInstance.patch(
			`/company/id/${id}`,
			Company
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callDeleteCompany = async (id: number): Promise<APIResult> => {
	try {
		await AxiosInstance.delete(`/company/id/${id}`);
		return {
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetCompanyByName = async (
	name: string
): Promise<APIResult<Company>> => {
	try {
		const response = await AxiosInstance.get(
			`/company/name/${name}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};
