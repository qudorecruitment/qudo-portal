import {
	callCreateReferral,
	callDeleteReferral,
	callGetReferralById,
	callGetReferralByJobIdAndUserIdAndReferredBy,
	callGetReferrals,
	callGetReferralsByJobId,
	callGetReferralsByUserId,
	callUpdateReferral,
} from '@/services/referral.service';
import { APIResult } from '@/types/api-result';
import { Referral } from '@/types/referral';
import { useMemo } from 'react';

export const useReferralData = () => {
	const getReferrals = async (): Promise<APIResult<Referral[]>> => {
		return await callGetReferrals();
	};

	const getReferralById = async (
		id: string
	): Promise<APIResult<Referral>> => {
		return await callGetReferralById(id);
	};

	const createReferral = async (
		Referral: Partial<Referral>
	): Promise<APIResult<Referral>> => {
		return await callCreateReferral(Referral);
	};

	const updateReferral = async (
		id: string,
		Referral: Partial<Referral>
	): Promise<APIResult<Referral>> => {
		return await callUpdateReferral(id, Referral);
	};

	const deleteReferral = async (id: string): Promise<APIResult> => {
		return await callDeleteReferral(id);
	};

	const getReferralsByUserId = async (
		user_id: string
	): Promise<APIResult<Referral[]>> => {
		return await callGetReferralsByUserId(user_id);
	};

	const getReferralsByJobId = async (
		job_id: string
	): Promise<APIResult<Referral[]>> => {
		return await callGetReferralsByJobId(job_id);
	};

	const getReferralsByReferredBy = async (
		referred_by: string
	): Promise<APIResult<Referral[]>> => {
		return await callGetReferralsByJobId(referred_by);
	};

	const getReferralByJobIdAndUserIdAndReferredBy = async (
		job_id: string,
		user_id: string,
		referred_by: string
	): Promise<APIResult<Referral>> => {
		return await callGetReferralByJobIdAndUserIdAndReferredBy(
			job_id,
			user_id,
			referred_by
		);
	};

	return useMemo(
		() => ({
			getReferrals,
			getReferralById,
			getReferralsByJobId,
			getReferralsByUserId,
			getReferralsByReferredBy,
			getReferralByJobIdAndUserIdAndReferredBy,
			createReferral,
			updateReferral,
			deleteReferral,
		}),
		[]
	);
};
