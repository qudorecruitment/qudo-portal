import {
	callCreateActionType,
	callDeleteActionType,
	callGetActionTypeById,
	callGetActionTypeByName,
	callGetActionTypes,
	callUpdateActionType,
} from '@/services/action-type.service';
import { ActionType } from '@/types/action-type';
import { APIResult } from '@/types/api-result';
import { useMemo } from 'react';

export const useActionTypeData = () => {
	const getActionTypes = async (): Promise<APIResult<ActionType[]>> => {
		return await callGetActionTypes();
	};

	const getActionTypeById = async (
		id: number
	): Promise<APIResult<ActionType>> => {
		return await callGetActionTypeById(id);
	};

	const createActionType = async (
		ActionType: Partial<ActionType>
	): Promise<APIResult<ActionType>> => {
		return await callCreateActionType(ActionType);
	};

	const updateActionType = async (
		id: number,
		ActionType: Partial<ActionType>
	): Promise<APIResult<ActionType>> => {
		return await callUpdateActionType(id, ActionType);
	};

	const deleteActionType = async (id: number): Promise<APIResult> => {
		return await callDeleteActionType(id);
	};

	const getActionTypeByName = async (
		name: string
	): Promise<APIResult<ActionType>> => {
		return await callGetActionTypeByName(name);
	};

	return useMemo(
		() => ({
			getActionTypes,
			getActionTypeById,
			getActionTypeByName,
			createActionType,
			updateActionType,
			deleteActionType,
		}),
		[]
	);
};
