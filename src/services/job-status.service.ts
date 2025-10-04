import { APIResult } from '@/types/api-result';
import { JobStatus } from '@/types/job-status';
import AxiosInstance, { handleAPIError } from '@/utils/api';

export const callGetJobStatuses = async (): Promise<APIResult<JobStatus[]>> => {
	try {
		const response = await AxiosInstance.get(
			'/job-status?includeChildren=true&portal_access=true'
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetJobStatusById = async (
	id: number
): Promise<APIResult<JobStatus>> => {
	try {
		const response = await AxiosInstance.get(
			`/job-status/id/${id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callCreateJobStatus = async (
	JobStatus: Partial<JobStatus>
): Promise<APIResult<JobStatus>> => {
	try {
		const response = await AxiosInstance.post('/job-status', JobStatus);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callUpdateJobStatus = async (
	id: number,
	JobStatus: Partial<JobStatus>
): Promise<APIResult<JobStatus>> => {
	try {
		const response = await AxiosInstance.patch(
			`/job-status/id/${id}`,
			JobStatus
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callDeleteJobStatus = async (id: number): Promise<APIResult> => {
	try {
		await AxiosInstance.delete(`/job-status/id/${id}`);
		return {
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetJobStatusByName = async (
	name: string
): Promise<APIResult<JobStatus>> => {
	try {
		const response = await AxiosInstance.get(
			`/job-status/name/${name}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};
