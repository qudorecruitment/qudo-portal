export {};

declare global {
	interface Window {
		inactivityTimeout: ReturnType<typeof setTimeout>;
	}
}
