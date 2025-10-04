import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
	apiKey: 'AIzaSyA6NzynVdrz0nQ5e7eoSb4bF-yWGZOHK1Q',
	authDomain: 'qudoapp-ab570.firebaseapp.com',
	projectId: 'qudoapp-ab570',
	storageBucket: 'qudoapp-ab570.appspot.com',
	messagingSenderId: '792754067333',
	appId: '1:792754067333:web:4d847cf8723f5e248a96ec',
	measurementId: 'G-XBMQKLF27T',
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
