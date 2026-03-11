import { initializeApp } from 'firebase/app';
import { getAuth, onAuthStateChanged } from 'firebase/auth';

const firebaseConfig = {
	apiKey: 'AIzaSyCkaAE1pwGPETLHvtcpxHj6chpQPKpgK44',
	authDomain: 'qudo-558c5.firebaseapp.com',
	projectId: 'qudo-558c5',
	storageBucket: 'qudo-558c5.firebasestorage.app',
	messagingSenderId: '82029749725',
	appId: '1:82029749725:web:41b20c1b9ee3905cd20234',
	measurementId: 'G-9EPF5VPE07',
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);

let authReadyPromise: Promise<void> | null = null;

export const waitForAuthReady = async (): Promise<void> => {
	if (!authReadyPromise) {
		authReadyPromise =
			typeof auth.authStateReady === 'function'
				? auth.authStateReady()
				: new Promise<void>((resolve) => {
						const unsubscribe = onAuthStateChanged(auth, () => {
							unsubscribe();
							resolve();
						});
					});
	}

	await authReadyPromise;
};
