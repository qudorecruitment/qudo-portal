import {
	callCreateContractType,
	callDeleteContractType,
	callGetContractTypeById,
	callGetContractTypeByName,
	callGetContractTypes,
	callUpdateContractType,
} from '@/services/contract-type.service';
import { APIResult } from '@/types/api-result';
import { ContractType } from '@/types/contract-type';
import { useMemo } from 'react';

export const useContractTypeData = () => {
	const getContractTypes = async (): Promise<APIResult<ContractType[]>> => {
		return await callGetContractTypes();
	};

	const getContractTypeById = async (
		id: number
	): Promise<APIResult<ContractType>> => {
		return await callGetContractTypeById(id);
	};

	const createContractType = async (
		ContractType: Partial<ContractType>
	): Promise<APIResult<ContractType>> => {
		return await callCreateContractType(ContractType);
	};

	const updateContractType = async (
		id: number,
		ContractType: Partial<ContractType>
	): Promise<APIResult<ContractType>> => {
		return await callUpdateContractType(id, ContractType);
	};

	const deleteContractType = async (id: number): Promise<APIResult> => {
		return await callDeleteContractType(id);
	};

	const getContractTypeByName = async (
		name: string
	): Promise<APIResult<ContractType>> => {
		return await callGetContractTypeByName(name);
	};

	return useMemo(
		() => ({
			getContractTypes,
			getContractTypeById,
			getContractTypeByName,
			createContractType,
			updateContractType,
			deleteContractType,
		}),
		[]
	);
};
