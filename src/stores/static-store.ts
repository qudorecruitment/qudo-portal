import { callGetActionTypes } from '@/services/action-type.service';
import { callGetApplicationStatuses } from '@/services/application-status.service';
import { callGetCities } from '@/services/city.service';
import { callGetContinents } from '@/services/continent.service';
import { callGetContractTypes } from '@/services/contract-type.service';
import { callGetCountryLanguages } from '@/services/country-language.service';
import { callGetCountries } from '@/services/country.service';
import { callGetJobStatuses } from '@/services/job-status.service';
import { callGetLanguages } from '@/services/language.service';
import { callGetLocationTypes } from '@/services/location-type.service';
import { callGetRoles } from '@/services/role.service';
import { callGetSectors } from '@/services/sector.service';
import { callGetStates } from '@/services/state.service';
import { ActionType } from '@/types/action-type';
import { ApplicationStatus } from '@/types/application-status';
import { City } from '@/types/city';
import { Continent } from '@/types/continent';
import { ContractType } from '@/types/contract-type';
import { Country } from '@/types/country';
import { CountryLanguage } from '@/types/country-language';
import { JobStatus } from '@/types/job-status';
import { Language } from '@/types/language';
import { LocationType } from '@/types/location-type';
import { Role } from '@/types/role';
import { Sector } from '@/types/sector';
import { State } from '@/types/state';
import { create, StateCreator } from 'zustand';
import { createJSONStorage, persist, PersistOptions } from 'zustand/middleware';

type StaticStore = {
	actionTypes: ActionType[];
	applicationStatuses: ApplicationStatus[];
	cities: City[];
	continents: Continent[];
	contractTypes: ContractType[];
	countries: Country[];
	countryLanguages: CountryLanguage[];
	jobStatuses: JobStatus[];
	languages: Language[];
	locationTypes: LocationType[];
	roles: Role[];
	sectors: Sector[];
	states: State[];
	setStaticData: () => Promise<void>;
};

type StaticPersist = (
	config: StateCreator<StaticStore>,
	options: PersistOptions<StaticStore>
) => StateCreator<StaticStore>;

export const useStaticStore = create<StaticStore, []>(
	(persist as StaticPersist)(
		(set, get): StaticStore => {
			return {
				actionTypes: [],
				applicationStatuses: [],
				cities: [],
				continents: [],
				contractTypes: [],
				countries: [],
				countryLanguages: [],
				jobStatuses: [],
				languages: [],
				locationTypes: [],
				roles: [],
				sectors: [],
				states: [],
				setStaticData: async () => {
					const {
						actionTypes,
						applicationStatuses,
						cities,
						continents,
						contractTypes,
						countries,
						countryLanguages,
						jobStatuses,
						languages,
						locationTypes,
						roles,
						sectors,
						states,
					} = get();

					const staticDataConfig = [
						{
							key: 'actionTypes',
							data: actionTypes,
							fetchFn: callGetActionTypes,
						},
						{
							key: 'applicationStatuses',
							data: applicationStatuses,
							fetchFn: callGetApplicationStatuses,
						},
						{ key: 'cities', data: cities, fetchFn: callGetCities },
						{
							key: 'continents',
							data: continents,
							fetchFn: callGetContinents,
						},
						{
							key: 'contractTypes',
							data: contractTypes,
							fetchFn: callGetContractTypes,
						},
						{
							key: 'countries',
							data: countries,
							fetchFn: callGetCountries,
						},
						{
							key: 'countryLanguages',
							data: countryLanguages,
							fetchFn: callGetCountryLanguages,
						},
						{
							key: 'jobStatuses',
							data: jobStatuses,
							fetchFn: callGetJobStatuses,
						},
						{
							key: 'languages',
							data: languages,
							fetchFn: callGetLanguages,
						},
						{
							key: 'locationTypes',
							data: locationTypes,
							fetchFn: callGetLocationTypes,
						},
						{ key: 'roles', data: roles, fetchFn: callGetRoles },
						{
							key: 'sectors',
							data: sectors,
							fetchFn: callGetSectors,
						},
						{ key: 'states', data: states, fetchFn: callGetStates },
					];

					const fetchDataPromises = staticDataConfig.map(
						({ data, fetchFn }) =>
							data.length ? Promise.resolve(null) : fetchFn()
					);

					const results = await Promise.allSettled(fetchDataPromises);

					staticDataConfig.forEach(({ key }, index) => {
						const result = results[index];
						if (
							result.status === 'fulfilled' &&
							result.value?.isSuccess
						) {
							set({ [key]: result.value.data });
						}
					});
				},
			};
		},
		{
			name: 'static-storage',
			storage: createJSONStorage(() => localStorage),
		}
	)
);
