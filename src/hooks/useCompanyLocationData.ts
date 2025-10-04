import {
	callCreateCompanyLocation,
	callDeleteCompanyLocation,
	callGetCompanyLocationByCompanyIdAndCityId,
	callGetCompanyLocationById,
	callGetCompanyLocations,
	callGetCompanyLocationsByCityId,
	callGetCompanyLocationsByCompanyId,
	callUpdateCompanyLocation,
} from '@/services/company-location.service';
import { APIResult } from '@/types/api-result';
import { CompanyLocation } from '@/types/company-location';
import { useMemo } from 'react';

export const useCompanyLocationData = () => {
	const getCompanyLocations = async (): Promise<
		APIResult<CompanyLocation[]>
	> => {
		return await callGetCompanyLocations();
	};

	const getCompanyLocationById = async (
		id: number
	): Promise<APIResult<CompanyLocation>> => {
		return await callGetCompanyLocationById(id);
	};

	const createCompanyLocation = async (
		CompanyLocation: Partial<CompanyLocation>
	): Promise<APIResult<CompanyLocation>> => {
		return await callCreateCompanyLocation(CompanyLocation);
	};

	const updateCompanyLocation = async (
		id: number,
		CompanyLocation: Partial<CompanyLocation>
	): Promise<APIResult<CompanyLocation>> => {
		return await callUpdateCompanyLocation(id, CompanyLocation);
	};

	const deleteCompanyLocation = async (id: number): Promise<APIResult> => {
		return await callDeleteCompanyLocation(id);
	};

	const getCompanyLocationsByCompanyId = async (
		company_id: number
	): Promise<APIResult<CompanyLocation[]>> => {
		return await callGetCompanyLocationsByCompanyId(company_id);
	};

	const getCompanyLocationsByCityId = async (
		city_id: number
	): Promise<APIResult<CompanyLocation[]>> => {
		return await callGetCompanyLocationsByCityId(city_id);
	};

	const getCompanyLocationByCompanyIdAndCityId = async (
		company_id: number,
		city_id: number
	): Promise<APIResult<CompanyLocation>> => {
		return await callGetCompanyLocationByCompanyIdAndCityId(
			company_id,
			city_id
		);
	};

	return useMemo(
		() => ({
			getCompanyLocations,
			getCompanyLocationById,
			getCompanyLocationsByCompanyId,
			getCompanyLocationsByCityId,
			getCompanyLocationByCompanyIdAndCityId,
			createCompanyLocation,
			updateCompanyLocation,
			deleteCompanyLocation,
		}),
		[]
	);
};
