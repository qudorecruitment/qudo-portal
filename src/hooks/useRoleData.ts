import {
	callCreateRole,
	callDeleteRole,
	callGetRoleById,
	callGetRoleByName,
	callGetRoles,
	callUpdateRole,
} from '@/services/role.service';
import { APIResult } from '@/types/api-result';
import { Role } from '@/types/role';
import { useMemo } from 'react';

export const useRoleData = () => {
	const getRoles = async (): Promise<APIResult<Role[]>> => {
		return await callGetRoles();
	};

	const getRoleById = async (id: number): Promise<APIResult<Role>> => {
		return await callGetRoleById(id);
	};

	const createRole = async (
		Role: Partial<Role>
	): Promise<APIResult<Role>> => {
		return await callCreateRole(Role);
	};

	const updateRole = async (
		id: number,
		Role: Partial<Role>
	): Promise<APIResult<Role>> => {
		return await callUpdateRole(id, Role);
	};

	const deleteRole = async (id: number): Promise<APIResult> => {
		return await callDeleteRole(id);
	};

	const getRoleByName = async (name: string): Promise<APIResult<Role>> => {
		return await callGetRoleByName(name);
	};

	return useMemo(
		() => ({
			getRoles,
			getRoleById,
			getRoleByName,
			createRole,
			updateRole,
			deleteRole,
		}),
		[]
	);
};
