import { APIResult } from '@/types/api-result';
import { ApplicationStatusHistory } from '@/types/application-status-history';
import AxiosInstance, { handleAPIError } from '@/utils/api';

export const callGetApplicationStatusHistory = async (): Promise<
	APIResult<ApplicationStatusHistory[]>
> => {
	try {
		const response = await AxiosInstance.get(
			'/application-status-history?includeChildren=true&portal_access=true'
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetApplicationStatusHistoryById = async (
	id: string
): Promise<APIResult<ApplicationStatusHistory>> => {
	try {
		const response = await AxiosInstance.get(
			`/application-status-history/id/${id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callCreateApplicationStatusHistory = async (
	ApplicationStatusHistory: Partial<ApplicationStatusHistory>
): Promise<APIResult<ApplicationStatusHistory>> => {
	try {
		const response = await AxiosInstance.post(
			'/application-status-history',
			ApplicationStatusHistory
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callUpdateApplicationStatusHistory = async (
	id: string,
	ApplicationStatusHistory: Partial<ApplicationStatusHistory>
): Promise<APIResult<ApplicationStatusHistory>> => {
	try {
		const response = await AxiosInstance.patch(
			`/application-status-history/id/${id}`,
			ApplicationStatusHistory
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callDeleteApplicationStatusHistory = async (
	id: string
): Promise<APIResult> => {
	try {
		await AxiosInstance.delete(`/application-status-history/id/${id}`);
		return {
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetApplicationStatusHistoryByApplicationId = async (
	application_id: string
): Promise<APIResult<ApplicationStatusHistory[]>> => {
	try {
		const response = await AxiosInstance.get(
			`/application-status-history/application/${application_id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetApplicationStatusHistoryByApplicationStatusId = async (
	application_status_id: string
): Promise<APIResult<ApplicationStatusHistory[]>> => {
	try {
		const response = await AxiosInstance.get(
			`/application-status-history/application-status/${application_status_id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};
