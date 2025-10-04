import { ActionType } from '@/types/action-type';
import { APIResult } from '@/types/api-result';
import AxiosInstance, { handleAPIError } from '@/utils/api';

export const callGetActionTypes = async (): Promise<
	APIResult<ActionType[]>
> => {
	try {
		const response = await AxiosInstance.get(
			'/action-type?includeChildren=true&portal_access=true'
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetActionTypeById = async (
	id: number
): Promise<APIResult<ActionType>> => {
	try {
		const response = await AxiosInstance.get(
			`/action-type/id/${id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callCreateActionType = async (
	ActionType: Partial<ActionType>
): Promise<APIResult<ActionType>> => {
	try {
		const response = await AxiosInstance.post('/action-type', ActionType);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callUpdateActionType = async (
	id: number,
	ActionType: Partial<ActionType>
): Promise<APIResult<ActionType>> => {
	try {
		const response = await AxiosInstance.patch(
			`/action-type/id/${id}`,
			ActionType
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callDeleteActionType = async (id: number): Promise<APIResult> => {
	try {
		await AxiosInstance.delete(`/action-type/id/${id}`);
		return {
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetActionTypeByName = async (
	name: string
): Promise<APIResult<ActionType>> => {
	try {
		const response = await AxiosInstance.get(
			`/action-type/name/${name}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};
