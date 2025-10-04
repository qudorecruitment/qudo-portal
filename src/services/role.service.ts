import { APIResult } from '@/types/api-result';
import { Role } from '@/types/role';
import AxiosInstance, { handleAPIError } from '@/utils/api';

export const callGetRoles = async (): Promise<APIResult<Role[]>> => {
	try {
		const response = await AxiosInstance.get(
			'/role?includeChildren=true&portal_access=true'
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetRoleById = async (id: number): Promise<APIResult<Role>> => {
	try {
		const response = await AxiosInstance.get(
			`/role/id/${id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callCreateRole = async (
	Role: Partial<Role>
): Promise<APIResult<Role>> => {
	try {
		const response = await AxiosInstance.post('/role', Role);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callUpdateRole = async (
	id: number,
	Role: Partial<Role>
): Promise<APIResult<Role>> => {
	try {
		const response = await AxiosInstance.patch(`/role/id/${id}`, Role);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callDeleteRole = async (id: number): Promise<APIResult> => {
	try {
		await AxiosInstance.delete(`/role/id/${id}`);
		return {
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetRoleByName = async (
	name: string
): Promise<APIResult<Role>> => {
	try {
		const response = await AxiosInstance.get(
			`/role/name/${name}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};
