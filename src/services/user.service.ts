import { APIResult } from '@/types/api-result';
import { User } from '@/types/user';
import AxiosInstance, { handleAPIError } from '@/utils/api';

export const callGetUsers = async (): Promise<APIResult<User[]>> => {
	try {
		const response = await AxiosInstance.get(
			'/user?includeChildren=true&portal_access=true'
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetUserById = async (id: string): Promise<APIResult<User>> => {
	try {
		const response = await AxiosInstance.get(
			`/user/id/${id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callCreateUser = async (
	User: Partial<User>
): Promise<APIResult<User>> => {
	try {
		const response = await AxiosInstance.post('/user', User);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callUpdateUser = async (
	id: string,
	User: Partial<User>
): Promise<APIResult<User>> => {
	try {
		const response = await AxiosInstance.patch(`/user/id/${id}`, User);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callDeleteUser = async (id: string): Promise<APIResult> => {
	try {
		await AxiosInstance.delete(`/user/id/${id}`);
		return {
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetUserByEmail = async (
	email: string
): Promise<APIResult<User>> => {
	try {
		const response = await AxiosInstance.get(
			`/user/email/${email}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetUserByUserId = async (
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

export const callGetUsersByRoleId = async (
	role_id: number
): Promise<APIResult<User[]>> => {
	try {
		const response = await AxiosInstance.get(
			`/user/role/${role_id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};
