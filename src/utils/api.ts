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

AxiosInstance.defaults.headers.common['Authorization'] = 'AUTH_TOKEN';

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
