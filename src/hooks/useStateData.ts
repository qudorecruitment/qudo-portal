import {
	callCreateState,
	callDeleteState,
	callGetStateByCode,
	callGetStateById,
	callGetStates,
	callGetStatesByCountryId,
	callGetStatesByName,
	callUpdateState,
} from '@/services/state.service';
import { APIResult } from '@/types/api-result';
import { State } from '@/types/state';
import { useMemo } from 'react';

export const useStateData = () => {
	const getStates = async (): Promise<APIResult<State[]>> => {
		return await callGetStates();
	};

	const getStateById = async (id: number): Promise<APIResult<State>> => {
		return await callGetStateById(id);
	};

	const createState = async (
		State: Partial<State>
	): Promise<APIResult<State>> => {
		return await callCreateState(State);
	};

	const updateState = async (
		id: number,
		State: Partial<State>
	): Promise<APIResult<State>> => {
		return await callUpdateState(id, State);
	};

	const deleteState = async (id: number): Promise<APIResult> => {
		return await callDeleteState(id);
	};

	const getStatesByCountryId = async (
		country_id: number
	): Promise<APIResult<State[]>> => {
		return await callGetStatesByCountryId(country_id);
	};

	const getStatesByName = async (
		name: string
	): Promise<APIResult<State[]>> => {
		return await callGetStatesByName(name);
	};

	const getStateByCode = async (code: string): Promise<APIResult<State>> => {
		return await callGetStateByCode(code);
	};

	return useMemo(
		() => ({
			getStates,
			getStateById,
			getStatesByCountryId,
			getStatesByName,
			getStateByCode,
			createState,
			updateState,
			deleteState,
		}),
		[]
	);
};
