import { auth, waitForAuthReady } from '@/firebase';
import axios, { AxiosError } from 'axios';
import { APIResult } from '../types/api-result';

const AxiosInstance = axios.create({
	baseURL: 'https://qudo-app-aurzu.ondigitalocean.app/',
	// baseURL: 'http://localhost:3000',
	timeout: 10000,
	headers: {
		'Content-Type': 'application/json',
	},
});

AxiosInstance.interceptors.request.use(
	async (config) => {
		await waitForAuthReady();

		const user = auth.currentUser;
		if (user) {
			try {
				const token = await user.getIdToken();
				config.headers.Authorization = `Bearer ${token}`;
			} catch (error) {
				console.error('Error getting Firebase ID token:', error);
			}
		}
		return config;
	},
	(error) => {
		return Promise.reject(error);
	},
);

export default AxiosInstance;

export const handleAPIError = <T = unknown>(error): APIResult<T> => {
	if (axios.isAxiosError(error)) {
		const axiosError = error as AxiosError<APIResult<null>>;
		if (axiosError.response) {
			return {
				isSuccess: false,
				message: axiosError.message,
			};
		}
	}
	return {
		isSuccess: false,
		message: 'An unknown error occurred',
	};
};
