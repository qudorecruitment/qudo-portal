import { APIResult } from '@/types/api-result';
import { ContractType } from '@/types/contract-type';
import AxiosInstance, { handleAPIError } from '@/utils/api';

export const callGetContractTypes = async (): Promise<
	APIResult<ContractType[]>
> => {
	try {
		const response = await AxiosInstance.get(
			'/contract-type?includeChildren=true&portal_access=true'
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetContractTypeById = async (
	id: number
): Promise<APIResult<ContractType>> => {
	try {
		const response = await AxiosInstance.get(
			`/contract-type/id/${id}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callCreateContractType = async (
	ContractType: Partial<ContractType>
): Promise<APIResult<ContractType>> => {
	try {
		const response = await AxiosInstance.post(
			'/contract-type',
			ContractType
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callUpdateContractType = async (
	id: number,
	ContractType: Partial<ContractType>
): Promise<APIResult<ContractType>> => {
	try {
		const response = await AxiosInstance.patch(
			`/contract-type/id/${id}`,
			ContractType
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callDeleteContractType = async (
	id: number
): Promise<APIResult> => {
	try {
		await AxiosInstance.delete(`/contract-type/id/${id}`);
		return {
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};

export const callGetContractTypeByName = async (
	name: string
): Promise<APIResult<ContractType>> => {
	try {
		const response = await AxiosInstance.get(
			`/contract-type/name/${name}?includeChildren=true&portal_access=true`
		);
		return {
			data: response.data,
			isSuccess: true,
		};
	} catch (error) {
		return handleAPIError(error);
	}
};
