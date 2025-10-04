import { APIResult } from '@/types/api-result';
import { CompanyLocation } from '@/types/company-location';
import AxiosInstance, { handleAPIError } from '@/utils/api';

export const callGetCompanyLocations = async (): Promise<
	APIResult<CompanyLocation[]>
> => {
	try {
		const response = await AxiosInstance.get(
			'/company-location?includeChildren=true&portal_access=true'
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetCompanyLocationById = async (
	id: number
): Promise<APIResult<CompanyLocation>> => {
	try {
		const response = await AxiosInstance.get(
			`/company-location/id/${id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callCreateCompanyLocation = async (
	CompanyLocation: Partial<CompanyLocation>
): Promise<APIResult<CompanyLocation>> => {
	try {
		const response = await AxiosInstance.post(
			'/company-location',
			CompanyLocation
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callUpdateCompanyLocation = async (
	id: number,
	CompanyLocation: Partial<CompanyLocation>
): Promise<APIResult<CompanyLocation>> => {
	try {
		const response = await AxiosInstance.patch(
			`/company-location/id/${id}`,
			CompanyLocation
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callDeleteCompanyLocation = async (
	id: number
): Promise<APIResult> => {
	try {
		await AxiosInstance.delete(`/company-location/id/${id}`);
		return {
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetCompanyLocationsByCompanyId = async (
	company_id: number
): Promise<APIResult<CompanyLocation[]>> => {
	try {
		const response = await AxiosInstance.get(
			`/company-location/company/${company_id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetCompanyLocationsByCityId = async (
	city_id: number
): Promise<APIResult<CompanyLocation[]>> => {
	try {
		const response = await AxiosInstance.get(
			`/company-location/city/${city_id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetCompanyLocationByCompanyIdAndCityId = async (
	company_id: number,
	city_id: number
): Promise<APIResult<CompanyLocation>> => {
	try {
		const response = await AxiosInstance.get(
			`/company-location/company/${company_id}/city/${city_id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};
