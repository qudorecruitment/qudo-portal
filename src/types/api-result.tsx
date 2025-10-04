export interface APIResult<T = unknown> {
	isSuccess: boolean;
	data?: T;
	message?: string;
}
