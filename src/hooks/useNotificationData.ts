import {
	callCreateNotification,
	callDeleteNotification,
	callGetNotificationByCode,
	callGetNotificationById,
	callGetNotifications,
	callGetNotificationsByUserId,
	callUpdateNotification,
} from '@/services/notification.service';
import { APIResult } from '@/types/api-result';
import { Notification } from '@/types/notification';
import { useMemo } from 'react';

export const useNotificationData = () => {
	const getNotifications = async (): Promise<APIResult<Notification[]>> => {
		return await callGetNotifications();
	};

	const getNotificationById = async (
		id: string
	): Promise<APIResult<Notification>> => {
		return await callGetNotificationById(id);
	};

	const createNotification = async (
		Notification: Partial<Notification>
	): Promise<APIResult<Notification>> => {
		return await callCreateNotification(Notification);
	};

	const updateNotification = async (
		id: string,
		Notification: Partial<Notification>
	): Promise<APIResult<Notification>> => {
		return await callUpdateNotification(id, Notification);
	};

	const deleteNotification = async (id: string): Promise<APIResult> => {
		return await callDeleteNotification(id);
	};

	const getNotificationByCode = async (
		code: string
	): Promise<APIResult<Notification>> => {
		return await callGetNotificationByCode(code);
	};

	const getNotificationsByUserId = async (
		user_id: string
	): Promise<APIResult<Notification[]>> => {
		return await callGetNotificationsByUserId(user_id);
	};

	return useMemo(
		() => ({
			getNotifications,
			getNotificationById,
			getNotificationByCode,
			getNotificationsByUserId,
			createNotification,
			updateNotification,
			deleteNotification,
		}),
		[]
	);
};
