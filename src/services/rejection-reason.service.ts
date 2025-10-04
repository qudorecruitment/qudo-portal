import { APIResult } from '@/types/api-result';
import { RejectionReason } from '@/types/rejection-reason';
import AxiosInstance, { handleAPIError } from '@/utils/api';

export const callGetRejectionReasons = async (): Promise<
	APIResult<RejectionReason[]>
> => {
	try {
		const response = await AxiosInstance.get(
			'/rejection-reason?includeChildren=true&portal_access=true'
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetRejectionReasonById = async (
	id: number
): Promise<APIResult<RejectionReason>> => {
	try {
		const response = await AxiosInstance.get(
			`/rejection-reason/id/${id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callCreateRejectionReason = async (
	RejectionReason: Partial<RejectionReason>
): Promise<APIResult<RejectionReason>> => {
	try {
		const response = await AxiosInstance.post(
			'/rejection-reason',
			RejectionReason
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callUpdateRejectionReason = async (
	id: number,
	RejectionReason: Partial<RejectionReason>
): Promise<APIResult<RejectionReason>> => {
	try {
		const response = await AxiosInstance.patch(
			`/rejection-reason/id/${id}`,
			RejectionReason
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callDeleteRejectionReason = async (
	id: number
): Promise<APIResult> => {
	try {
		await AxiosInstance.delete(`/rejection-reason/id/${id}`);
		return {
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetRejectionReasonByReason = async (
	reason: string
): Promise<APIResult<RejectionReason>> => {
	try {
		const response = await AxiosInstance.get(
			`/rejection-reason/reason/${reason}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};
