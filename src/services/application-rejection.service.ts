import { APIResult } from '@/types/api-result';
import { ApplicationRejection } from '@/types/application-rejection';
import AxiosInstance, { handleAPIError } from '@/utils/api';

export const callGetApplicationRejections = async (): Promise<
	APIResult<ApplicationRejection[]>
> => {
	try {
		const response = await AxiosInstance.get(
			'/application-rejection?includeChildren=true&portal_access=true'
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetApplicationRejectionById = async (
	id: number
): Promise<APIResult<ApplicationRejection>> => {
	try {
		const response = await AxiosInstance.get(
			`/application-rejection/id/${id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callCreateApplicationRejection = async (
	ApplicationRejection: Partial<ApplicationRejection>
): Promise<APIResult<ApplicationRejection>> => {
	try {
		const response = await AxiosInstance.post(
			'/application-rejection',
			ApplicationRejection
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callUpdateApplicationRejection = async (
	id: number,
	ApplicationRejection: Partial<ApplicationRejection>
): Promise<APIResult<ApplicationRejection>> => {
	try {
		const response = await AxiosInstance.patch(
			`/application-rejection/id/${id}`,
			ApplicationRejection
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callDeleteApplicationRejection = async (
	id: number
): Promise<APIResult> => {
	try {
		await AxiosInstance.delete(`/application-rejection/id/${id}`);
		return {
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetApplicationRejectionByApplicationId = async (
	application_id: string
): Promise<APIResult<ApplicationRejection>> => {
	try {
		const response = await AxiosInstance.get(
			`/application-rejection/application/${application_id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetApplicationRejectionsByRejectionReasonId = async (
	rejection_reason_id: number
): Promise<APIResult<ApplicationRejection[]>> => {
	try {
		const response = await AxiosInstance.get(
			`/application-rejection/rejection-reason/${rejection_reason_id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};
