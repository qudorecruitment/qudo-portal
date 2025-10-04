import {
	callCreateRejectionReason,
	callDeleteRejectionReason,
	callGetRejectionReasonById,
	callGetRejectionReasonByReason,
	callGetRejectionReasons,
	callUpdateRejectionReason,
} from '@/services/rejection-reason.service';
import { APIResult } from '@/types/api-result';
import { RejectionReason } from '@/types/rejection-reason';
import { useMemo } from 'react';

export const useRejectionReasonData = () => {
	const getRejectionReasons = async (): Promise<
		APIResult<RejectionReason[]>
	> => {
		return await callGetRejectionReasons();
	};

	const getRejectionReasonById = async (
		id: number
	): Promise<APIResult<RejectionReason>> => {
		return await callGetRejectionReasonById(id);
	};

	const createRejectionReason = async (
		RejectionReason: Partial<RejectionReason>
	): Promise<APIResult<RejectionReason>> => {
		return await callCreateRejectionReason(RejectionReason);
	};

	const updateRejectionReason = async (
		id: number,
		RejectionReason: Partial<RejectionReason>
	): Promise<APIResult<RejectionReason>> => {
		return await callUpdateRejectionReason(id, RejectionReason);
	};

	const deleteRejectionReason = async (id: number): Promise<APIResult> => {
		return await callDeleteRejectionReason(id);
	};

	const getRejectionReasonByReason = async (
		reason: string
	): Promise<APIResult<RejectionReason>> => {
		return await callGetRejectionReasonByReason(reason);
	};

	return useMemo(
		() => ({
			getRejectionReasons,
			getRejectionReasonById,
			getRejectionReasonByReason,
			createRejectionReason,
			updateRejectionReason,
			deleteRejectionReason,
		}),
		[]
	);
};
