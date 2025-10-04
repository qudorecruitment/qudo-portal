import {
	callCreateLocationType,
	callDeleteLocationType,
	callGetLocationTypeById,
	callGetLocationTypeByName,
	callGetLocationTypes,
	callUpdateLocationType,
} from '@/services/location-type.service';
import { APIResult } from '@/types/api-result';
import { LocationType } from '@/types/location-type';
import { useMemo } from 'react';

export const useLocationTypeData = () => {
	const getLocationTypes = async (): Promise<APIResult<LocationType[]>> => {
		return await callGetLocationTypes();
	};

	const getLocationTypeById = async (
		id: number
	): Promise<APIResult<LocationType>> => {
		return await callGetLocationTypeById(id);
	};

	const createLocationType = async (
		LocationType: Partial<LocationType>
	): Promise<APIResult<LocationType>> => {
		return await callCreateLocationType(LocationType);
	};

	const updateLocationType = async (
		id: number,
		LocationType: Partial<LocationType>
	): Promise<APIResult<LocationType>> => {
		return await callUpdateLocationType(id, LocationType);
	};

	const deleteLocationType = async (id: number): Promise<APIResult> => {
		return await callDeleteLocationType(id);
	};

	const getLocationTypeByName = async (
		name: string
	): Promise<APIResult<LocationType>> => {
		return await callGetLocationTypeByName(name);
	};

	return useMemo(
		() => ({
			getLocationTypes,
			getLocationTypeById,
			getLocationTypeByName,
			createLocationType,
			updateLocationType,
			deleteLocationType,
		}),
		[]
	);
};
