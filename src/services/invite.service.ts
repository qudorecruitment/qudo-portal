import { APIResult } from '@/types/api-result';
import { Invite } from '@/types/invite';
import AxiosInstance, { handleAPIError } from '@/utils/api';

export const callGetInvites = async (): Promise<APIResult<Invite[]>> => {
	try {
		const response = await AxiosInstance.get(
			'/invite?includeChildren=true&portal_access=true'
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetInviteById = async (
	id: number
): Promise<APIResult<Invite>> => {
	try {
		const response = await AxiosInstance.get(
			`/invite/id/${id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callCreateInvite = async (
	Invite: Partial<Invite>
): Promise<APIResult<Invite>> => {
	try {
		const response = await AxiosInstance.post('/invite', Invite);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callUpdateInvite = async (
	id: number,
	Invite: Partial<Invite>
): Promise<APIResult<Invite>> => {
	try {
		const response = await AxiosInstance.patch(`/invite/id/${id}`, Invite);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callDeleteInvite = async (id: number): Promise<APIResult> => {
	try {
		await AxiosInstance.delete(`/invite/id/${id}`);
		return {
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetInvitesByToken = async (
	token: string
): Promise<APIResult<Invite[]>> => {
	try {
		const response = await AxiosInstance.get(
			`/invite/token/${token}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callValidateInvite = async (token: string): Promise<APIResult> => {
	try {
		await AxiosInstance.get(`/invite/validate/${token}?portal_access=true`);
		return {
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callAcceptInvite = async (
	token: string,
	userId: string,
	firstName: string,
	lastName: string
): Promise<APIResult> => {
	try {
		await AxiosInstance.post(`/invite/accept/${token}`, {
			user_id: `${userId}`,
			first_name: firstName,
			last_name: lastName,
		});
		return {
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callSendInvite = async (
	email: string,
	company_id: number,
	inviter_id: string
): Promise<APIResult> => {
	try {
		await AxiosInstance.post('/invite/send', {
			email,
			company_id,
			inviter_id,
		});
		return {
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};
