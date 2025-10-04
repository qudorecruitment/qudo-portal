import {
	callCreateEndorsement,
	callDeleteEndorsement,
	callGetEndorsementByApplicationIdEndorserId,
	callGetEndorsementById,
	callGetEndorsements,
	callGetEndorsementsByApplicationId,
	callGetEndorsementsByEndorserId,
	callUpdateEndorsement,
} from '@/services/endorsement.service';
import { APIResult } from '@/types/api-result';
import { Endorsement } from '@/types/endorsement';
import { useMemo } from 'react';

export const useEndorsementData = () => {
	const getEndorsements = async (): Promise<APIResult<Endorsement[]>> => {
		return await callGetEndorsements();
	};

	const getEndorsementById = async (
		id: string
	): Promise<APIResult<Endorsement>> => {
		return await callGetEndorsementById(id);
	};

	const createEndorsement = async (
		Endorsement: Partial<Endorsement>
	): Promise<APIResult<Endorsement>> => {
		return await callCreateEndorsement(Endorsement);
	};

	const updateEndorsement = async (
		id: string,
		Endorsement: Partial<Endorsement>
	): Promise<APIResult<Endorsement>> => {
		return await callUpdateEndorsement(id, Endorsement);
	};

	const deleteEndorsement = async (id: string): Promise<APIResult> => {
		return await callDeleteEndorsement(id);
	};

	const getEndorsementsByApplicationId = async (
		application_id: string
	): Promise<APIResult<Endorsement[]>> => {
		return await callGetEndorsementsByApplicationId(application_id);
	};

	const getEndorsementsByEndorserId = async (
		endorser_id: string
	): Promise<APIResult<Endorsement[]>> => {
		return await callGetEndorsementsByEndorserId(endorser_id);
	};

	const getEndorsementByApplicationIdEndorserId = async (
		application_id: string,
		endorser_id: string
	): Promise<APIResult<Endorsement>> => {
		return await callGetEndorsementByApplicationIdEndorserId(
			application_id,
			endorser_id
		);
	};

	return useMemo(
		() => ({
			getEndorsements,
			getEndorsementById,
			getEndorsementsByApplicationId,
			getEndorsementsByEndorserId,
			getEndorsementByApplicationIdEndorserId,
			createEndorsement,
			updateEndorsement,
			deleteEndorsement,
		}),
		[]
	);
};
