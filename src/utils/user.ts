import { APIResult } from '@/types/api-result';
import { City } from '@/types/city';
import { Company } from '@/types/company';
import { CompanyUser } from '@/types/company-user';
import { ContractType } from '@/types/contract-type';
import { JobStatus } from '@/types/job-status';
import { LocationType } from '@/types/location-type';
import { Sector } from '@/types/sector';
import { User } from '@/types/user';
import AxiosInstance, { handleAPIError } from './api';

export const getUserByUserId = async (
	user_id: string
): Promise<APIResult<User>> => {
	try {
		const response = await AxiosInstance.get(
			`/user/user/${user_id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const getCompanyUsersByUserId = async (
	user_id: string
): Promise<APIResult<CompanyUser[]>> => {
	try {
		const response = await AxiosInstance.get(
			`/company-user/user/${user_id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const getCompanyById = async (
	id: number
): Promise<APIResult<Company>> => {
	try {
		const response = await AxiosInstance.get(
			`/company/id/${id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const getCities = async (): Promise<APIResult<City[]>> => {
	try {
		const response = await AxiosInstance.get(
			'/city?includeChildren=true&portal_access=true'
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const getSectors = async (): Promise<APIResult<Sector[]>> => {
	try {
		const response = await AxiosInstance.get(
			'/sector?includeChildren=true&portal_access=true'
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const getContractTypes = async (): Promise<
	APIResult<ContractType[]>
> => {
	try {
		const response = await AxiosInstance.get(
			'/contract-type?includeChildren=true&portal_access=true'
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const getJobStatuses = async (): Promise<APIResult<JobStatus[]>> => {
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

export const getLocationTypes = async (): Promise<
	APIResult<LocationType[]>
> => {
	try {
		const response = await AxiosInstance.get(
			'/location-type?includeChildren=true&portal_access=true'
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};
