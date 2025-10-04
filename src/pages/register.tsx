import { useCompanyData } from '@/hooks/useCompanyData';
import { useCompanyUserData } from '@/hooks/useCompanyUserData';
import { useUserData } from '@/hooks/useUserData';
import { FirebaseError } from 'firebase/app';
import { createUserWithEmailAndPassword, signOut } from 'firebase/auth';
import { FormEvent, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import PrimaryButton from '../components/elements/primary-button';
import TextInput from '../components/elements/text-input';
import { auth } from '../firebase';

const Register = () => {
	const [company, setCompany] = useState('');
	const [firstName, setFirstName] = useState('');
	const [lastName, setLastName] = useState('');
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [confirmPassword, setConfirmPassword] = useState('');
	const [error, setError] = useState<string | null>(null);
	const navigate = useNavigate();

	const { getCompanyByName, createCompany } = useCompanyData();
	const { createUser } = useUserData();
	const { createCompanyUser } = useCompanyUserData();

	const handleRegister = async (e: FormEvent) => {
		e.preventDefault();
		setError(null);
		try {
			if (password !== confirmPassword) {
				setError('Passwords do not match');
				return;
			}
			const companyData = await getCompanyByName(company);
			if (companyData.isSuccess && companyData.data) {
				setError('Company already exists');
				return;
			}
			const companyResult = await createCompany({
				name: company,
			});
			if (!companyResult.isSuccess) {
				setError(
					'There was a problem creating your company, please try again'
				);
				return;
			}

			createUserWithEmailAndPassword(auth, email, password)
				.then(async (result) => {
					if (result.user) {
						const userResult = await createUser({
							user_id: result.user.uid,
							first_name: firstName,
							last_name: lastName,
							email,
							role_id: 2,
							radius: 25,
						});
						if (!userResult.isSuccess) {
							setError(
								'There was a problem creating your user, please try again'
							);
							return;
						}
						const companyUserResult = await createCompanyUser({
							company_id: companyResult.data!.id,
							user_id: userResult.data!.id,
						});
						if (!companyUserResult.isSuccess) {
							setError(
								'There was a problem creating your company user, please try again'
							);
							return;
						}
						await signOut(auth);
						//updateLoggedOut(true);
						navigate('/');
					}
				})
				.catch((error) => {
					const firebaseError = error as FirebaseError;
					if (firebaseError.code === 'auth/email-already-in-use') {
						setError('Email already in use');
						return;
					} else if (firebaseError.code === 'auth/invalid-email') {
						setError('Invalid email');
						return;
					} else if (firebaseError.code === 'auth/weak-password') {
						setError('Password must be at least 6 characters');
						return;
					}
					setError(
						'There was a problem registering your account, please try again'
					);
				});
		} catch (error) {
			console.log(error);
		}
	};

	return (
		<form
			className='flex flex-col w-full gap-4 mt-4'
			onSubmit={handleRegister}>
			<TextInput
				name='company'
				placeholder='Company Name'
				type='text'
				value={company}
				onChange={(e) => setCompany(e.target.value)}
			/>
			<TextInput
				name='first_name'
				placeholder='First Name'
				type='text'
				value={firstName}
				onChange={(e) => setFirstName(e.target.value)}
			/>
			<TextInput
				name='last_name'
				placeholder='Last Name'
				type='text'
				value={lastName}
				onChange={(e) => setLastName(e.target.value)}
			/>
			<TextInput
				name='email'
				placeholder='Email'
				type='text'
				value={email}
				onChange={(e) => setEmail(e.target.value)}
			/>
			<TextInput
				name='password'
				placeholder='Password'
				type='password'
				value={password}
				onChange={(e) => setPassword(e.target.value)}
			/>
			<TextInput
				name='confirm_password'
				placeholder='Confirm Password'
				type='password'
				value={confirmPassword}
				onChange={(e) => setConfirmPassword(e.target.value)}
			/>
			<PrimaryButton text='Register' />
			{error && (
				<div className='items-center justify-center text-center text-red-500'>
					{error}
				</div>
			)}
			<div className='flex flex-col gap-2 mt-4 text-sm'>
				<div className='flex flex-row items-center justify-center flex-1 gap-2 text-center'>
					Already have an account?{' '}
					<Link
						to='/'
						className='text-[#2581ec]'>
						Sign In
					</Link>
				</div>
			</div>
		</form>
	);
};

export default Register;
