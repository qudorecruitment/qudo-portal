import {
	callCreateUser,
	callDeleteUser,
	callGetUserByEmail,
	callGetUserById,
	callGetUsers,
	callGetUsersByRoleId,
	callUpdateUser,
} from '@/services/user.service';
import { APIResult } from '@/types/api-result';
import { User } from '@/types/user';
import { useMemo } from 'react';

export const useUserData = () => {
	const getUsers = async (): Promise<APIResult<User[]>> => {
		return await callGetUsers();
	};

	const getUserById = async (id: string): Promise<APIResult<User>> => {
		return await callGetUserById(id);
	};

	const createUser = async (
		User: Partial<User>
	): Promise<APIResult<User>> => {
		return await callCreateUser(User);
	};

	const updateUser = async (
		id: string,
		User: Partial<User>
	): Promise<APIResult<User>> => {
		return await callUpdateUser(id, User);
	};

	const deleteUser = async (id: string): Promise<APIResult> => {
		return await callDeleteUser(id);
	};

	const getUserByEmail = async (email: string): Promise<APIResult<User>> => {
		return await callGetUserByEmail(email);
	};

	const getUserByUserId = async (
		user_id: string
	): Promise<APIResult<User>> => {
		return await callGetUserById(user_id);
	};

	const getUsersByRoleId = async (
		role_id: number
	): Promise<APIResult<User[]>> => {
		return await callGetUsersByRoleId(role_id);
	};

	return useMemo(
		() => ({
			getUsers,
			getUserById,
			getUserByEmail,
			getUserByUserId,
			getUsersByRoleId,
			createUser,
			updateUser,
			deleteUser,
		}),
		[]
	);
};
