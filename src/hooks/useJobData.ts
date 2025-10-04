import {
	callCreateJob,
	callDeleteJob,
	callGetJobByCode,
	callGetJobById,
	callGetJobByIdBase,
	callGetJobs,
	callGetJobsByCityId,
	callGetJobsByCompanyId,
	callGetJobsByContractTypeId,
	callGetJobsByCreatedBy,
	callGetJobsByJobStatusId,
	callGetJobsByLocationTypeId,
	callGetJobsBySectorId,
	callUpdateJob,
} from '@/services/job.service';
import { APIResult } from '@/types/api-result';
import { Job } from '@/types/job';
import { useMemo } from 'react';

export const useJobData = () => {
	const getJobs = async (): Promise<APIResult<Job[]>> => {
		return await callGetJobs();
	};

	const getJobById = async (id: string): Promise<APIResult<Job>> => {
		return await callGetJobById(id);
	};

	const getJobByIdBase = async (id: string): Promise<APIResult<Job>> => {
		return await callGetJobByIdBase(id);
	};

	const createJob = async (Job: Partial<Job>): Promise<APIResult<Job>> => {
		return await callCreateJob(Job);
	};

	const updateJob = async (
		id: string,
		Job: Partial<Job>
	): Promise<APIResult<Job>> => {
		return await callUpdateJob(id, Job);
	};

	const deleteJob = async (id: string): Promise<APIResult> => {
		return await callDeleteJob(id);
	};

	const getJobByCode = async (code: string): Promise<APIResult<Job>> => {
		return await callGetJobByCode(code);
	};

	const getJobsByCityId = async (
		city_id: number
	): Promise<APIResult<Job[]>> => {
		return await callGetJobsByCityId(city_id);
	};

	const getJobsBySectorId = async (
		sector_id: number
	): Promise<APIResult<Job[]>> => {
		return await callGetJobsBySectorId(sector_id);
	};

	const getJobsByContractTypeId = async (
		contract_type_id: number
	): Promise<APIResult<Job[]>> => {
		return await callGetJobsByContractTypeId(contract_type_id);
	};

	const getJobsByJobStatusId = async (
		job_status_id: number
	): Promise<APIResult<Job[]>> => {
		return await callGetJobsByJobStatusId(job_status_id);
	};

	const getJobsByLocationTypeId = async (
		location_type_id: number
	): Promise<APIResult<Job[]>> => {
		return await callGetJobsByLocationTypeId(location_type_id);
	};

	const getJobsByCreatedBy = async (
		created_by: string
	): Promise<APIResult<Job[]>> => {
		return await callGetJobsByCreatedBy(created_by);
	};

	const getJobsByCompanyId = async (
		compnay_id: string
	): Promise<APIResult<Job[]>> => {
		return await callGetJobsByCompanyId(compnay_id);
	};

	return useMemo(
		() => ({
			getJobs,
			getJobById,
			getJobByCode,
			getJobsByCityId,
			getJobsBySectorId,
			getJobsByContractTypeId,
			getJobsByJobStatusId,
			getJobsByLocationTypeId,
			getJobsByCreatedBy,
			createJob,
			updateJob,
			deleteJob,
			getJobByIdBase,
			getJobsByCompanyId,
		}),
		[]
	);
};
