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
import { useUserData } from '@/hooks/useUserData';
import useAuthStore from '@/stores/useAuthStore';
import { User } from '@/types/user';
import { useCallback, useEffect, useState } from 'react';

const AdminManagement = () => {
	const { getUsers, updateUser } = useUserData();
	const { internalUser } = useAuthStore();
	const [admins, setAdmins] = useState<User[]>([]);
	const [nonAdmins, setNonAdmins] = useState<User[]>([]);

	const getAllUsers = useCallback(async () => {
		const result = await getUsers();
		if (result.isSuccess && result.data) {
			const admins = result.data.filter((user) => user.role_id === 1);
			const nonAdmins = result.data.filter((user) => user.role_id !== 1);
			setAdmins(admins);
			setNonAdmins(nonAdmins);
		}
	}, [getUsers]);

	useEffect(() => {
		getAllUsers();
	}, [getAllUsers]);

	const handlePromote = async (user: User) => {
		await updateUser(user.id, {
			role_id: 1,
		});
		await getAllUsers();
	};

	const handleDemote = async (user: User) => {
		await updateUser(user.id, {
			role_id: 2,
		});
		await getAllUsers();
	};

	return (
		<div>
			<div className='flex flex-col justify-start flex-1 w-full gap-4 mb-4'>
				<h3 className='text-xl font-semibold'>Admin Management</h3>
			</div>
			<div className='w-full max-w-[1260px] mb-8'>
				<Card>
					<Table>
						<TableHeader>
							<TableRow>
								<TableHead>Name</TableHead>
								<TableHead>Email</TableHead>
								<TableHead></TableHead>
							</TableRow>
						</TableHeader>
						<TableBody>
							{admins.map((admin) => {
								return (
									<TableRow key={admin.id}>
										<TableCell>
											{admin.first_name} {admin.last_name}
										</TableCell>
										<TableCell>{admin.email}</TableCell>
										<TableCell className='flex-1'>
											{internalUser?.email !==
												admin.email && (
												<div className='flex-1 self-end justify-end flex'>
													<PrimaryButton
														text='Demote to user'
														onClick={() =>
															handleDemote(admin)
														}
													/>
												</div>
											)}
										</TableCell>
									</TableRow>
								);
							})}
						</TableBody>
					</Table>
				</Card>
			</div>
			<div className='grid grid-cols-1 gap-4 xl:grid-cols-2 mb-4'>
				<h3 className='text-xl font-semibold'>User List</h3>
			</div>
			<div className='w-full max-w-[1260px] mb-8'>
				<Card>
					<Table>
						<TableHeader>
							<TableRow>
								<TableHead>Name</TableHead>
								<TableHead>Email</TableHead>
								<TableHead></TableHead>
							</TableRow>
						</TableHeader>
						<TableBody>
							{nonAdmins.map((nonAdmin) => {
								return (
									<TableRow key={nonAdmin.id}>
										<TableCell>
											{nonAdmin.first_name}{' '}
											{nonAdmin.last_name}
										</TableCell>
										<TableCell>{nonAdmin.email}</TableCell>
										<TableCell className='flex-1'>
											<div className='flex-1 self-end justify-end flex'>
												<PrimaryButton
													text='Promote to admin'
													onClick={() =>
														handlePromote(nonAdmin)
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
	);
};

export default AdminManagement;
