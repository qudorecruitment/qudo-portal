import {
	callCreatePreferredSector,
	callDeletePreferredSector,
	callGetPreferredSectorById,
	callGetPreferredSectorBySectorIdAndUserId,
	callGetPreferredSectors,
	callGetPreferredSectorsBySectorId,
	callGetPreferredSectorsByUserId,
	callUpdatePreferredSector,
} from '@/services/oreferred-sector.service';
import { APIResult } from '@/types/api-result';
import { PreferredSector } from '@/types/preferred-sector';
import { useMemo } from 'react';

export const usePreferredSectorData = () => {
	const getPreferredSectors = async (): Promise<
		APIResult<PreferredSector[]>
	> => {
		return await callGetPreferredSectors();
	};

	const getPreferredSectorById = async (
		id: string
	): Promise<APIResult<PreferredSector>> => {
		return await callGetPreferredSectorById(id);
	};

	const createPreferredSector = async (
		PreferredSector: Partial<PreferredSector>
	): Promise<APIResult<PreferredSector>> => {
		return await callCreatePreferredSector(PreferredSector);
	};

	const updatePreferredSector = async (
		id: string,
		PreferredSector: Partial<PreferredSector>
	): Promise<APIResult<PreferredSector>> => {
		return await callUpdatePreferredSector(id, PreferredSector);
	};

	const deletePreferredSector = async (id: string): Promise<APIResult> => {
		return await callDeletePreferredSector(id);
	};

	const getPreferredSectorsBySectorId = async (
		sector_id: number
	): Promise<APIResult<PreferredSector[]>> => {
		return await callGetPreferredSectorsBySectorId(sector_id);
	};

	const getPreferredSectorsByUserId = async (
		user_id: string
	): Promise<APIResult<PreferredSector[]>> => {
		return await callGetPreferredSectorsByUserId(user_id);
	};

	const getPreferredSectorBySectorIdAndUserId = async (
		sector_id: number,
		user_id: string
	): Promise<APIResult<PreferredSector>> => {
		return await callGetPreferredSectorBySectorIdAndUserId(
			sector_id,
			user_id
		);
	};

	return useMemo(
		() => ({
			getPreferredSectors,
			getPreferredSectorById,
			getPreferredSectorsBySectorId,
			getPreferredSectorsByUserId,
			getPreferredSectorBySectorIdAndUserId,
			createPreferredSector,
			updatePreferredSector,
			deletePreferredSector,
		}),
		[]
	);
};
