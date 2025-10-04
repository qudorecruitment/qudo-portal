import { auth } from '@/firebase';
import { callGetCompanyUsersByUserId } from '@/services/company-user.service';
import { callGetCompanyById } from '@/services/company.service';
import { callGetUserByUserId } from '@/services/user.service';
import { Company } from '@/types/company';
import { User as InteralUser } from '@/types/user';
import {
	onAuthStateChanged,
	signInWithEmailAndPassword,
	signOut,
	User,
} from 'firebase/auth';
import { create, StateCreator } from 'zustand';
import { createJSONStorage, persist, PersistOptions } from 'zustand/middleware';

const INACTIVITY_TIMEOUT = 30 * 60 * 1000;

interface AuthState {
	user: User | null;
	internalUser: InteralUser | null;
	company: Company | null;
	setCompany: (company: Company | null) => void;
	login: (email: string, password: string) => Promise<void>;
	logout: () => Promise<void>;
	setUser: (user: User | null) => void;
	resetInactivityTimer: () => void;
}

type AuthPersist = (
	config: StateCreator<AuthState>,
	options: PersistOptions<AuthState>
) => StateCreator<AuthState>;

const useAuthStore = create<AuthState, []>(
	(persist as AuthPersist)(
		(set, get): AuthState => {
			return {
				user: null,
				internalUser: null,
				company: null,
				setCompany: (company) => {
					set({ company });
					if (company) {
						localStorage.setItem(
							'companyId',
							company.id.toString()
						);
					}
				},
				login: async (email, password) => {
					try {
						const userCredentials =
							await signInWithEmailAndPassword(
								auth,
								email,
								password
							);
						const internalUser = await callGetUserByUserId(
							userCredentials.user.uid
						);
						set({ user: userCredentials.user });
						if (internalUser.isSuccess && internalUser.data) {
							set({ internalUser: internalUser.data });

							const companyId = localStorage.getItem('companyId');
							if (companyId) {
								const company = await callGetCompanyById(
									Number(companyId)
								);
								if (company.isSuccess) {
									set({ company: company.data });
								}
								return;
							}

							const companyUser =
								await callGetCompanyUsersByUserId(
									internalUser.data.id
								);
							if (companyUser.isSuccess && companyUser.data) {
								const firstCompany = companyUser.data[0];
								if (firstCompany) {
									const company = await callGetCompanyById(
										firstCompany?.company_id
									);
									if (company.isSuccess) {
										get().setCompany(company.data || null);
									}
								}
							}
						}
						get().resetInactivityTimer();
					} catch (error) {
						console.error(error);
					}
				},
				logout: async () => {
					try {
						await signOut(auth);
						set({ user: null });
						set({ internalUser: null });
						set({ company: null });
						localStorage.removeItem('lastActiveTime');
						localStorage.removeItem('companyId');
						clearTimeout(window.inactivityTimeout);
					} catch (error) {
						console.error('Failed to sign out: ', error);
					}
				},
				setUser: (user) => {
					set({ user });
					if (user) {
						get().resetInactivityTimer();
					}
				},
				resetInactivityTimer: () => {
					localStorage.setItem(
						'lastActiveTime',
						Date.now().toString()
					);
					clearTimeout(window.inactivityTimeout);
					window.inactivityTimeout = setTimeout(() => {
						get().logout();
					}, INACTIVITY_TIMEOUT);
				},
			};
		},
		{ name: 'auth-storage', storage: createJSONStorage(() => localStorage) }
	)
);

onAuthStateChanged(auth, (user) => {
	const lastActiveTime = localStorage.getItem('lastActiveTime');
	if (
		lastActiveTime &&
		Date.now() - parseInt(lastActiveTime) > INACTIVITY_TIMEOUT
	) {
		useAuthStore.getState().logout();
	} else if (user) {
		useAuthStore.getState().resetInactivityTimer();
	}
});

const events = ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart'];
events.forEach((event) => {
	window.addEventListener(event, () => {
		if (useAuthStore.getState().user) {
			useAuthStore.getState().resetInactivityTimer();
		}
	});
});

export default useAuthStore;
