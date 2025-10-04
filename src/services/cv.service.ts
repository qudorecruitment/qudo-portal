import { APIResult } from '@/types/api-result';
import { CV } from '@/types/cv';
import AxiosInstance, { handleAPIError } from '@/utils/api';

export const callGetCVs = async (): Promise<APIResult<CV[]>> => {
	try {
		const response = await AxiosInstance.get(
			'/cv?includeChildren=true&portal_access=true'
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetCVById = async (id: string): Promise<APIResult<CV>> => {
	try {
		const response = await AxiosInstance.get(
			`/cv/id/${id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callCreateCV = async (CV: Partial<CV>): Promise<APIResult<CV>> => {
	try {
		const response = await AxiosInstance.post('/cv', CV);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callUpdateCV = async (
	id: string,
	CV: Partial<CV>
): Promise<APIResult<CV>> => {
	try {
		const response = await AxiosInstance.patch(`/cv/id/${id}`, CV);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callDeleteCV = async (id: string): Promise<APIResult> => {
	try {
		await AxiosInstance.delete(`/cv/id/${id}`);
		return {
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetCVsByUserId = async (
	user_id: string
): Promise<APIResult<CV[]>> => {
	try {
		const response = await AxiosInstance.get(
			`/cv/user/${user_id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetCVByCode = async (code: string): Promise<APIResult<CV>> => {
	try {
		const response = await AxiosInstance.get(
			`/cv/code/${code}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};
