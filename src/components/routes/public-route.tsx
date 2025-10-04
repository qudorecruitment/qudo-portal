import { useCompanyUserData } from '@/hooks/useCompanyUserData';
import { Loader } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import useAuthStore from '../../stores/useAuthStore';

const PublicRoute = () => {
	const user = useAuthStore((state) => state.user);
	const { internalUser, company } = useAuthStore();
	const { getCompanyUsersByUserId } = useCompanyUserData();
	const navigate = useNavigate();
	const [handledNavigation, setHandledNavigation] = useState(false);

	useEffect(() => {
		const getCompanyUsers = async () => {
			if (internalUser) {
				console.log(internalUser.role_id);
				if (internalUser.role_id === 1) {
					navigate('/dashboard');
					return;
				}
				const companyUsers = await getCompanyUsersByUserId(
					internalUser?.id
				);
				if (
					companyUsers.isSuccess &&
					companyUsers.data &&
					companyUsers.data.length > 0
				) {
					navigate('/dashboard');
				} else {
					navigate('/register-company');
				}
			}
			setHandledNavigation(true);
		};
		getCompanyUsers();
	}, [user, internalUser, company]);

	if (handledNavigation) {
		return <Outlet />;
	}

	return <Loader />;
};

export default PublicRoute;
