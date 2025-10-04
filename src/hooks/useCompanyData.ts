import {
	callCreateCompany,
	callDeleteCompany,
	callGetCompanies,
	callGetCompanyById,
	callGetCompanyByName,
	callUpdateCompany,
} from '@/services/company.service';
import { APIResult } from '@/types/api-result';
import { Company } from '@/types/company';
import { useMemo } from 'react';

export const useCompanyData = () => {
	const getCompanies = async (): Promise<APIResult<Company[]>> => {
		return await callGetCompanies();
	};

	const getCompanyById = async (id: number): Promise<APIResult<Company>> => {
		return await callGetCompanyById(id);
	};

	const createCompany = async (
		Company: Partial<Company>
	): Promise<APIResult<Company>> => {
		return await callCreateCompany(Company);
	};

	const updateCompany = async (
		id: number,
		Company: Partial<Company>
	): Promise<APIResult<Company>> => {
		return await callUpdateCompany(id, Company);
	};

	const deleteCompany = async (id: number): Promise<APIResult> => {
		return await callDeleteCompany(id);
	};

	const getCompanyByName = async (
		name: string
	): Promise<APIResult<Company>> => {
		return await callGetCompanyByName(name);
	};

	return useMemo(
		() => ({
			getCompanies,
			getCompanyById,
			getCompanyByName,
			createCompany,
			updateCompany,
			deleteCompany,
		}),
		[]
	);
};
