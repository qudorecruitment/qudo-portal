import Card from '@/components/elements/card';
import DropDown from '@/components/elements/drop-down';
import PrimaryButton from '@/components/elements/primary-button';
import { useCityData } from '@/hooks/useCityData';
import { useCompanyData } from '@/hooks/useCompanyData';
import { useCompanyLocationData } from '@/hooks/useCompanyLocationData';
import { useCompanySectorData } from '@/hooks/useCompanySectorData';
import { useSectorData } from '@/hooks/useSectorData';
import useAuthStore from '@/stores/useAuthStore';
import { City } from '@/types/city';
import { CompanyLocation } from '@/types/company-location';
import { CompanySector } from '@/types/company-sector';
import { Sector } from '@/types/sector';
import { IconTrash } from '@tabler/icons-react';
import { useEffect, useState } from 'react';
import ReactQuill from 'react-quill-new';

const Profile = () => {
	const { company, setCompany } = useAuthStore();
	const {
		createCompanyLocation,
		getCompanyLocationsByCompanyId,
		deleteCompanyLocation,
	} = useCompanyLocationData();
	const {
		getCompanySectorsByCompanyId,
		createCompanySector,
		deleteCompanySector,
	} = useCompanySectorData();
	const { getSectors } = useSectorData();
	const { getCities } = useCityData();
	const { getCompanyById, updateCompany } = useCompanyData();

	const [bio, setBio] = useState(company?.bio);
	const [sectors, setSectors] = useState<Sector[]>([]);
	const [selectedSectorId, setSelectedSectorId] = useState<
		number | undefined
	>();
	const [cities, setCities] = useState<City[]>([]);
	const [selectedCityId, setSelectedCityId] = useState<number | undefined>();

	const [companyLocations, setCompanyLocations] = useState<CompanyLocation[]>(
		[]
	);
	const [companySectors, setCompanySectors] = useState<CompanySector[]>([]);

	useEffect(() => {
		const getData = async () => {
			if (company?.id) {
				const companyLocations = await getCompanyLocationsByCompanyId(
					company.id
				);
				const companySectors = await getCompanySectorsByCompanyId(
					company.id
				);
				setCompanyLocations(companyLocations.data || []);
				setCompanySectors(companySectors.data || []);

				const sectors = await getSectors();
				const sectorsToAdd = sectors.data?.filter(
					(sector) =>
						!companySectors.data?.some(
							(companySector) =>
								companySector.sector_id === sector.id
						)
				);
				setSectors(sectorsToAdd || []);
				setSelectedSectorId(sectorsToAdd?.[0]?.id);

				const cities = await getCities();
				const citiesToAdd = cities.data?.filter(
					(city) =>
						!companyLocations.data?.some(
							(companyLocation) =>
								companyLocation.city_id === city.id
						)
				);
				setCities(citiesToAdd || []);
				setSelectedCityId(citiesToAdd?.[0]?.id);
			}
		};
		getData();
	}, [company]);

	const handleAddSector = async () => {
		if (selectedSectorId) {
			await createCompanySector({
				company_id: company?.id,
				sector_id: selectedSectorId,
			});
			const companyResult = await getCompanyById(company!.id);
			if (companyResult.isSuccess && companyResult.data) {
				setCompany(companyResult.data);
			}
		}
	};

	const handleRemoveSector = async (id: number) => {
		await deleteCompanySector(id);
		const companyResult = await getCompanyById(company!.id);
		if (companyResult.isSuccess && companyResult.data) {
			setCompany(companyResult.data);
		}
	};

	const handleAddLocation = async () => {
		if (selectedCityId) {
			await createCompanyLocation({
				company_id: company?.id,
				city_id: selectedCityId,
			});
			const companyResult = await getCompanyById(company!.id);
			if (companyResult.isSuccess && companyResult.data) {
				setCompany(companyResult.data);
			}
		}
	};

	const handleRemoveLocation = async (id: number) => {
		await deleteCompanyLocation(id);
		const companyResult = await getCompanyById(company!.id);
		if (companyResult.isSuccess && companyResult.data) {
			setCompany(companyResult.data);
		}
	};

	const handleUpdateCompanyBio = async () => {
		if (company) {
			await updateCompany(company.id, {
				bio: bio,
			});
			const companyResult = await getCompanyById(company!.id);
			if (companyResult.isSuccess && companyResult.data) {
				setCompany(companyResult.data);
			}
		}
	};

	const handleOpenImageUpload = () => {
		console.log('open image upload');
	};

	return (
		<div className='flex flex-col flex-1 max-w-[1260px] gap-4'>
			<h3 className='text-xl font-semibold'>Team Profile</h3>
			<Card>
				<div className='flex flex-col items-center justify-center w-full h-full p-4 pb-4'>
					<div
						onClick={handleOpenImageUpload}
						style={{ cursor: 'pointer' }}>
						{company?.icon ? (
							<div className='p-2 px-4'>
								<img
									src={company.icon}
									alt='Company Icon'
									className='w-12 h-12 rounded-full'
								/>
							</div>
						) : (
							<div className='w-auto h-auto p-2 px-4 font-semibold text-white bg-[#2581ec] rounded-xl text-4xl'>
								{company?.name.charAt(0).toUpperCase()}
							</div>
						)}
					</div>
					<h1 className='text-2xl'>{company?.name}</h1>
				</div>
			</Card>
			<div className='grid grid-cols-1 gap-8 xl:grid-cols-2'>
				<Card>
					<h1 className='text-xl font-semibold'>Bio</h1>
					<div>
						<ReactQuill
							theme='snow'
							id='short_description'
							value={bio}
							onChange={setBio}
							modules={{
								toolbar: [
									['bold', 'italic', 'underline'],
									['link'],
									[{ list: 'ordered' }, { list: 'bullet' }],
								],
							}}
							className='flex-1 bg-[#fcfcfc] w-100 rounded-lg text-[#102031] shadow-sm text-md [&_.ql-editor]:px-4 [&_.ql-editor]:py-6 [&_.ql-editor]:text-[16px] [&_.ql-container]:rounded-b-lg [&_.ql-toolbar]:rounded-t-lg [&_.ql-container]:h-[200px]'
						/>
					</div>
					<PrimaryButton
						text='Update'
						onClick={handleUpdateCompanyBio}
					/>
				</Card>
				<div className='flex flex-col gap-4'>
					<div className='flex flex-1'>
						<Card>
							<h1 className='text-xl font-semibold'>Sectors</h1>
							<div className='flex flex-col'>
								{companySectors.map((sector) => (
									<div
										key={sector.id}
										className='flex flex-row gap-2 pb-4'>
										<div className='flex-1'>
											{sector.Sector.name}
										</div>
										<IconTrash
											color='red'
											className='cursor-pointer'
											onClick={() =>
												handleRemoveSector(sector.id)
											}
										/>
									</div>
								))}
								<div className='flex flex-row gap-2'>
									<DropDown
										data={sectors.map((sector) => ({
											name: sector.name,
											id: sector.id,
										}))}
										onChange={(e) => {
											const value =
												e.target.value === ''
													? undefined
													: parseInt(e.target.value);
											setSelectedSectorId(value);
										}}
										name='sector'
										value={selectedSectorId}
									/>
									<PrimaryButton
										text='Add Sector'
										onClick={handleAddSector}
									/>
								</div>
							</div>
						</Card>
					</div>
					<div className='flex flex-1'>
						<Card>
							<h1 className='text-xl font-semibold'>Locations</h1>
							<div className='flex flex-col gap-2'>
								{companyLocations.map((location) => (
									<div
										key={location.id}
										className='flex flex-row gap-2 pb-4'>
										<div className='flex-1'>
											{location.City.name}
										</div>
										<IconTrash
											color='red'
											className='cursor-pointer'
											onClick={() =>
												handleRemoveLocation(
													location.id
												)
											}
										/>
									</div>
								))}
								<div className='flex flex-row gap-2'>
									<DropDown
										data={cities.map((city) => ({
											name: city.name,
											id: city.id,
										}))}
										onChange={(e) => {
											const value =
												e.target.value === ''
													? undefined
													: parseInt(e.target.value);
											setSelectedCityId(value);
										}}
										name='city'
										value={selectedCityId}
									/>
									<PrimaryButton
										text='Add Location'
										onClick={handleAddLocation}
									/>
								</div>
							</div>
						</Card>
					</div>
				</div>
			</div>
		</div>
	);
};

export default Profile;
