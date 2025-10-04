import { APIResult } from '@/types/api-result';
import { Referral } from '@/types/referral';
import AxiosInstance, { handleAPIError } from '@/utils/api';

export const callGetReferrals = async (): Promise<APIResult<Referral[]>> => {
	try {
		const response = await AxiosInstance.get(
			'/referral?includeChildren=true&portal_access=true'
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetReferralById = async (
	id: string
): Promise<APIResult<Referral>> => {
	try {
		const response = await AxiosInstance.get(
			`/referral/id/${id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callCreateReferral = async (
	Referral: Partial<Referral>
): Promise<APIResult<Referral>> => {
	try {
		const response = await AxiosInstance.post('/referral', Referral);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callUpdateReferral = async (
	id: string,
	Referral: Partial<Referral>
): Promise<APIResult<Referral>> => {
	try {
		const response = await AxiosInstance.patch(
			`/referral/id/${id}`,
			Referral
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callDeleteReferral = async (id: string): Promise<APIResult> => {
	try {
		await AxiosInstance.delete(`/referral/id/${id}`);
		return {
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetReferralsByUserId = async (
	user_id: string
): Promise<APIResult<Referral[]>> => {
	try {
		const response = await AxiosInstance.get(
			`/referral/user/${user_id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetReferralsByJobId = async (
	job_id: string
): Promise<APIResult<Referral[]>> => {
	try {
		const response = await AxiosInstance.get(
			`/referral/job/${job_id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetReferralsByReferredBy = async (
	referred_by: string
): Promise<APIResult<Referral[]>> => {
	try {
		const response = await AxiosInstance.get(
			`/referral/referral/${referred_by}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetReferralByJobIdAndUserIdAndReferredBy = async (
	job_id: string,
	user_id: string,
	referred_by: string
): Promise<APIResult<Referral>> => {
	try {
		const response = await AxiosInstance.get(
			`/referral/job/${job_id}/user/${user_id}/referral/${referred_by}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};
