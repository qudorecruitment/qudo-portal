import {
	callAcceptInvite,
	callCreateInvite,
	callDeleteInvite,
	callGetInviteById,
	callGetInvites,
	callGetInvitesByToken,
	callSendInvite,
	callUpdateInvite,
	callValidateInvite,
} from '@/services/invite.service';
import { APIResult } from '@/types/api-result';
import { Invite } from '@/types/invite';
import { useMemo } from 'react';

export const useInviteData = () => {
	const getInvites = async (): Promise<APIResult<Invite[]>> => {
		return await callGetInvites();
	};

	const getInviteById = async (id: number): Promise<APIResult<Invite>> => {
		return await callGetInviteById(id);
	};

	const createInvite = async (
		Invite: Partial<Invite>
	): Promise<APIResult<Invite>> => {
		return await callCreateInvite(Invite);
	};

	const updateInvite = async (
		id: number,
		Invite: Partial<Invite>
	): Promise<APIResult<Invite>> => {
		return await callUpdateInvite(id, Invite);
	};

	const deleteInvite = async (id: number): Promise<APIResult> => {
		return await callDeleteInvite(id);
	};

	const getInvitesByToken = async (
		token: string
	): Promise<APIResult<Invite[]>> => {
		return await callGetInvitesByToken(token);
	};

	const validateInvite = async (token: string): Promise<APIResult> => {
		return await callValidateInvite(token);
	};

	const acceptInvite = async (
		token: string,
		userId: string,
		firstName: string,
		lastName: string
	): Promise<APIResult> => {
		return await callAcceptInvite(token, userId, firstName, lastName);
	};

	const sendInvite = async (
		email: string,
		company_id: number,
		inviter_id: string
	): Promise<APIResult> => {
		return await callSendInvite(email, company_id, inviter_id);
	};

	return useMemo(
		() => ({
			getInvites,
			getInviteById,
			getInvitesByToken,
			validateInvite,
			acceptInvite,
			sendInvite,
			createInvite,
			updateInvite,
			deleteInvite,
		}),
		[]
	);
};
