import { APIResult } from '@/types/api-result';
import { Endorsement } from '@/types/endorsement';
import AxiosInstance, { handleAPIError } from '@/utils/api';

export const callGetEndorsements = async (): Promise<
	APIResult<Endorsement[]>
> => {
	try {
		const response = await AxiosInstance.get(
			'/endorsement?includeChildren=true&portal_access=true'
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetEndorsementById = async (
	id: string
): Promise<APIResult<Endorsement>> => {
	try {
		const response = await AxiosInstance.get(
			`/endorsement/id/${id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callCreateEndorsement = async (
	Endorsement: Partial<Endorsement>
): Promise<APIResult<Endorsement>> => {
	try {
		const response = await AxiosInstance.post('/endorsement', Endorsement);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callUpdateEndorsement = async (
	id: string,
	Endorsement: Partial<Endorsement>
): Promise<APIResult<Endorsement>> => {
	try {
		const response = await AxiosInstance.patch(
			`/endorsement/id/${id}`,
			Endorsement
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callDeleteEndorsement = async (id: string): Promise<APIResult> => {
	try {
		await AxiosInstance.delete(`/endorsement/id/${id}`);
		return {
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetEndorsementsByApplicationId = async (
	application_id: string
): Promise<APIResult<Endorsement[]>> => {
	try {
		const response = await AxiosInstance.get(
			`/endorsement/application/${application_id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetEndorsementsByEndorserId = async (
	endorser_id: string
): Promise<APIResult<Endorsement[]>> => {
	try {
		const response = await AxiosInstance.get(
			`/endorsement/endorser/${endorser_id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetEndorsementByApplicationIdEndorserId = async (
	application_id: string,
	endorser_id: string
): Promise<APIResult<Endorsement>> => {
	try {
		const response = await AxiosInstance.get(
			`/endorsement/application/${application_id}/endorser/${endorser_id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};
