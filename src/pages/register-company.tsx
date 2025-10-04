import PrimaryButton from '@/components/elements/primary-button';
import TextInput from '@/components/elements/text-input';
import { useCompanyData } from '@/hooks/useCompanyData';
import { useCompanyUserData } from '@/hooks/useCompanyUserData';
import useAuthStore from '@/stores/useAuthStore';
import { FormEvent, useState } from 'react';

const RegisterCompany = () => {
	const { setCompany, internalUser } = useAuthStore();
	const { createCompany, getCompanyByName } = useCompanyData();
	const { createCompanyUser } = useCompanyUserData();

	const [companyName, setCompanyName] = useState('');
	const [error, setError] = useState<string | null>(null);

	const handleCompanyRegister = async (e: FormEvent) => {
		e.preventDefault();
		setError(null);
		try {
			const companyData = await getCompanyByName(companyName);
			if (companyData.isSuccess && companyData.data) {
				setError('Company already exists');
				return;
			}
			const companyResult = await createCompany({
				name: companyName,
			});
			if (!companyResult.isSuccess) {
				setError(
					'There was a problem creating your company, please try again'
				);
				return;
			}

			const companyUserResult = await createCompanyUser({
				company_id: companyResult.data!.id,
				user_id: internalUser?.id,
			});
			if (!companyUserResult.isSuccess) {
				setError(
					'There was a problem creating your company user, please try again'
				);
				return;
			}
			setCompany(companyResult.data!);
		} catch {
			setError(
				'There was a problem registering your company, please try again'
			);
		}
	};

	return (
		<form
			className='flex flex-col max-w-sm gap-4 mt-4'
			onSubmit={handleCompanyRegister}>
			<div className='flex flex-col gap-2 mt-4 text-sm'>
				<div className='flex flex-row items-center justify-center flex-1 gap-2 text-center'>
					You are not registered in a company. Please register your
					company below.
				</div>
			</div>
			<TextInput
				name='company'
				placeholder='Company Name'
				type='text'
				value={companyName}
				onChange={(e) => setCompanyName(e.target.value)}
			/>
			<PrimaryButton text='Register' />
			{error && (
				<div className='items-center justify-center text-center text-red-500'>
					{error}
				</div>
			)}
		</form>
	);
};

export default RegisterCompany;
