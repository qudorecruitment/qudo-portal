import {
	callCreatePreferredLocation,
	callDeletePreferredLocation,
	callGetPreferredLocationByCityIdAndUserId,
	callGetPreferredLocationById,
	callGetPreferredLocations,
	callGetPreferredLocationsByCityId,
	callGetPreferredLocationsByUserId,
	callUpdatePreferredLocation,
} from '@/services/preferred-location.service';
import { APIResult } from '@/types/api-result';
import { PreferredLocation } from '@/types/preferred-location';
import { useMemo } from 'react';

export const usePreferredLocationData = () => {
	const getPreferredLocations = async (): Promise<
		APIResult<PreferredLocation[]>
	> => {
		return await callGetPreferredLocations();
	};

	const getPreferredLocationById = async (
		id: string
	): Promise<APIResult<PreferredLocation>> => {
		return await callGetPreferredLocationById(id);
	};

	const createPreferredLocation = async (
		PreferredLocation: Partial<PreferredLocation>
	): Promise<APIResult<PreferredLocation>> => {
		return await callCreatePreferredLocation(PreferredLocation);
	};

	const updatePreferredLocation = async (
		id: string,
		PreferredLocation: Partial<PreferredLocation>
	): Promise<APIResult<PreferredLocation>> => {
		return await callUpdatePreferredLocation(id, PreferredLocation);
	};

	const deletePreferredLocation = async (id: string): Promise<APIResult> => {
		return await callDeletePreferredLocation(id);
	};

	const getPreferredLocationsByCityId = async (
		city_id: number
	): Promise<APIResult<PreferredLocation[]>> => {
		return await callGetPreferredLocationsByCityId(city_id);
	};

	const getPreferredLocationsByUserId = async (
		user_id: string
	): Promise<APIResult<PreferredLocation[]>> => {
		return await callGetPreferredLocationsByUserId(user_id);
	};

	const getPreferredLocationByCityIdAndUserId = async (
		city_id: number,
		user_id: string
	): Promise<APIResult<PreferredLocation>> => {
		return await callGetPreferredLocationByCityIdAndUserId(
			city_id,
			user_id
		);
	};

	return useMemo(
		() => ({
			getPreferredLocations,
			getPreferredLocationById,
			getPreferredLocationsByCityId,
			getPreferredLocationsByUserId,
			getPreferredLocationByCityIdAndUserId,
			createPreferredLocation,
			updatePreferredLocation,
			deletePreferredLocation,
		}),
		[]
	);
};
