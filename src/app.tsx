import AdminRoute from '@/components/routes/admin-route';
import AdminManagement from '@/pages/admin-management';
import EditWorkflow from '@/pages/edit-workflow';
import Invite from '@/pages/invite';
import RegisterCompany from '@/pages/register-company';
import { useEffect } from 'react';
import {
	Navigate,
	Route,
	BrowserRouter as Router,
	Routes,
} from 'react-router-dom';
import ProtectedRoute from './components/routes/protected-route';
import PublicRoute from './components/routes/public-route';
import AuthLayout from './layouts/auth-layout';
import MainLayout from './layouts/main-layout';
import {
	Administration,
	Applications,
	CompanyMaangement,
	CreateJob,
	Dashboard,
	EditJob,
	ForgotPassword,
	Home,
	Jobs,
	NotFound,
	Notifications,
	Profile,
	Register,
	TeamManagement,
	ViewJob,
} from './pages';
import ViewApplication from './pages/view-application';
import { useStaticStore } from './stores/static-store';

const App = () => {
	const { setStaticData } = useStaticStore();
	useEffect(() => {
		const initializeStaticData = async () => {
			await setStaticData();
		};
		initializeStaticData();
	}, [setStaticData]);

	return (
		<Router>
			<Routes>
				<Route
					path='/'
					element={<PublicRoute />}>
					<Route element={<AuthLayout />}>
						<Route
							path='/'
							element={<Home />}
						/>
						<Route
							path='register'
							element={<Register />}
						/>
						<Route
							path='forgot-password'
							element={<ForgotPassword />}
						/>
						<Route
							path='invite/:token'
							element={<Invite />}
						/>
						<Route
							path='register-company'
							element={<RegisterCompany />}
						/>
					</Route>
				</Route>
				<Route
					path='/dashboard'
					element={<ProtectedRoute />}>
					<Route element={<MainLayout />}>
						<Route
							index
							element={<Dashboard />}
						/>
						<Route
							path='jobs'
							element={<Jobs />}
						/>
						<Route
							path='jobs/create'
							element={<CreateJob />}
						/>
						<Route
							path='jobs/edit/:id'
							element={<EditJob />}
						/>
						<Route
							path='jobs/view/:id'
							element={<ViewJob />}
						/>
						<Route
							path='applications'
							element={<Applications />}
						/>
						<Route
							path='applications/:id'
							element={<ViewApplication />}
						/>
						<Route
							path='team-management'
							element={<TeamManagement />}
						/>
						<Route
							path='notifications'
							element={<Notifications />}
						/>
						<Route
							path='profile'
							element={<Profile />}
						/>
						<Route
							path='administration'
							element={<Administration />}
						/>
						<Route
							path='edit-workflow/:id'
							element={<EditWorkflow />}
						/>
						<Route
							path='edit-workflow'
							element={
								<Navigate to='/dashboard/administration' />
							}
						/>
						<Route element={<AdminRoute />}>
							<Route
								path='company-management'
								element={<CompanyMaangement />}
							/>
							<Route
								path='admin-management'
								element={<AdminManagement />}
							/>
						</Route>
					</Route>
				</Route>
				<Route element={<AuthLayout />}>
					<Route
						path='*'
						element={<NotFound />}
					/>
				</Route>
			</Routes>
		</Router>
	);
};

export default App;
