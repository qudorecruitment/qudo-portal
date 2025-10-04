import { APIResult } from '@/types/api-result';
import { ApplicationStatus } from '@/types/application-status';
import AxiosInstance, { handleAPIError } from '@/utils/api';

export const callGetApplicationStatuses = async (): Promise<
	APIResult<ApplicationStatus[]>
> => {
	try {
		const response = await AxiosInstance.get(
			'/application-status?includeChildren=true&portal_access=true'
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetApplicationStatusById = async (
	id: number
): Promise<APIResult<ApplicationStatus>> => {
	try {
		const response = await AxiosInstance.get(
			`/application-status/id/${id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callCreateApplicationStatus = async (
	ApplicationStatus: Partial<ApplicationStatus>
): Promise<APIResult<ApplicationStatus>> => {
	try {
		const response = await AxiosInstance.post(
			'/application-status',
			ApplicationStatus
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callUpdateApplicationStatus = async (
	id: number,
	ApplicationStatus: Partial<ApplicationStatus>
): Promise<APIResult<ApplicationStatus>> => {
	try {
		const response = await AxiosInstance.patch(
			`/application-status/id/${id}`,
			ApplicationStatus
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callDeleteApplicationStatus = async (
	id: number
): Promise<APIResult> => {
	try {
		await AxiosInstance.delete(`/application-status/id/${id}`);
		return {
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetApplicationStatusesByName = async (
	name: string
): Promise<APIResult<ApplicationStatus[]>> => {
	try {
		const response = await AxiosInstance.get(
			`/application-status/name/${name}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetApplicationStatusesByCompanyId = async (
	company_id: number
): Promise<APIResult<ApplicationStatus[]>> => {
	try {
		const response = await AxiosInstance.get(
			`/application-status/company/${company_id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetApplicationStatusRootsByCompanyId = async (
	company_id: number
): Promise<APIResult<ApplicationStatus[]>> => {
	try {
		const response = await AxiosInstance.get(
			`/application-status/root/${company_id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};
