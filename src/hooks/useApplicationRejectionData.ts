import {
	callCreateApplicationRejection,
	callDeleteApplicationRejection,
	callGetApplicationRejectionByApplicationId,
	callGetApplicationRejectionById,
	callGetApplicationRejections,
	callGetApplicationRejectionsByRejectionReasonId,
	callUpdateApplicationRejection,
} from '@/services/application-rejection.service';
import { APIResult } from '@/types/api-result';
import { ApplicationRejection } from '@/types/application-rejection';
import { useMemo } from 'react';

export const useApplicationRejectionData = () => {
	const getApplicationRejections = async (): Promise<
		APIResult<ApplicationRejection[]>
	> => {
		return await callGetApplicationRejections();
	};

	const getApplicationRejectionById = async (
		id: number
	): Promise<APIResult<ApplicationRejection>> => {
		return await callGetApplicationRejectionById(id);
	};

	const createApplicationRejection = async (
		ApplicationRejection: Partial<ApplicationRejection>
	): Promise<APIResult<ApplicationRejection>> => {
		return await callCreateApplicationRejection(ApplicationRejection);
	};

	const updateApplicationRejection = async (
		id: number,
		ApplicationRejection: Partial<ApplicationRejection>
	): Promise<APIResult<ApplicationRejection>> => {
		return await callUpdateApplicationRejection(id, ApplicationRejection);
	};

	const deleteApplicationRejection = async (
		id: number
	): Promise<APIResult> => {
		return await callDeleteApplicationRejection(id);
	};

	const getApplicationRejectionByApplicationId = async (
		application_id: string
	): Promise<APIResult<ApplicationRejection>> => {
		return await callGetApplicationRejectionByApplicationId(application_id);
	};

	const getApplicationRejectionsByRejectionReasonId = async (
		rejection_reason_id: number
	): Promise<APIResult<ApplicationRejection[]>> => {
		return await callGetApplicationRejectionsByRejectionReasonId(
			rejection_reason_id
		);
	};

	return useMemo(
		() => ({
			getApplicationRejections,
			getApplicationRejectionById,
			getApplicationRejectionByApplicationId,
			getApplicationRejectionsByRejectionReasonId,
			createApplicationRejection,
			updateApplicationRejection,
			deleteApplicationRejection,
		}),
		[]
	);
};
