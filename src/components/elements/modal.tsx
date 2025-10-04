import { useRejectionReasonData } from '@/hooks/useRejectionReasonData';
import { RejectionReason } from '@/types/rejection-reason';
import { useEffect, useState } from 'react';

const Modal = ({ isOpen, onClose, onConfirm, title }) => {
	const [rejectionReasons, setRejectionReasons] = useState<RejectionReason[]>(
		[]
	);
	const [selectedRejectionReason, setSelectedRejectionReason] = useState<
		number | null
	>(null);
	const [isOther, setIsOther] = useState<boolean>(false);
	const [otherReason, setOtherReason] = useState<string>('');
	const { getRejectionReasons } = useRejectionReasonData();

	useEffect(() => {
		(async () => {
			const rejectionReasonsResult = await getRejectionReasons();
			if (
				rejectionReasonsResult.isSuccess &&
				rejectionReasonsResult.data
			) {
				setRejectionReasons(rejectionReasonsResult.data);
			}
		})();
	}, [getRejectionReasons]);

	useEffect(() => {
		if (!isOpen) {
			setSelectedRejectionReason(null);
			setIsOther(false);
			setOtherReason('');
		}
	}, [isOpen]);

	if (!isOpen) return null;

	const handleBackgroundClick = (e) => {
		// Only close if the actual background is clicked, not the modal content
		if (e.target === e.currentTarget) {
			onClose();
		}
	};

	const onChange = (e) => {
		const value = e.target.value === '' ? null : parseInt(e.target.value);
		const reason = rejectionReasons.find((reason) => reason.id === value);
		if (reason && reason.is_other) {
			setIsOther(true);
		} else {
			setIsOther(false);
			setOtherReason('');
		}
		setSelectedRejectionReason(value);
	};

	return (
		<div
			className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50'
			onClick={handleBackgroundClick}>
			<div className='bg-white rounded-lg p-6 max-w-sm w-full mx-4'>
				<h2 className='text-xl font-bold mb-4'>{title}</h2>
				<div className='w-full flex flex-1 flex-col gap-2 mb-2'>
					<select
						value={selectedRejectionReason ?? ''}
						onChange={onChange}
						className='form-select flex-1 bg-[#fcfcfc] px-4 py-2 w-100 border-[1px] border-[#cacaca] rounded-xl text-[#102031] shadow-sm appearance-none bg-no-repeat w-full overflow-ellipsis'>
						<option
							value=''
							disabled>
							-- Select a rejection reason --
						</option>
						{rejectionReasons.map((item) => (
							<option
								key={item.id}
								value={item.id}>
								{item.reason}
							</option>
						))}
					</select>
					<textarea
						disabled={!isOther}
						rows={10}
						placeholder='If other, please specify'
						value={otherReason}
						onChange={(e) => setOtherReason(e.target.value)}
						className={`flex-1 bg-[#fcfcfc] px-4 py-2 w-100 border-[1px] border-[#cacaca] rounded-lg text-[#102031] shadow-sm text-md`}></textarea>
				</div>

				<div className='flex justify-end gap-4'>
					<button
						className='py-2 px-4 rounded-lg bg-gray-200 font-medium items-center justify-center flex text-md hover:bg-gray-300'
						onClick={onClose}>
						Cancel
					</button>
					<button
						className={`py-2 px-4 rounded-lg  text-white font-medium items-center justify-center flex text-md ${
							selectedRejectionReason == null ||
							(isOther && otherReason.trim() === '')
								? 'bg-gray-400'
								: 'bg-[#2581ec]'
						}`}
						onClick={() => {
							if (isOther) {
								onConfirm({
									rejection_reason_id:
										selectedRejectionReason,
									rejection_reason: otherReason,
								});
							} else {
								onConfirm({
									rejection_reason_id:
										selectedRejectionReason,
								});
							}
						}}
						disabled={
							selectedRejectionReason == null ||
							(isOther && otherReason.trim() === '')
						}>
						Confirm
					</button>
				</div>
			</div>
		</div>
	);
};

export default Modal;
