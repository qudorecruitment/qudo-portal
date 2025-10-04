import {
	callCreateApplicationStatusHistory,
	callDeleteApplicationStatusHistory,
	callGetApplicationStatusHistory,
	callGetApplicationStatusHistoryByApplicationId,
	callGetApplicationStatusHistoryByApplicationStatusId,
	callGetApplicationStatusHistoryById,
	callUpdateApplicationStatusHistory,
} from '@/services/application-status-history.service';
import { APIResult } from '@/types/api-result';
import { ApplicationStatusHistory } from '@/types/application-status-history';
import { useMemo } from 'react';

export const useApplicationStatusHistoryData = () => {
	const getApplicationStatusHistory = async (): Promise<
		APIResult<ApplicationStatusHistory[]>
	> => {
		return await callGetApplicationStatusHistory();
	};

	const getApplicationStatusHistoryById = async (
		id: string
	): Promise<APIResult<ApplicationStatusHistory>> => {
		return await callGetApplicationStatusHistoryById(id);
	};

	const createApplicationStatusHistory = async (
		ApplicationStatusHistory: Partial<ApplicationStatusHistory>
	): Promise<APIResult<ApplicationStatusHistory>> => {
		return await callCreateApplicationStatusHistory(
			ApplicationStatusHistory
		);
	};

	const updateApplicationStatusHistory = async (
		id: string,
		ApplicationStatusHistory: Partial<ApplicationStatusHistory>
	): Promise<APIResult<ApplicationStatusHistory>> => {
		return await callUpdateApplicationStatusHistory(
			id,
			ApplicationStatusHistory
		);
	};

	const deleteApplicationStatusHistory = async (
		id: string
	): Promise<APIResult> => {
		return await callDeleteApplicationStatusHistory(id);
	};

	const getApplicationStatusHistoryByApplicationId = async (
		application_id: string
	): Promise<APIResult<ApplicationStatusHistory[]>> => {
		return await callGetApplicationStatusHistoryByApplicationId(
			application_id
		);
	};

	const getApplicationStatusHistoryByApplicationStatusId = async (
		application_status_id: string
	): Promise<APIResult<ApplicationStatusHistory[]>> => {
		return await callGetApplicationStatusHistoryByApplicationStatusId(
			application_status_id
		);
	};

	return useMemo(
		() => ({
			getApplicationStatusHistory,
			getApplicationStatusHistoryById,
			getApplicationStatusHistoryByApplicationId,
			getApplicationStatusHistoryByApplicationStatusId,
			createApplicationStatusHistory,
			updateApplicationStatusHistory,
			deleteApplicationStatusHistory,
		}),
		[]
	);
};
