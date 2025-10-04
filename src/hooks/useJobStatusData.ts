import {
	callCreateJobStatus,
	callDeleteJobStatus,
	callGetJobStatusById,
	callGetJobStatusByName,
	callGetJobStatuses,
	callUpdateJobStatus,
} from '@/services/job-status.service';
import { APIResult } from '@/types/api-result';
import { JobStatus } from '@/types/job-status';
import { useMemo } from 'react';

export const useJobStatusData = () => {
	const getJobStatuses = async (): Promise<APIResult<JobStatus[]>> => {
		return await callGetJobStatuses();
	};

	const getJobStatusById = async (
		id: number
	): Promise<APIResult<JobStatus>> => {
		return await callGetJobStatusById(id);
	};

	const createJobStatus = async (
		JobStatus: Partial<JobStatus>
	): Promise<APIResult<JobStatus>> => {
		return await callCreateJobStatus(JobStatus);
	};

	const updateJobStatus = async (
		id: number,
		JobStatus: Partial<JobStatus>
	): Promise<APIResult<JobStatus>> => {
		return await callUpdateJobStatus(id, JobStatus);
	};

	const deleteJobStatus = async (id: number): Promise<APIResult> => {
		return await callDeleteJobStatus(id);
	};

	const getJobStatusByName = async (
		name: string
	): Promise<APIResult<JobStatus>> => {
		return await callGetJobStatusByName(name);
	};

	return useMemo(
		() => ({
			getJobStatuses,
			getJobStatusById,
			getJobStatusByName,
			createJobStatus,
			updateJobStatus,
			deleteJobStatus,
		}),
		[]
	);
};
