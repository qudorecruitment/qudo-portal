import {
	callCreateContinent,
	callDeleteContinent,
	callGetContinentByCode,
	callGetContinentById,
	callGetContinents,
	callUpdateContinent,
} from '@/services/continent.service';
import { APIResult } from '@/types/api-result';
import { Continent } from '@/types/continent';
import { useMemo } from 'react';

export const useContinentData = () => {
	const getContinents = async (): Promise<APIResult<Continent[]>> => {
		return await callGetContinents();
	};

	const getContinentById = async (
		id: number
	): Promise<APIResult<Continent>> => {
		return await callGetContinentById(id);
	};

	const createContinent = async (
		Continent: Partial<Continent>
	): Promise<APIResult<Continent>> => {
		return await callCreateContinent(Continent);
	};

	const updateContinent = async (
		id: number,
		Continent: Partial<Continent>
	): Promise<APIResult<Continent>> => {
		return await callUpdateContinent(id, Continent);
	};

	const deleteContinent = async (id: number): Promise<APIResult> => {
		return await callDeleteContinent(id);
	};

	const getContinentByCode = async (
		code: string
	): Promise<APIResult<Continent>> => {
		return await callGetContinentByCode(code);
	};

	const getContinentByName = async (
		name: string
	): Promise<APIResult<Continent>> => {
		return await callGetContinentByCode(name);
	};

	return useMemo(
		() => ({
			getContinents,
			getContinentById,
			getContinentByCode,
			getContinentByName,
			createContinent,
			updateContinent,
			deleteContinent,
		}),
		[]
	);
};
