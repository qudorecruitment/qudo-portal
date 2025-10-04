import PrimaryButton from '@/components/elements/primary-button';
import TextInput from '@/components/elements/text-input';
import { auth } from '@/firebase';
import { useCompanyData } from '@/hooks/useCompanyData';
import { useInviteData } from '@/hooks/useInviteData';
import { useUserData } from '@/hooks/useUserData';
import { FirebaseError } from 'firebase/app';
import {
	createUserWithEmailAndPassword,
	fetchSignInMethodsForEmail,
	signOut,
} from 'firebase/auth';
import { jwtDecode } from 'jwt-decode';
import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';

const Invite = () => {
	const { validateInvite, acceptInvite } = useInviteData();
	const { getUserByEmail } = useUserData();
	const { getCompanyById } = useCompanyData();
	const { token } = useParams();
	const navigate = useNavigate();

	const [error, setError] = useState<string | undefined>(undefined);
	const [successMessage, setSuccessMessage] = useState<string | undefined>(
		undefined
	);
	const [isValid, setIsValid] = useState<boolean>(false);
	const [company, setCompany] = useState<string>('');
	const [firstName, setFirstName] = useState<string>('');
	const [lastName, setLastName] = useState<string>('');
	const [email, setEmail] = useState<string>('');
	const [password, setPassword] = useState<string>('');
	const [confirmPassword, setConfirmPassword] = useState<string>('');

	interface DecodedToken {
		email: string;
		company_id: number;
	}

	useEffect(() => {
		let isSubscribed = true;
		const validate = async () => {
			setError(undefined);
			if (!token) {
				setError('Invalid invite');
				return;
			}
			try {
				if (!isSubscribed) {
					return;
				}
				const result = await validateInvite(token);
				if (result.isSuccess) {
					const decodedToken = jwtDecode<DecodedToken>(token);
					const emailExists = await fetchSignInMethodsForEmail(
						auth,
						decodedToken.email
					);
					if (!isSubscribed) {
						return;
					}
					if (emailExists.length > 0) {
						const user = await getUserByEmail(decodedToken.email);
						if (!isSubscribed) {
							return;
						}
						if (user.isSuccess && user.data) {
							await acceptInvite(
								token,
								user.data.id,
								user.data.first_name,
								user.data.last_name ?? ''
							);
							await signOut(auth);
							setSuccessMessage(
								'Invite processed successfully, please sign in to continue'
							);
							return;
						}
					}
					const company = await getCompanyById(
						decodedToken.company_id
					);
					if (company.isSuccess && company.data) {
						setCompany(company.data.name);
					}
					setEmail(decodedToken.email);
					setIsValid(true);
					return;
				} else {
					setError('Invite is invalid or expired');
					setIsValid(false);
				}
			} catch (error) {
				if (isSubscribed) {
					setError('An error occurred while processing your invite');
					setIsValid(false);
				}
			}
		};
		validate();

		return () => {
			isSubscribed = false;
		};
	}, [token]);

	const handleRegister = async (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		setError(undefined);
		if (!token) {
			setError('Invalid invite');
			return;
		}
		try {
			if (password !== confirmPassword) {
				setError('Passwords do not match');
				return;
			}
			createUserWithEmailAndPassword(auth, email, password)
				.then(async (result) => {
					if (result.user) {
						const inviteResult = await acceptInvite(
							token,
							result.user.uid,
							firstName,
							lastName
						);
						if (!inviteResult.isSuccess) {
							setError(
								'There was a problem accepting your invite'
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
		<div>
			{isValid && (
				<form
					className='flex flex-col w-full gap-4 mt-4'
					onSubmit={handleRegister}>
					<TextInput
						name='company'
						placeholder='Company Name'
						type='text'
						disabled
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
						disabled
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
			)}
			{error && (
				<>
					<div className='items-center justify-center text-center text-red-500'>
						{error}
					</div>
					<div className='items-center justify-center mt-4 text-center'>
						<Link
							to='/'
							className='text-[#2581ec]'>
							Go back
						</Link>
					</div>
				</>
			)}
			{successMessage && (
				<>
					<div className='items-center justify-center text-center text-[#2581ec]'>
						{successMessage}
					</div>
					<div className='flex items-center justify-center mt-4 text-center'>
						<PrimaryButton
							text='Sign In'
							onClick={() => navigate('/')}
						/>
					</div>
				</>
			)}
		</div>
	);
};

export default Invite;
