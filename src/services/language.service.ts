import { APIResult } from '@/types/api-result';
import { Language } from '@/types/language';
import AxiosInstance, { handleAPIError } from '@/utils/api';

export const callGetLanguages = async (): Promise<APIResult<Language[]>> => {
	try {
		const response = await AxiosInstance.get(
			'/language?includeChildren=true&portal_access=true'
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetLanguageById = async (
	id: number
): Promise<APIResult<Language>> => {
	try {
		const response = await AxiosInstance.get(
			`/language/id/${id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callCreateLanguage = async (
	Language: Partial<Language>
): Promise<APIResult<Language>> => {
	try {
		const response = await AxiosInstance.post('/language', Language);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callUpdateLanguage = async (
	id: number,
	Language: Partial<Language>
): Promise<APIResult<Language>> => {
	try {
		const response = await AxiosInstance.patch(
			`/language/id/${id}`,
			Language
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callDeleteLanguage = async (id: number): Promise<APIResult> => {
	try {
		await AxiosInstance.delete(`/language/id/${id}`);
		return {
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetLanguageByName = async (
	name: string
): Promise<APIResult<Language>> => {
	try {
		const response = await AxiosInstance.get(
			`/language/name/${name}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetLanguageByCode = async (
	code: string
): Promise<APIResult<Language>> => {
	try {
		const response = await AxiosInstance.get(
			`/language/code/${code}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};
