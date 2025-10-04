import Card from '@/components/elements/card';
import PrimaryButton from '@/components/elements/primary-button';
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from '@/components/ui/table';
import { useCompanyData } from '@/hooks/useCompanyData';
import { Company } from '@/types/company';
import { IconCheck, IconX } from '@tabler/icons-react';
import { useCallback, useEffect, useState } from 'react';

const CompanyManagement = () => {
	const { getCompanies, updateCompany } = useCompanyData();
	const [allCompanies, setAllCompanies] = useState<Company[]>([]);

	const updateCompanies = useCallback(async () => {
		const result = await getCompanies();
		if (result.isSuccess && result.data) {
			setAllCompanies(result.data);
		}
	}, [getCompanies]);

	useEffect(() => {
		const setCompanyData = async () => {
			await updateCompanies();
		};
		setCompanyData();
	}, [updateCompanies]);

	const handleStatusUpdate = async (company: Company) => {
		await updateCompany(company.id, {
			has_signed: !company.has_signed,
		});
		await updateCompanies();
	};

	return (
		<div>
			<div className='flex flex-col justify-start flex-1 w-full gap-4'>
				<h3 className='text-xl font-semibold'>Company Management</h3>
				<div className='w-full max-w-[1260px] mb-4'>
					<Card>
						<Table>
							<TableHeader>
								<TableRow>
									<TableHead>Name</TableHead>
									<TableHead>Status</TableHead>
									<TableHead></TableHead>
								</TableRow>
							</TableHeader>
							<TableBody>
								{allCompanies.map((company) => {
									return (
										<TableRow key={company.id}>
											<TableCell className='block overflow-hidden text-ellipsis'>
												{company.name}
											</TableCell>
											<TableCell>
												<span className='flex items-center gap-2'>
													{company.has_signed
														? `Has Signed`
														: 'Not Signed'}
													{company.has_signed ? (
														<IconCheck
															size={20}
															className='text-green-600'
														/>
													) : (
														<IconX
															size={20}
															className='text-red-600'
														/>
													)}
												</span>
											</TableCell>
											<TableCell className='flex-1'>
												<div className='flex-1 self-end justify-end flex'>
													<PrimaryButton
														text='Update Status'
														onClick={() =>
															handleStatusUpdate(
																company
															)
														}
													/>
												</div>
											</TableCell>
										</TableRow>
									);
								})}
							</TableBody>
						</Table>
					</Card>
				</div>
			</div>
		</div>
	);
};

export default CompanyManagement;
