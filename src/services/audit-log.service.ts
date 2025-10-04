import { APIResult } from '@/types/api-result';
import { AuditLog } from '@/types/audit-log';
import AxiosInstance, { handleAPIError } from '@/utils/api';

export const callGetAuditLogs = async (): Promise<APIResult<AuditLog[]>> => {
	try {
		const response = await AxiosInstance.get(
			'/audit-log?includeChildren=true&portal_access=true'
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetAuditLogById = async (
	id: string
): Promise<APIResult<AuditLog>> => {
	try {
		const response = await AxiosInstance.get(
			`/audit-log/id/${id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callCreateAuditLog = async (
	AuditLog: Partial<AuditLog>
): Promise<APIResult<AuditLog>> => {
	try {
		const response = await AxiosInstance.post('/audit-log', AuditLog);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callUpdateAuditLog = async (
	id: string,
	AuditLog: Partial<AuditLog>
): Promise<APIResult<AuditLog>> => {
	try {
		const response = await AxiosInstance.patch(
			`/audit-log/id/${id}`,
			AuditLog
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callDeleteAuditLog = async (id: string): Promise<APIResult> => {
	try {
		await AxiosInstance.delete(`/audit-log/id/${id}`);
		return {
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetAuditLogsByActionTypeId = async (
	action_type_id: number
): Promise<APIResult<AuditLog[]>> => {
	try {
		const response = await AxiosInstance.get(
			`/audit-log/action-type/${action_type_id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetAuditLogsByUserId = async (
	user_id: string
): Promise<APIResult<AuditLog[]>> => {
	try {
		const response = await AxiosInstance.get(
			`/audit-log/user/${user_id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetAuditLogsByTargetUserId = async (
	target_user_id: string
): Promise<APIResult<AuditLog[]>> => {
	try {
		const response = await AxiosInstance.get(
			`/audit-log/target-user/${target_user_id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};
