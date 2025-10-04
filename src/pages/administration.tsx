import PrimaryButton from '@/components/elements/primary-button';
import { useApplicationStatusData } from '@/hooks/useApplicationStatusData';
import useAuthStore from '@/stores/useAuthStore';
import { ApplicationStatus } from '@/types/application-status';
import * as TablerIcons from '@tabler/icons-react';
import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Tooltip } from 'react-tooltip';

const Administration = () => {
	const { company } = useAuthStore();
	const navigate = useNavigate();
	const {
		getApplicationStatusesByCompanyId,
		createApplicationStatus,
		deleteApplicationStatus,
	} = useApplicationStatusData();

	const [flattened, setFlattened] = useState<
		FlattenedStatus[][] | undefined
	>();

	const containerRef = useRef<HTMLDivElement>(null);
	const [maxTextWidth, setMaxTextWidth] = useState<number>(0);

	// Calculate the maximum width for each text item based on container width
	const calculateMaxWidth = (containerWidth: number, itemCount: number) => {
		// Account for padding, icons, and separators
		const iconWidth = 20; // width of icon
		const gap = 8; // gap between icon and text
		const separatorWidth = 16; // width of separator including padding
		const containerPadding = 32; // total horizontal padding of container

		const totalFixedWidth =
			(iconWidth + gap) * itemCount + // width for each icon + its gap
			separatorWidth * (itemCount - 1) + // width for separators
			containerPadding; // container padding

		const availableWidth = containerWidth - totalFixedWidth;
		const maxWidthPerText = Math.floor(availableWidth / itemCount);

		return Math.max(maxWidthPerText, 50); // ensure minimum width of 50px
	};

	useEffect(() => {
		const updateMaxWidth = () => {
			if (containerRef.current) {
				const containerWidth = containerRef.current.offsetWidth;
				const itemCount = flattened?.[0]?.length || 0;
				const newMaxWidth = calculateMaxWidth(
					containerWidth,
					itemCount
				);
				setMaxTextWidth(newMaxWidth);
			}
		};

		// Initial calculation
		updateMaxWidth();

		// Recalculate on window resize
		window.addEventListener('resize', updateMaxWidth);
		return () => window.removeEventListener('resize', updateMaxWidth);
	}, [flattened]);

	interface FlattenedStatus {
		id: number;
		name: string;
		icon: string;
		title?: string;
		isCustom?: boolean;
	}

	const groupStatusFlows = (statuses: ApplicationStatus[]) => {
		const statusMap = new Map(
			statuses.map((status) => [status.id, status])
		);

		const rootStatuses = statuses.filter((status) => status.is_root);
		const flows: FlattenedStatus[][] = [];

		const traverseFlow = (
			statusId: number | undefined | null
		): FlattenedStatus[] => {
			if (statusId === undefined || statusId === null) return [];

			const status = statusMap.get(statusId);
			if (!status) return [];

			const currentFlow: FlattenedStatus[] = [
				{
					id: status.id,
					name: status.name,
					icon: status.icon,
					title: status.flow_name ?? undefined,
					isCustom: status.company_id ? true : false,
				},
			];

			// First traverse rejection path if it exists
			if (status.reject_to_status_id !== undefined) {
				currentFlow.push(...traverseFlow(status.reject_to_status_id));
			}

			// Then traverse proceed path
			if (status.proceed_to_status_id !== undefined) {
				currentFlow.push(...traverseFlow(status.proceed_to_status_id));
			}

			return currentFlow;
		};

		// Process each root status and its flow
		rootStatuses.forEach((rootStatus) => {
			const flow = traverseFlow(rootStatus.id);
			flows.push(flow);
		});

		setFlattened(flows);
	};

	const loadWorkflows = async () => {
		if (company) {
			const statusResult = await getApplicationStatusesByCompanyId(
				company.id
			);
			if (statusResult.isSuccess && statusResult.data) {
				groupStatusFlows(statusResult.data);
			}
		}
	};

	useEffect(() => {
		loadWorkflows();
	}, [company]);

	const createNewWorkflow = async () => {
		const result = await createApplicationStatus({
			company_id: company?.id,
			name: 'Applied',
			flow_name: 'New',
			icon: 'IconClipboard',
			is_root: true,
			is_rejection: false,
		});

		if (result.isSuccess && result.data) {
			navigate(`/dashboard/edit-workflow/${result.data.id}`);
		}
	};

	const deleteWorkflow = async (applicationStatusId) => {
		const result = await deleteApplicationStatus(applicationStatusId);
		if (result.isSuccess) {
			await loadWorkflows();
		}
	};

	const DynamicIcon = ({ name }: { name: string }) => {
		const IconCompanent = TablerIcons[name];
		if (!IconCompanent) {
			const IconQuestionMark = TablerIcons.IconQuestionMark;
			return <IconQuestionMark color={'#848787'} />;
		}

		return <IconCompanent color={'#848787'} />;
	};

	return (
		<div className='flex flex-col justify-start flex-1 w-full gap-4'>
			<h3 className='text-xl font-semibold'>Workflows</h3>
			{flattened?.map((status, index) => (
				<div
					key={index}
					className='flex flex-col w-full gap-4 p-4 border shadow-lg rounded-xl max-w-[1260px]'>
					<div className='flex flex-col items-center gap-4 text-gray-600'>
						{status.map(
							(flow, flowIndex) =>
								flow.title && (
									<div
										key={flowIndex}
										className='w-full text-lg font-semibold text-left'>
										{flow.title}
									</div>
								)
						)}

						<div
							ref={containerRef}
							className='flex flex-row items-center w-full gap-2 overflow-hidden'>
							{status.map((flow, flowIndex) => (
								<div
									key={flowIndex}
									className='flex items-center flex-shrink-0'>
									<div
										className='flex items-center gap-2 cursor-pointer'
										data-tooltip-id='tooltip'
										data-tooltip-content={flow.name}>
										<Tooltip id='tooltip' />
										<DynamicIcon name={flow.icon} />
										<span
											className='hidden truncate xl:inline'
											style={{
												maxWidth: `${maxTextWidth}px`,
											}}>
											{flow.name}
										</span>
									</div>
									{flowIndex < status.length - 1 && (
										<div className='flex-shrink-0 px-2 text-gray-400'>
											|
										</div>
									)}
								</div>
							))}
						</div>

						{status[0]?.isCustom && (
							<div className='flex items-center justify-end w-full gap-4'>
								<PrimaryButton
									text='Edit Workflow'
									onClick={() =>
										navigate(
											`/dashboard/edit-workflow/${status[0].id}`
										)
									}
								/>
								<button
									className='px-4 py-2 text-white bg-red-500 rounded-xl'
									onClick={() =>
										deleteWorkflow(status[0].id)
									}>
									Delete Workflow
								</button>
							</div>
						)}
					</div>
				</div>
			))}
			<div className='flex w-full items-center mt-4 justify-end max-w-[1260px]'>
				<PrimaryButton
					text='Create New Workflow'
					onClick={createNewWorkflow}
				/>
			</div>
		</div>
	);
};

export default Administration;
