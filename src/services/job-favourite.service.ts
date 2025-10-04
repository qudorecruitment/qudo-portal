import { APIResult } from '@/types/api-result';
import { JobFavourite } from '@/types/job-favourite';
import AxiosInstance, { handleAPIError } from '@/utils/api';

export const callGetJobFavourites = async (): Promise<
	APIResult<JobFavourite[]>
> => {
	try {
		const response = await AxiosInstance.get(
			'/job-favourite?includeChildren=true&portal_access=true'
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetJobFavouriteById = async (
	id: string
): Promise<APIResult<JobFavourite>> => {
	try {
		const response = await AxiosInstance.get(
			`/job-favourite/id/${id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callCreateJobFavourite = async (
	JobFavourite: Partial<JobFavourite>
): Promise<APIResult<JobFavourite>> => {
	try {
		const response = await AxiosInstance.post(
			'/job-favourite',
			JobFavourite
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callUpdateJobFavourite = async (
	id: string,
	JobFavourite: Partial<JobFavourite>
): Promise<APIResult<JobFavourite>> => {
	try {
		const response = await AxiosInstance.patch(
			`/job-favourite/id/${id}`,
			JobFavourite
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callDeleteJobFavourite = async (
	id: string
): Promise<APIResult> => {
	try {
		await AxiosInstance.delete(`/job-favourite/id/${id}`);
		return {
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetJobFavouritesByJobId = async (
	job_id: string
): Promise<APIResult<JobFavourite[]>> => {
	try {
		const response = await AxiosInstance.get(
			`/job-favourite/job/${job_id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetJobFavouritesByUserId = async (
	user_id: string
): Promise<APIResult<JobFavourite[]>> => {
	try {
		const response = await AxiosInstance.get(
			`/job-favourite/user/${user_id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetJobFavouriteByJobIdAndUserId = async (
	job_id: string,
	user_id: string
): Promise<APIResult<JobFavourite>> => {
	try {
		const response = await AxiosInstance.get(
			`/job-favourite/job/${job_id}/user/${user_id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};
