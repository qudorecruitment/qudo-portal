import {
	callCreateJobFavourite,
	callDeleteJobFavourite,
	callGetJobFavouriteById,
	callGetJobFavouriteByJobIdAndUserId,
	callGetJobFavourites,
	callGetJobFavouritesByJobId,
	callGetJobFavouritesByUserId,
	callUpdateJobFavourite,
} from '@/services/job-favourite.service';
import { APIResult } from '@/types/api-result';
import { JobFavourite } from '@/types/job-favourite';
import { useMemo } from 'react';

export const useJobFavouriteData = () => {
	const getJobFavourites = async (): Promise<APIResult<JobFavourite[]>> => {
		return await callGetJobFavourites();
	};

	const getJobFavouriteById = async (
		id: string
	): Promise<APIResult<JobFavourite>> => {
		return await callGetJobFavouriteById(id);
	};

	const createJobFavourite = async (
		JobFavourite: Partial<JobFavourite>
	): Promise<APIResult<JobFavourite>> => {
		return await callCreateJobFavourite(JobFavourite);
	};

	const updateJobFavourite = async (
		id: string,
		JobFavourite: Partial<JobFavourite>
	): Promise<APIResult<JobFavourite>> => {
		return await callUpdateJobFavourite(id, JobFavourite);
	};

	const deleteJobFavourite = async (id: string): Promise<APIResult> => {
		return await callDeleteJobFavourite(id);
	};

	const getJobFavouritesByJobId = async (
		job_id: string
	): Promise<APIResult<JobFavourite[]>> => {
		return await callGetJobFavouritesByJobId(job_id);
	};

	const getJobFavouritesByUserId = async (
		user_id: string
	): Promise<APIResult<JobFavourite[]>> => {
		return await callGetJobFavouritesByUserId(user_id);
	};

	const getJobFavouriteByJobIdAndUserId = async (
		job_id: string,
		user_id: string
	): Promise<APIResult<JobFavourite>> => {
		return await callGetJobFavouriteByJobIdAndUserId(job_id, user_id);
	};

	return useMemo(
		() => ({
			getJobFavourites,
			getJobFavouriteById,
			getJobFavouritesByJobId,
			getJobFavouritesByUserId,
			getJobFavouriteByJobIdAndUserId,
			createJobFavourite,
			updateJobFavourite,
			deleteJobFavourite,
		}),
		[]
	);
};
