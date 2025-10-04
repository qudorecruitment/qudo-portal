import { APIResult } from '@/types/api-result';
import { Application } from '@/types/application';
import AxiosInstance, { handleAPIError } from '@/utils/api';

export const callGetApplications = async (): Promise<
	APIResult<Application[]>
> => {
	try {
		const response = await AxiosInstance.get(
			'/application?includeChildren=true&portal_access=true'
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetApplicationById = async (
	id: string
): Promise<APIResult<Application>> => {
	try {
		const response = await AxiosInstance.get(
			`/application/id/${id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callCreateApplication = async (
	Application: Partial<Application>
): Promise<APIResult<Application>> => {
	try {
		const response = await AxiosInstance.post('/application', Application);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callUpdateApplication = async (
	id: string,
	Application: Partial<Application>
): Promise<APIResult<Application>> => {
	try {
		const response = await AxiosInstance.patch(
			`/application/id/${id}`,
			Application
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callDeleteApplication = async (id: string): Promise<APIResult> => {
	try {
		await AxiosInstance.delete(`/application/id/${id}`);
		return {
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetApplicationsByUserId = async (
	user_id: string
): Promise<APIResult<Application[]>> => {
	try {
		const response = await AxiosInstance.get(
			`/application/user/${user_id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetApplicationsByJobId = async (
	job_id: string
): Promise<APIResult<Application[]>> => {
	try {
		const response = await AxiosInstance.get(
			`/application/job/${job_id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetApplicationsByCVId = async (
	cv_id: string
): Promise<APIResult<Application[]>> => {
	try {
		const response = await AxiosInstance.get(
			`/application/cv/${cv_id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetApplicationsByReferredBy = async (
	referred_by: string
): Promise<APIResult<Application[]>> => {
	try {
		const response = await AxiosInstance.get(
			`/application/referred-by/${referred_by}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetApplicationsByApplicationStatusId = async (
	application_status_id: number
): Promise<APIResult<Application[]>> => {
	try {
		const response = await AxiosInstance.get(
			`/application/application-status/${application_status_id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetApplicationByUserIdAndJobIdAndReferredBy = async (
	user_id: string,
	job_id: string,
	referred_by: string
): Promise<APIResult<Application>> => {
	try {
		const response = await AxiosInstance.get(
			`/application/user/${user_id}/job/${job_id}/referred-by/${referred_by}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetApplicationByCompanyId = async (
	company_id: number
): Promise<APIResult<Application[]>> => {
	try {
		const response = await AxiosInstance.get(
			`/application/company/${company_id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};
