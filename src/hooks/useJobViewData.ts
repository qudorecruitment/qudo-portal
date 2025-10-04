import {
	callCreateJobView,
	callDeleteJobView,
	callGetJobViewById,
	callGetJobViews,
	callGetJobViewsByJobId,
	callGetJobViewsByJobIdAndUserId,
	callGetJobViewsByUserId,
	callUpdateJobView,
} from '@/services/job-view.service';
import { APIResult } from '@/types/api-result';
import { JobView } from '@/types/job-view';
import { useMemo } from 'react';

export const useJobViewData = () => {
	const getJobViews = async (): Promise<APIResult<JobView[]>> => {
		return await callGetJobViews();
	};

	const getJobViewById = async (id: string): Promise<APIResult<JobView>> => {
		return await callGetJobViewById(id);
	};

	const createJobView = async (
		JobView: Partial<JobView>
	): Promise<APIResult<JobView>> => {
		return await callCreateJobView(JobView);
	};

	const updateJobView = async (
		id: string,
		JobView: Partial<JobView>
	): Promise<APIResult<JobView>> => {
		return await callUpdateJobView(id, JobView);
	};

	const deleteJobView = async (id: string): Promise<APIResult> => {
		return await callDeleteJobView(id);
	};

	const getJobViewsByJobId = async (
		job_id: string
	): Promise<APIResult<JobView[]>> => {
		return await callGetJobViewsByJobId(job_id);
	};

	const getJobViewsByUserId = async (
		user_id: string
	): Promise<APIResult<JobView[]>> => {
		return await callGetJobViewsByUserId(user_id);
	};

	const getJobViewsByJobIdAndUserId = async (
		job_id: string,
		user_id: string
	): Promise<APIResult<JobView[]>> => {
		return await callGetJobViewsByJobIdAndUserId(job_id, user_id);
	};

	return useMemo(
		() => ({
			getJobViews,
			getJobViewById,
			getJobViewsByJobId,
			getJobViewsByUserId,
			getJobViewsByJobIdAndUserId,
			createJobView,
			updateJobView,
			deleteJobView,
		}),
		[]
	);
};
