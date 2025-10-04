import { APIResult } from '@/types/api-result';
import { JobStatusHistory } from '@/types/job-status-history';
import AxiosInstance, { handleAPIError } from '@/utils/api';

export const callGetJobStatusHistory = async (): Promise<
	APIResult<JobStatusHistory[]>
> => {
	try {
		const response = await AxiosInstance.get(
			'/job-status-history?includeChildren=true&portal_access=true'
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetJobStatusHistoryById = async (
	id: string
): Promise<APIResult<JobStatusHistory>> => {
	try {
		const response = await AxiosInstance.get(
			`/job-status-history/id/${id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callCreateJobStatusHistory = async (
	JobStatusHistory: Partial<JobStatusHistory>
): Promise<APIResult<JobStatusHistory>> => {
	try {
		const response = await AxiosInstance.post(
			'/job-status-history',
			JobStatusHistory
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callUpdateJobStatusHistory = async (
	id: string,
	JobStatusHistory: Partial<JobStatusHistory>
): Promise<APIResult<JobStatusHistory>> => {
	try {
		const response = await AxiosInstance.patch(
			`/job-status-history/id/${id}`,
			JobStatusHistory
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callDeleteJobStatusHistory = async (
	id: string
): Promise<APIResult> => {
	try {
		await AxiosInstance.delete(`/job-status-history/id/${id}`);
		return {
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetJobStatusHistoryByJobId = async (
	job_id: string
): Promise<APIResult<JobStatusHistory[]>> => {
	try {
		const response = await AxiosInstance.get(
			`/job-status-history/job/${job_id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetJobStatusHistoryByJobStatusId = async (
	job_status_id: number
): Promise<APIResult<JobStatusHistory[]>> => {
	try {
		const response = await AxiosInstance.get(
			`/job-status-history/job-status/${job_status_id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};
