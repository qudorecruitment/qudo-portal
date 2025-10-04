import {
	callCreateCompanyUser,
	callDeleteCompanyUser,
	callGetCompanyUserByCompanyIdAndUserId,
	callGetCompanyUserById,
	callGetCompanyUsers,
	callGetCompanyUsersByCompanyId,
	callGetCompanyUsersByUserId,
	callUpdateCompanyUser,
} from '@/services/company-user.service';
import { APIResult } from '@/types/api-result';
import { CompanyUser } from '@/types/company-user';
import { useMemo } from 'react';

export const useCompanyUserData = () => {
	const getCompanyUsers = async (): Promise<APIResult<CompanyUser[]>> => {
		return await callGetCompanyUsers();
	};

	const getCompanyUserById = async (
		id: number
	): Promise<APIResult<CompanyUser>> => {
		return await callGetCompanyUserById(id);
	};

	const createCompanyUser = async (
		CompanyUser: Partial<CompanyUser>
	): Promise<APIResult<CompanyUser>> => {
		return await callCreateCompanyUser(CompanyUser);
	};

	const updateCompanyUser = async (
		id: number,
		CompanyUser: Partial<CompanyUser>
	): Promise<APIResult<CompanyUser>> => {
		return await callUpdateCompanyUser(id, CompanyUser);
	};

	const deleteCompanyUser = async (id: number): Promise<APIResult> => {
		return await callDeleteCompanyUser(id);
	};

	const getCompanyUsersByCompanyId = async (
		company_id: number
	): Promise<APIResult<CompanyUser[]>> => {
		return await callGetCompanyUsersByCompanyId(company_id);
	};

	const getCompanyUsersByUserId = async (
		user_id: string
	): Promise<APIResult<CompanyUser[]>> => {
		return await callGetCompanyUsersByUserId(user_id);
	};

	const getCompanyUserByCompanyIdAndUserId = async (
		company_id: number,
		user_id: string
	): Promise<APIResult<CompanyUser>> => {
		return await callGetCompanyUserByCompanyIdAndUserId(
			company_id,
			user_id
		);
	};

	return useMemo(
		() => ({
			getCompanyUsers,
			getCompanyUserById,
			getCompanyUsersByCompanyId,
			getCompanyUsersByUserId,
			getCompanyUserByCompanyIdAndUserId,
			createCompanyUser,
			updateCompanyUser,
			deleteCompanyUser,
		}),
		[]
	);
};
