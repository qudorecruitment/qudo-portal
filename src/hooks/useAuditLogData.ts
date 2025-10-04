import {
	callCreateAuditLog,
	callDeleteAuditLog,
	callGetAuditLogById,
	callGetAuditLogs,
	callGetAuditLogsByActionTypeId,
	callGetAuditLogsByTargetUserId,
	callGetAuditLogsByUserId,
	callUpdateAuditLog,
} from '@/services/audit-log.service';
import { APIResult } from '@/types/api-result';
import { AuditLog } from '@/types/audit-log';
import { useMemo } from 'react';

export const useAuditLogData = () => {
	const getAuditLogs = async (): Promise<APIResult<AuditLog[]>> => {
		return await callGetAuditLogs();
	};

	const getAuditLogById = async (
		id: string
	): Promise<APIResult<AuditLog>> => {
		return await callGetAuditLogById(id);
	};

	const createAuditLog = async (
		AuditLog: Partial<AuditLog>
	): Promise<APIResult<AuditLog>> => {
		return await callCreateAuditLog(AuditLog);
	};

	const updateAuditLog = async (
		id: string,
		AuditLog: Partial<AuditLog>
	): Promise<APIResult<AuditLog>> => {
		return await callUpdateAuditLog(id, AuditLog);
	};

	const deleteAuditLog = async (id: string): Promise<APIResult> => {
		return await callDeleteAuditLog(id);
	};

	const getAuditLogsByActionTypeId = async (
		action_type_id: number
	): Promise<APIResult<AuditLog[]>> => {
		return await callGetAuditLogsByActionTypeId(action_type_id);
	};

	const getAuditLogsByUserId = async (
		user_id: string
	): Promise<APIResult<AuditLog[]>> => {
		return await callGetAuditLogsByUserId(user_id);
	};

	const getAuditLogsByTargetUserId = async (
		target_user_id: string
	): Promise<APIResult<AuditLog[]>> => {
		return await callGetAuditLogsByTargetUserId(target_user_id);
	};

	return useMemo(
		() => ({
			getAuditLogs,
			getAuditLogById,
			getAuditLogsByActionTypeId,
			getAuditLogsByUserId,
			getAuditLogsByTargetUserId,
			createAuditLog,
			updateAuditLog,
			deleteAuditLog,
		}),
		[]
	);
};
