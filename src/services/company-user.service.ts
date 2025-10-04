import { APIResult } from '@/types/api-result';
import { CompanyUser } from '@/types/company-user';
import AxiosInstance, { handleAPIError } from '@/utils/api';

export const callGetCompanyUsers = async (): Promise<
	APIResult<CompanyUser[]>
> => {
	try {
		const response = await AxiosInstance.get(
			'/company-user?includeChildren=true&portal_access=true'
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetCompanyUserById = async (
	id: number
): Promise<APIResult<CompanyUser>> => {
	try {
		const response = await AxiosInstance.get(
			`/company-user/id/${id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callCreateCompanyUser = async (
	CompanyUser: Partial<CompanyUser>
): Promise<APIResult<CompanyUser>> => {
	try {
		const response = await AxiosInstance.post('/company-user', CompanyUser);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callUpdateCompanyUser = async (
	id: number,
	CompanyUser: Partial<CompanyUser>
): Promise<APIResult<CompanyUser>> => {
	try {
		const response = await AxiosInstance.patch(
			`/company-user/id/${id}`,
			CompanyUser
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callDeleteCompanyUser = async (id: number): Promise<APIResult> => {
	try {
		await AxiosInstance.delete(`/company-user/id/${id}`);
		return {
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetCompanyUsersByCompanyId = async (
	company_id: number
): Promise<APIResult<CompanyUser[]>> => {
	try {
		const response = await AxiosInstance.get(
			`/company-user/company/${company_id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetCompanyUsersByUserId = async (
	user_id: string
): Promise<APIResult<CompanyUser[]>> => {
	try {
		const response = await AxiosInstance.get(
			`/company-user/user/${user_id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetCompanyUserByCompanyIdAndUserId = async (
	company_id: number,
	user_id: string
): Promise<APIResult<CompanyUser>> => {
	try {
		const response = await AxiosInstance.get(
			`/company-user/company/${company_id}/user/${user_id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};
