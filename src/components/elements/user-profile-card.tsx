import Card from '@/components/elements/card';
import PrimaryButton from '@/components/elements/primary-button';
import { ApplicationStatus } from '@/types/application-status';
import { Link } from 'react-router-dom';

const UserProfileCard = ({
	name,
	status,
	onDownload,
	proceedStatus,
	rejectStatus,
	referralName,
	linkedinUrl,
	showActions,
	handleReject,
	handleProceed,
}: {
	name: string;
	status?: string;
	onDownload?: () => void;
	proceedStatus?: ApplicationStatus;
	rejectStatus?: ApplicationStatus;
	referralName?: string;
	linkedinUrl?: string;
	showActions?: boolean;
	handleReject?: () => void;
	handleProceed?: () => void;
}) => (
	<Card>
		<div className='flex flex-row items-center justify-between flex-1 w-full p-2'>
			<div className='flex flex-1 flex-col text-xl font-regular'>
				<span className='text-xl font-semibold'>{name}</span>
				{status && <span className='text-lg'>Status: {status}</span>}
				{proceedStatus && (
					<div className='text-lg'>
						Next Stage: {proceedStatus.name}
					</div>
				)}
			</div>
			{onDownload && (
				<div className='flex self-start'>
					<PrimaryButton
						text='Download CV'
						onClick={onDownload}
					/>
				</div>
			)}
		</div>
		{proceedStatus && (
			<div className='flex flex-col items-center justify-between flex-1 w-full p-2'>
				{showActions && (
					<div className='flex flex-row items-center justify-between flex-1 w-full gap-2 p-2'>
						<div className='flex-[2]'>
							<button
								className='w-full px-4 py-2 text-white bg-[#2581ec] rounded-xl'
								onClick={handleProceed}>
								Proceed
							</button>
						</div>
						<div className='flex-1'></div>
						<div className='flex-[2]'>
							{rejectStatus && (
								<button
									className='w-full px-4 py-2 text-white bg-red-500 rounded-xl'
									onClick={handleReject}>
									Reject
								</button>
							)}
						</div>
					</div>
				)}
			</div>
		)}
		{referralName && (
			<Card>
				<div className='flex flex-row items-center justify-between flex-1 w-full gap-2 p-2'>
					<span>{referralName}</span>
					<span>
						<Link
							to={linkedinUrl!}
							className='text-blue-500'>
							View LinkedIn Profile
						</Link>
					</span>
				</div>
			</Card>
		)}
	</Card>
);

export default UserProfileCard;
