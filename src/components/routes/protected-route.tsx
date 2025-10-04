import { Navigate, Outlet } from 'react-router-dom';
import useAuthStore from '../../stores/useAuthStore';

const ProtectedRoute = () => {
	const user = useAuthStore((state) => state.user);
	if (!user) {
		return <Navigate to='/' />;
	}

	return <Outlet />;
};

export default ProtectedRoute;
