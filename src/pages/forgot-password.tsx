import { sendPasswordResetEmail } from 'firebase/auth';
import { FormEvent, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import PrimaryButton from '../components/elements/primary-button';
import TextInput from '../components/elements/text-input';
import { auth } from '../firebase';

const ForgotPassword = () => {
	const [email, setEmail] = useState('');
	const [error, setError] = useState<string | null>(null);
	const navigate = useNavigate();

	const handleForgotPassword = async (e: FormEvent) => {
		e.preventDefault();
		if (email === '') {
			setError('Please enter your email');
			return;
		}
		try {
			await sendPasswordResetEmail(auth, email);
			navigate('/');
		} catch (error) {
			console.log(error);
			setError('Email not found');
		}
	};

	return (
		<form
			className='flex flex-col w-full gap-4 mt-4'
			onSubmit={handleForgotPassword}>
			<TextInput
				name='email'
				placeholder='Email'
				type='text'
				value={email}
				onChange={(e) => setEmail(e.target.value)}
			/>
			<PrimaryButton text='Reset Password' />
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
				<div className='flex flex-row items-center justify-center flex-1 gap-2 text-center'>
					Don't have an account?{' '}
					<Link
						to='/register'
						className='text-[#2581ec]'>
						Sign Up
					</Link>
				</div>
			</div>
		</form>
	);
};

export default ForgotPassword;
