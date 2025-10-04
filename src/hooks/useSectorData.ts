import {
	callCreateSector,
	callDeleteSector,
	callGetSectorById,
	callGetSectorByName,
	callGetSectors,
	callUpdateSector,
} from '@/services/sector.service';
import { APIResult } from '@/types/api-result';
import { Sector } from '@/types/sector';
import { useMemo } from 'react';

export const useSectorData = () => {
	const getSectors = async (): Promise<APIResult<Sector[]>> => {
		return await callGetSectors();
	};

	const getSectorById = async (id: number): Promise<APIResult<Sector>> => {
		return await callGetSectorById(id);
	};

	const createSector = async (
		Sector: Partial<Sector>
	): Promise<APIResult<Sector>> => {
		return await callCreateSector(Sector);
	};

	const updateSector = async (
		id: number,
		Sector: Partial<Sector>
	): Promise<APIResult<Sector>> => {
		return await callUpdateSector(id, Sector);
	};

	const deleteSector = async (id: number): Promise<APIResult> => {
		return await callDeleteSector(id);
	};

	const getSectorByName = async (
		name: string
	): Promise<APIResult<Sector>> => {
		return await callGetSectorByName(name);
	};

	return useMemo(
		() => ({
			getSectors,
			getSectorById,
			getSectorByName,
			createSector,
			updateSector,
			deleteSector,
		}),
		[]
	);
};
