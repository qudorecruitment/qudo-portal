import { useEffect, useState } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import useAuthStore from '../../stores/useAuthStore';

const AdminRoute = () => {
	const [isAdmin, setIsAdmin] = useState(false);
	const [isLoading, setIsLoading] = useState(true);
	const { user, internalUser } = useAuthStore((state) => state);

	useEffect(() => {
		if (user && internalUser) {
			setIsAdmin(internalUser.role_id === 1);
			setIsLoading(false);
		} else if (user === null || internalUser === null) {
			setIsAdmin(false);
			setIsLoading(false);
		}
	}, [user, internalUser]);

	if (isLoading) {
		return <></>;
	}

	if (!user || !internalUser) {
		return (
			<Navigate
				to='/login'
				replace
			/>
		);
	}

	if (!isAdmin) {
		return (
			<Navigate
				to='/'
				replace
			/>
		);
	}

	return <Outlet />;
};

export default AdminRoute;
