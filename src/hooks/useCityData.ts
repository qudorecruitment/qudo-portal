import {
	callCreateCity,
	callDeleteCity,
	callGetCities,
	callGetCitiesByCountryId,
	callGetCitiesByLongitudeAndLatitude,
	callGetCitiesByName,
	callGetCitiesByStateId,
	callGetCityById,
	callGetCityByNameAndCountryIdAndStateId,
	callUpdateCity,
} from '@/services/city.service';
import { APIResult } from '@/types/api-result';
import { City } from '@/types/city';
import { useMemo } from 'react';

export const useCityData = () => {
	const getCities = async (): Promise<APIResult<City[]>> => {
		return await callGetCities();
	};

	const getCityById = async (id: number): Promise<APIResult<City>> => {
		return await callGetCityById(id);
	};

	const createCity = async (
		City: Partial<City>
	): Promise<APIResult<City>> => {
		return await callCreateCity(City);
	};

	const updateCity = async (
		id: number,
		City: Partial<City>
	): Promise<APIResult<City>> => {
		return await callUpdateCity(id, City);
	};

	const deleteCity = async (id: number): Promise<APIResult> => {
		return await callDeleteCity(id);
	};

	const getCitiesByName = async (
		name: string
	): Promise<APIResult<City[]>> => {
		return await callGetCitiesByName(name);
	};

	const getCitiesByLongitudeAndLatitude = async (
		longitude: string,
		latitude: string
	): Promise<APIResult<City[]>> => {
		return await callGetCitiesByLongitudeAndLatitude(longitude, latitude);
	};

	const getCitiesByCountryId = async (
		country_id: number
	): Promise<APIResult<City[]>> => {
		return await callGetCitiesByCountryId(country_id);
	};

	const getCitiesByStateId = async (
		state_id: number
	): Promise<APIResult<City[]>> => {
		return await callGetCitiesByStateId(state_id);
	};

	const getCityByNameAndCountryIdAndStateId = async (
		name: string,
		country_id: number,
		state_id: number
	): Promise<APIResult<City>> => {
		return await callGetCityByNameAndCountryIdAndStateId(
			name,
			country_id,
			state_id
		);
	};

	return useMemo(
		() => ({
			getCities,
			getCityById,
			getCitiesByName,
			getCitiesByLongitudeAndLatitude,
			getCitiesByCountryId,
			getCitiesByStateId,
			getCityByNameAndCountryIdAndStateId,
			createCity,
			updateCity,
			deleteCity,
		}),
		[]
	);
};
