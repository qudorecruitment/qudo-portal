import { APIResult } from '@/types/api-result';
import { Job } from '@/types/job';
import AxiosInstance, { handleAPIError } from '@/utils/api';

export const callGetJobs = async (): Promise<APIResult<Job[]>> => {
	try {
		const response = await AxiosInstance.get(
			'/job?includeChildren=true&portal_access=true'
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetJobById = async (id: string): Promise<APIResult<Job>> => {
	try {
		const response = await AxiosInstance.get(
			`/job/id/${id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetJobByIdBase = async (
	id: string
): Promise<APIResult<Job>> => {
	try {
		const response = await AxiosInstance.get(
			`/job/id/${id}?includeChildren=false&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callCreateJob = async (
	Job: Partial<Job>
): Promise<APIResult<Job>> => {
	try {
		const response = await AxiosInstance.post('/job', Job);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callUpdateJob = async (
	id: string,
	Job: Partial<Job>
): Promise<APIResult<Job>> => {
	try {
		const response = await AxiosInstance.patch(`/job/id/${id}`, Job);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callDeleteJob = async (id: string): Promise<APIResult> => {
	try {
		await AxiosInstance.delete(`/job/id/${id}`);
		return {
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetJobByCode = async (
	code: string
): Promise<APIResult<Job>> => {
	try {
		const response = await AxiosInstance.get(
			`/job/code/${code}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetJobsByCityId = async (
	city_id: number
): Promise<APIResult<Job[]>> => {
	try {
		const response = await AxiosInstance.get(
			`/job/city/${city_id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetJobsBySectorId = async (
	sector_id: number
): Promise<APIResult<Job[]>> => {
	try {
		const response = await AxiosInstance.get(
			`/job/sector/${sector_id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetJobsByContractTypeId = async (
	contract_type_id: number
): Promise<APIResult<Job[]>> => {
	try {
		const response = await AxiosInstance.get(
			`/job/contract-type/${contract_type_id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetJobsByJobStatusId = async (
	job_status_id: number
): Promise<APIResult<Job[]>> => {
	try {
		const response = await AxiosInstance.get(
			`/job/job-status/${job_status_id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetJobsByLocationTypeId = async (
	location_type_id: number
): Promise<APIResult<Job[]>> => {
	try {
		const response = await AxiosInstance.get(
			`/job/location-type/${location_type_id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetJobsByCreatedBy = async (
	created_by: string
): Promise<APIResult<Job[]>> => {
	try {
		const response = await AxiosInstance.get(
			`/job/created-by/${created_by}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetJobsByCompanyId = async (
	company_id: string
): Promise<APIResult<Job[]>> => {
	try {
		const response = await AxiosInstance.get(
			`/job/company/${company_id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};
