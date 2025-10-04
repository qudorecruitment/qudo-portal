import {
	callCreateCompanySector,
	callDeleteCompanySector,
	callGetCompanySectorByCompanyIdAndSectorId,
	callGetCompanySectorById,
	callGetCompanySectors,
	callGetCompanySectorsByCompanyId,
	callGetCompanySectorsBySectorId,
	callUpdateCompanySector,
} from '@/services/company-sector.service';
import { APIResult } from '@/types/api-result';
import { CompanySector } from '@/types/company-sector';
import { useMemo } from 'react';

export const useCompanySectorData = () => {
	const getCompanySectors = async (): Promise<APIResult<CompanySector[]>> => {
		return await callGetCompanySectors();
	};

	const getCompanySectorById = async (
		id: number
	): Promise<APIResult<CompanySector>> => {
		return await callGetCompanySectorById(id);
	};

	const createCompanySector = async (
		CompanySector: Partial<CompanySector>
	): Promise<APIResult<CompanySector>> => {
		return await callCreateCompanySector(CompanySector);
	};

	const updateCompanySector = async (
		id: number,
		CompanySector: Partial<CompanySector>
	): Promise<APIResult<CompanySector>> => {
		return await callUpdateCompanySector(id, CompanySector);
	};

	const deleteCompanySector = async (id: number): Promise<APIResult> => {
		return await callDeleteCompanySector(id);
	};

	const getCompanySectorsByCompanyId = async (
		company_id: number
	): Promise<APIResult<CompanySector[]>> => {
		return await callGetCompanySectorsByCompanyId(company_id);
	};

	const getCompanySectorsBySectorId = async (
		sector_id: number
	): Promise<APIResult<CompanySector[]>> => {
		return await callGetCompanySectorsBySectorId(sector_id);
	};

	const getCompanySectorByCompanyIdAndSectorId = async (
		company_id: number,
		sector_id: number
	): Promise<APIResult<CompanySector>> => {
		return await callGetCompanySectorByCompanyIdAndSectorId(
			company_id,
			sector_id
		);
	};

	return useMemo(
		() => ({
			getCompanySectors,
			getCompanySectorById,
			getCompanySectorsByCompanyId,
			getCompanySectorsBySectorId,
			getCompanySectorByCompanyIdAndSectorId,
			createCompanySector,
			updateCompanySector,
			deleteCompanySector,
		}),
		[]
	);
};
