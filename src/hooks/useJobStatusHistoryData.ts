import {
	callCreateJobStatusHistory,
	callDeleteJobStatusHistory,
	callGetJobStatusHistory,
	callGetJobStatusHistoryById,
	callGetJobStatusHistoryByJobId,
	callGetJobStatusHistoryByJobStatusId,
	callUpdateJobStatusHistory,
} from '@/services/job-status-history.service';
import { APIResult } from '@/types/api-result';
import { JobStatusHistory } from '@/types/job-status-history';
import { useMemo } from 'react';

export const useJobStatusHistoryData = () => {
	const getJobStatusHistory = async (): Promise<
		APIResult<JobStatusHistory[]>
	> => {
		return await callGetJobStatusHistory();
	};

	const getJobStatusHistoryById = async (
		id: string
	): Promise<APIResult<JobStatusHistory>> => {
		return await callGetJobStatusHistoryById(id);
	};

	const createJobStatusHistory = async (
		JobStatusHistory: Partial<JobStatusHistory>
	): Promise<APIResult<JobStatusHistory>> => {
		return await callCreateJobStatusHistory(JobStatusHistory);
	};

	const updateJobStatusHistory = async (
		id: string,
		JobStatusHistory: Partial<JobStatusHistory>
	): Promise<APIResult<JobStatusHistory>> => {
		return await callUpdateJobStatusHistory(id, JobStatusHistory);
	};

	const deleteJobStatusHistory = async (id: string): Promise<APIResult> => {
		return await callDeleteJobStatusHistory(id);
	};

	const getJobStatusHistoryByJobId = async (
		job_id: string
	): Promise<APIResult<JobStatusHistory[]>> => {
		return await callGetJobStatusHistoryByJobId(job_id);
	};

	const getJobStatusHistoryByJobStatusId = async (
		job_status_id: number
	): Promise<APIResult<JobStatusHistory[]>> => {
		return await callGetJobStatusHistoryByJobStatusId(job_status_id);
	};

	return useMemo(
		() => ({
			getJobStatusHistory,
			getJobStatusHistoryById,
			getJobStatusHistoryByJobId,
			getJobStatusHistoryByJobStatusId,
			createJobStatusHistory,
			updateJobStatusHistory,
			deleteJobStatusHistory,
		}),
		[]
	);
};
