import { APIResult } from '@/types/api-result';
import { JobView } from '@/types/job-view';
import AxiosInstance, { handleAPIError } from '@/utils/api';

export const callGetJobViews = async (): Promise<APIResult<JobView[]>> => {
	try {
		const response = await AxiosInstance.get(
			'/job-view?includeChildren=true&portal_access=true'
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetJobViewById = async (
	id: string
): Promise<APIResult<JobView>> => {
	try {
		const response = await AxiosInstance.get(
			`/job-view/id/${id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callCreateJobView = async (
	JobView: Partial<JobView>
): Promise<APIResult<JobView>> => {
	try {
		const response = await AxiosInstance.post('/job-view', JobView);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callUpdateJobView = async (
	id: string,
	JobView: Partial<JobView>
): Promise<APIResult<JobView>> => {
	try {
		const response = await AxiosInstance.patch(
			`/job-view/id/${id}`,
			JobView
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callDeleteJobView = async (id: string): Promise<APIResult> => {
	try {
		await AxiosInstance.delete(`/job-view/id/${id}`);
		return {
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetJobViewsByJobId = async (
	job_id: string
): Promise<APIResult<JobView[]>> => {
	try {
		const response = await AxiosInstance.get(
			`/job-view/job/${job_id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetJobViewsByUserId = async (
	user_id: string
): Promise<APIResult<JobView[]>> => {
	try {
		const response = await AxiosInstance.get(
			`/job-view/user/${user_id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetJobViewsByJobIdAndUserId = async (
	job_id: string,
	user_id: string
): Promise<APIResult<JobView[]>> => {
	try {
		const response = await AxiosInstance.get(
			`/job-view/job/${job_id}/user/${user_id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};
