import {
	callCreateCV,
	callDeleteCV,
	callGetCVByCode,
	callGetCVById,
	callGetCVs,
	callGetCVsByUserId,
	callUpdateCV,
} from '@/services/cv.service';
import { APIResult } from '@/types/api-result';
import { CV } from '@/types/cv';
import { useMemo } from 'react';

export const useCVData = () => {
	const getCVs = async (): Promise<APIResult<CV[]>> => {
		return await callGetCVs();
	};

	const getCVById = async (id: string): Promise<APIResult<CV>> => {
		return await callGetCVById(id);
	};

	const createCV = async (CV: Partial<CV>): Promise<APIResult<CV>> => {
		return await callCreateCV(CV);
	};

	const updateCV = async (
		id: string,
		CV: Partial<CV>
	): Promise<APIResult<CV>> => {
		return await callUpdateCV(id, CV);
	};

	const deleteCV = async (id: string): Promise<APIResult> => {
		return await callDeleteCV(id);
	};

	const getCVsByUserId = async (
		user_id: string
	): Promise<APIResult<CV[]>> => {
		return await callGetCVsByUserId(user_id);
	};

	const getCVByCode = async (code: string): Promise<APIResult<CV>> => {
		return await callGetCVByCode(code);
	};

	return useMemo(
		() => ({
			getCVs,
			getCVById,
			getCVsByUserId,
			getCVByCode,
			createCV,
			updateCV,
			deleteCV,
		}),
		[]
	);
};
