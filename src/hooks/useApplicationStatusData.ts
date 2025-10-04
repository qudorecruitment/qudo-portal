import {
	callCreateApplicationStatus,
	callDeleteApplicationStatus,
	callGetApplicationStatusById,
	callGetApplicationStatuses,
	callGetApplicationStatusesByCompanyId,
	callGetApplicationStatusesByName,
	callGetApplicationStatusRootsByCompanyId,
	callUpdateApplicationStatus,
} from '@/services/application-status.service';
import { APIResult } from '@/types/api-result';
import { ApplicationStatus } from '@/types/application-status';
import { useMemo } from 'react';

export const useApplicationStatusData = () => {
	const getApplicationStatuses = async (): Promise<
		APIResult<ApplicationStatus[]>
	> => {
		return await callGetApplicationStatuses();
	};

	const getApplicationStatusById = async (
		id: number
	): Promise<APIResult<ApplicationStatus>> => {
		return await callGetApplicationStatusById(id);
	};

	const createApplicationStatus = async (
		ApplicationStatus: Partial<ApplicationStatus>
	): Promise<APIResult<ApplicationStatus>> => {
		return await callCreateApplicationStatus(ApplicationStatus);
	};

	const updateApplicationStatus = async (
		id: number,
		ApplicationStatus: Partial<ApplicationStatus>
	): Promise<APIResult<ApplicationStatus>> => {
		return await callUpdateApplicationStatus(id, ApplicationStatus);
	};

	const deleteApplicationStatus = async (id: number): Promise<APIResult> => {
		return await callDeleteApplicationStatus(id);
	};

	const getApplicationStatusesByName = async (
		name: string
	): Promise<APIResult<ApplicationStatus[]>> => {
		return await callGetApplicationStatusesByName(name);
	};

	const getApplicationStatusesByCompanyId = async (
		company_id: number
	): Promise<APIResult<ApplicationStatus[]>> => {
		return await callGetApplicationStatusesByCompanyId(company_id);
	};

	const getApplicationStatusRootsByCompanyId = async (
		company_id: number
	): Promise<APIResult<ApplicationStatus[]>> => {
		return await callGetApplicationStatusRootsByCompanyId(company_id);
	};

	return useMemo(
		() => ({
			getApplicationStatuses,
			getApplicationStatusById,
			getApplicationStatusesByName,
			getApplicationStatusesByCompanyId,
			getApplicationStatusRootsByCompanyId,
			createApplicationStatus,
			updateApplicationStatus,
			deleteApplicationStatus,
		}),
		[]
	);
};
