import DropDown from '@/components/elements/drop-down';
import NavigationLink from '@/components/elements/navigation-link';
import { useCompanyData } from '@/hooks/useCompanyData';
import { useCompanyUserData } from '@/hooks/useCompanyUserData';
import useAuthStore from '@/stores/useAuthStore';
import { Company } from '@/types/company';
import {
	IconBellFilled,
	IconBriefcase2Filled,
	IconBuildings,
	IconChartPieFilled,
	IconCircleMinus,
	IconFileFilled,
	IconMenu2,
	IconSettingsFilled,
	IconUserEdit,
	IconUserFilled,
	IconUserShield,
	IconX,
} from '@tabler/icons-react';
import { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';

type CompanyItem = {
	id: number;
	name?: string;
};

const MainLayout = () => {
	const { logout, internalUser, setCompany, company } = useAuthStore();
	const { getCompanyUsersByUserId } = useCompanyUserData();
	const { getCompanies } = useCompanyData();
	const [sidebarOpen, setSidebarOpen] = useState(false);
	const [companies, setCompanies] = useState<Company[]>([]);
	const [selectedCompany, setSelectedCompany] = useState<CompanyItem | null>(
		null
	);
	const [internalCompanies, setInternalCompanies] = useState<CompanyItem[]>(
		[]
	);
	const location = useLocation();

	const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

	const getPageTitle = () => {
		const path = location.pathname;
		if (path.startsWith('/dashboard/jobs')) return 'Jobs';
		if (path.startsWith('/dashboard/applications')) return 'Applications';
		if (path.startsWith('/dashboard/reports')) return 'Reports';
		if (path.startsWith('/dashboard/settings')) return 'Settings';
		return 'Dashboard'; // Default title
	};

	useEffect(() => {
		const populateCompanies = async () => {
			if (internalUser) {
				if (internalUser.role_id === 1) {
					const allCompanies = await getCompanies();
					if (allCompanies.isSuccess && allCompanies.data) {
						setInternalCompanies(
							allCompanies.data.map((company) => ({
								id: company.id,
								name: company.name,
							})) || []
						);
						setCompanies(allCompanies.data || []);
						setSelectedCompany({
							id: company?.id || 0,
							name: company?.name,
						});
					}
					return;
				}
				const companiesForUser = await getCompanyUsersByUserId(
					internalUser.id
				);
				const companies = await getCompanies();
				if (!companiesForUser.isSuccess || !companies.isSuccess) {
					return;
				}
				setCompanies(companies.data || []);
				const userCompanies = companiesForUser.data?.map(
					(companyUser) => {
						const company = companies.data?.find(
							(company) => company.id === companyUser.company_id
						);
						return {
							id: companyUser.company_id,
							name: company?.name,
						};
					}
				);
				setInternalCompanies(userCompanies || []);
				setSelectedCompany({
					id: company?.id || 0,
					name: company?.name,
				});
			}
		};
		populateCompanies();
	}, [internalUser, company]);

	const handleCompanyChange = (companyId: number) => {
		const company = companies.find((company) => company.id === companyId);
		setSelectedCompany(company || null);
		setCompany(company || null);

		console.log(selectedCompany);
		console.log(companyId);
	};

	return (
		<div className='flex min-h-dvh h-full bg-[#F7F7F7]'>
			<div className='fixed flex items-center w-full px-4 py-4 md:hidden bg-[#28589F] text-white'>
				<button onClick={toggleSidebar}>
					<IconMenu2 size={20} />
				</button>
				<span className='flex-1 w-full text-lg font-semibold text-center'>
					{getPageTitle()}
				</span>
				<span className='block w-5'></span>
			</div>
			<aside
				className={`fixed inset-y-0 left-0 z-40 w-full md:w-64 bg-white p-4 text-black transform ${
					sidebarOpen ? 'translate-x-0' : '-translate-x-full'
				} transition-transform md:relative md:translate-x-0 flex divide-y flex-col gap-4 min-h-dvh md:side-shadow`}>
				<div className='flex flex-col gap-4'>
					<div className='flex items-center gap-4'>
						<img
							src='/icon.png'
							alt='Logo'
							className='w-12'
						/>
						<div className='flex-1 min-w-0 text-gray-600'>
							<div className='text-sm'>
								{internalUser?.first_name}{' '}
								{internalUser?.last_name}
							</div>
							<div className='overflow-hidden text-xs text-ellipsis whitespace-nowrap'>
								{internalUser?.email}
							</div>
						</div>
					</div>
					<div className=''>
						<DropDown
							name='city'
							value={selectedCompany?.id}
							onChange={(e) =>
								handleCompanyChange(Number(e.target.value))
							}
							data={internalCompanies}
						/>
					</div>
				</div>
				<nav className='pt-4'>
					<ul className='menu'>
						<li>
							<NavigationLink
								to='/dashboard'
								onClick={toggleSidebar}
								end
								text='Dashboard'>
								<IconChartPieFilled size={20} />
							</NavigationLink>
							<NavigationLink
								to='/dashboard/jobs'
								onClick={toggleSidebar}
								text='Jobs'>
								<IconBriefcase2Filled size={20} />
							</NavigationLink>
							<NavigationLink
								to='/dashboard/applications'
								onClick={toggleSidebar}
								text='Applications'>
								<IconFileFilled size={20} />
							</NavigationLink>
						</li>
					</ul>
				</nav>
				<div className='pt-4'>
					<NavigationLink
						to='/dashboard/notifications'
						onClick={toggleSidebar}
						end
						text='Notifications'>
						<IconBellFilled size={20} />
					</NavigationLink>
					<NavigationLink
						to='/dashboard/profile'
						onClick={toggleSidebar}
						end
						text='Profile'>
						<IconUserFilled size={20} />
					</NavigationLink>
					<NavigationLink
						to='/dashboard/administration'
						onClick={toggleSidebar}
						end
						text='Administration'>
						<IconSettingsFilled size={20} />
					</NavigationLink>
					<NavigationLink
						to='/dashboard/team-management'
						onClick={toggleSidebar}
						end
						text='Team Management'>
						<IconUserEdit size={20} />
					</NavigationLink>
					<button
						onClick={toggleSidebar}
						className='absolute top-4 right-4 md:hidden'>
						<IconX size={20} />
					</button>
				</div>
				{internalUser?.role_id === 1 && (
					<div className='pt-4'>
						<NavigationLink
							to='/dashboard/company-management'
							onClick={toggleSidebar}
							end
							text='Company Management'>
							<IconBuildings size={20} />
						</NavigationLink>
						<NavigationLink
							to='/dashboard/admin-management'
							onClick={toggleSidebar}
							end
							text='Admin Management'>
							<IconUserShield size={20} />
						</NavigationLink>
					</div>
				)}
				<div className='flex-1 pt-4'>
					<NavigationLink
						onClick={logout}
						end
						noHighlight
						text='Sign Out'>
						<IconCircleMinus size={20} />
					</NavigationLink>
				</div>
			</aside>

			<main className='flex-1 bg-[#fcfafa] border-l pt-20 p-4 md:p-10'>
				<Outlet />
			</main>
		</div>
	);
};

export default MainLayout;
