import {
	callCreateApplication,
	callDeleteApplication,
	callGetApplicationByCompanyId,
	callGetApplicationById,
	callGetApplicationByUserIdAndJobIdAndReferredBy,
	callGetApplications,
	callGetApplicationsByApplicationStatusId,
	callGetApplicationsByCVId,
	callGetApplicationsByJobId,
	callGetApplicationsByReferredBy,
	callGetApplicationsByUserId,
	callUpdateApplication,
} from '@/services/application.service';
import { APIResult } from '@/types/api-result';
import { Application } from '@/types/application';
import { useMemo } from 'react';

export const useApplicationData = () => {
	const getApplications = async (): Promise<APIResult<Application[]>> => {
		return await callGetApplications();
	};

	const getApplicationById = async (
		id: string
	): Promise<APIResult<Application>> => {
		return await callGetApplicationById(id);
	};

	const createApplication = async (
		Application: Partial<Application>
	): Promise<APIResult<Application>> => {
		return await callCreateApplication(Application);
	};

	const updateApplication = async (
		id: string,
		Application: Partial<Application>
	): Promise<APIResult<Application>> => {
		return await callUpdateApplication(id, Application);
	};

	const deleteApplication = async (id: string): Promise<APIResult> => {
		return await callDeleteApplication(id);
	};

	const getApplicationsByUserId = async (
		user_id: string
	): Promise<APIResult<Application[]>> => {
		return await callGetApplicationsByUserId(user_id);
	};

	const getApplicationsByJobId = async (
		job_id: string
	): Promise<APIResult<Application[]>> => {
		return await callGetApplicationsByJobId(job_id);
	};

	const getApplicationsByCVId = async (
		cv_id: string
	): Promise<APIResult<Application[]>> => {
		return await callGetApplicationsByCVId(cv_id);
	};

	const getApplicationsByReferredBy = async (
		referred_by: string
	): Promise<APIResult<Application[]>> => {
		return await callGetApplicationsByReferredBy(referred_by);
	};

	const getApplicationsByApplicationStatusId = async (
		application_status_id: number
	): Promise<APIResult<Application[]>> => {
		return await callGetApplicationsByApplicationStatusId(
			application_status_id
		);
	};

	const getApplicationByUserIdAndJobIdAndReferredBy = async (
		user_id: string,
		job_id: string,
		referred_by: string
	): Promise<APIResult<Application>> => {
		return await callGetApplicationByUserIdAndJobIdAndReferredBy(
			user_id,
			job_id,
			referred_by
		);
	};

	const getApplicationByCompanyId = async (
		company_id: number
	): Promise<APIResult<Application[]>> => {
		return await callGetApplicationByCompanyId(company_id);
	};

	return useMemo(
		() => ({
			getApplications,
			getApplicationById,
			createApplication,
			updateApplication,
			deleteApplication,
			getApplicationsByUserId,
			getApplicationsByJobId,
			getApplicationsByCVId,
			getApplicationsByReferredBy,
			getApplicationsByApplicationStatusId,
			getApplicationByUserIdAndJobIdAndReferredBy,
			getApplicationByCompanyId,
		}),
		[]
	);
};
