import { FormEvent, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import PrimaryButton from '../components/elements/primary-button';
import TextInput from '../components/elements/text-input';
import useAuthStore from '../stores/useAuthStore';

const Home = () => {
	const { user, login } = useAuthStore();
	const navigate = useNavigate();
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [signingIn, setSigningIn] = useState(false);

	useEffect(() => {
		if (user) {
			navigate('/dashboard');
		}
	}, [user, navigate]);

	const handleLogin = async (e: FormEvent) => {
		setSigningIn(true);
		e.preventDefault();
		await login(email, password);
		setSigningIn(false);
	};

	return (
		<form
			className='flex flex-col w-full gap-4 mt-4'
			onSubmit={handleLogin}>
			<TextInput
				name='email'
				value={email}
				onChange={(e) => setEmail(e.target.value)}
				type='text'
				placeholder='Email'
			/>
			<TextInput
				name='password'
				value={password}
				onChange={(e) => setPassword(e.target.value)}
				type='password'
				placeholder='Password'
			/>
			<PrimaryButton
				text='Log In'
				loading={signingIn}
			/>
			<div className='flex flex-col gap-2 mt-4'>
				<div className='flex flex-row items-center justify-center flex-1 gap-2 text-sm text-center'>
					Don't have an account?{' '}
					<Link
						to='/register'
						className='text-[#2581ec]'>
						Sign Up
					</Link>
				</div>
				<div className='flex flex-row items-center justify-center flex-1 gap-2 text-sm text-center'>
					Forgot password?{' '}
					<Link
						to='/forgot-password'
						className='text-[#2581ec]'>
						Reset Password
					</Link>
				</div>
			</div>
		</form>
	);
};

export default Home;
