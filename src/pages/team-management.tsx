import Card from '@/components/elements/card';
import PrimaryButton from '@/components/elements/primary-button';
import TextInput from '@/components/elements/text-input';
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from '@/components/ui/table';
import { useCompanyUserData } from '@/hooks/useCompanyUserData';
import { useInviteData } from '@/hooks/useInviteData';
import useAuthStore from '@/stores/useAuthStore';
import { CompanyUser } from '@/types/company-user';
import { IconTrash } from '@tabler/icons-react';
import { useEffect, useState } from 'react';

const TeamManagement = () => {
	const { getCompanyUsersByCompanyId, deleteCompanyUser } =
		useCompanyUserData();
	const { sendInvite } = useInviteData();
	const { company, internalUser } = useAuthStore();

	const [companyUsers, setCompanyUsers] = useState<CompanyUser[] | null>(
		null
	);
	const [email, setEmail] = useState<string>('');
	const [message, setMessage] = useState<string>('');
	const [error, setError] = useState<string>('');

	useEffect(() => {
		getCompanyUsers();
	}, [company]);

	const getCompanyUsers = async () => {
		if (company) {
			const result = await getCompanyUsersByCompanyId(company.id);
			if (result.isSuccess && result.data) {
				setCompanyUsers(result.data);
			}
		}
	};

	const handleInvite = async () => {
		setError('');
		setMessage('');
		if (companyUsers?.some((user) => user.User.email === email)) {
			setError('User is already a member of the team');
			return;
		}
		if (company && internalUser) {
			const result = await sendInvite(email, company.id, internalUser.id);
			if (result.isSuccess) {
				setEmail('');
				setMessage('Invite successfully sent');
			} else {
				setError('There was an error sending the invite');
			}
		}
	};

	const handleDelete = async (id: number) => {
		const result = await deleteCompanyUser(id);
		if (result.isSuccess) {
			await getCompanyUsers();
		}
	};

	return (
		<div>
			<div className='flex flex-col justify-start flex-1 w-full gap-4'>
				<h3 className='text-xl font-semibold'>Team Management</h3>
				<div className='w-full max-w-[1260px] mb-4'>
					{companyUsers && companyUsers.length > 0 && (
						<Card>
							<Table>
								<TableHeader>
									<TableRow>
										<TableHead>Email</TableHead>
										<TableHead>Name</TableHead>
										<TableHead></TableHead>
									</TableRow>
								</TableHeader>
								<TableBody>
									{companyUsers
										?.sort((a, b) => b.id - a.id)
										.map((user) => {
											return (
												<TableRow key={user.id}>
													<TableCell className='block overflow-hidden text-ellipsis'>
														{user.User.email}
													</TableCell>
													<TableCell>
														{user.User.first_name}{' '}
														{user.User.last_name}
													</TableCell>
													<TableCell>
														{user.User.email !==
														internalUser?.email ? (
															<IconTrash
																className='cursor-pointer'
																onClick={() =>
																	handleDelete(
																		user.id
																	)
																}
															/>
														) : (
															<></>
														)}
													</TableCell>
												</TableRow>
											);
										})}
								</TableBody>
							</Table>
						</Card>
					)}
				</div>
			</div>
			<div className='grid grid-cols-1 gap-4 xl:grid-cols-2'>
				<h3 className='text-xl font-semibold'>Invite Team Member</h3>
				<div></div>
				<Card>
					<div className='flex flex-row gap-4'>
						<TextInput
							placeholder='Email'
							value={email}
							onChange={(e) => setEmail(e.target.value)}
							name='email'
							type='text'
						/>
						<PrimaryButton
							text='Invite'
							onClick={handleInvite}
						/>
					</div>
					{message && <div className='text-[#2581ec]'>{message}</div>}
					{error && <div className='text-red-500'>{error}</div>}
				</Card>
			</div>
		</div>
	);
};

export default TeamManagement;
