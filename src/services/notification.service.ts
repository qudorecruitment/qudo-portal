import { APIResult } from '@/types/api-result';
import { Notification } from '@/types/notification';
import AxiosInstance, { handleAPIError } from '@/utils/api';

export const callGetNotifications = async (): Promise<
	APIResult<Notification[]>
> => {
	try {
		const response = await AxiosInstance.get(
			'/notification?includeChildren=true&portal_access=true'
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetNotificationById = async (
	id: string
): Promise<APIResult<Notification>> => {
	try {
		const response = await AxiosInstance.get(
			`/notification/id/${id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callCreateNotification = async (
	Notification: Partial<Notification>
): Promise<APIResult<Notification>> => {
	try {
		const response = await AxiosInstance.post(
			'/notification',
			Notification
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callUpdateNotification = async (
	id: string,
	Notification: Partial<Notification>
): Promise<APIResult<Notification>> => {
	try {
		const response = await AxiosInstance.patch(
			`/notification/id/${id}`,
			Notification
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callDeleteNotification = async (
	id: string
): Promise<APIResult> => {
	try {
		await AxiosInstance.delete(`/notification/id/${id}`);
		return {
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetNotificationByCode = async (
	code: string
): Promise<APIResult<Notification>> => {
	try {
		const response = await AxiosInstance.get(
			`/notification/code/${code}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetNotificationsByUserId = async (
	user_id: string
): Promise<APIResult<Notification[]>> => {
	try {
		const response = await AxiosInstance.get(
			`/notification/user/${user_id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};
