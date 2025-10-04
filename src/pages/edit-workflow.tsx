import PrimaryButton from '@/components/elements/primary-button';
import TextInput from '@/components/elements/text-input';
import WorkflowVisualizer from '@/components/elements/workflow-visualizer';
import { useApplicationStatusData } from '@/hooks/useApplicationStatusData';
import useAuthStore from '@/stores/useAuthStore';
import { APIResult } from '@/types/api-result';
import { ApplicationStatus } from '@/types/application-status';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

const EditWorkflow = () => {
	const { company } = useAuthStore();
	const { id } = useParams();
	const {
		getApplicationStatusesByCompanyId,
		createApplicationStatus,
		updateApplicationStatus,
		deleteApplicationStatus,
	} = useApplicationStatusData();

	const [statuses, setStatuses] = useState<ApplicationStatus[]>([]);
	const [flowName, setFlowName] = useState<string>('');
	const [rootNodeId, setRootNodeId] = useState<number | undefined>();
	const [workflowName, setWorkflowName] = useState<string>('');

	const handleUpdateStatus = async (
		statusId: number,
		type: 'proceed' | 'reject'
	) => {
		if (!company) return;

		const newApplicationStatus = {
			company_id: company?.id,
			name: 'New Status',
			icon: 'IconCheck',
			is_root: false,
			is_rejection: type === 'reject',
		} as ApplicationStatus;
		const result = await createApplicationStatus(newApplicationStatus);
		if (!result.isSuccess || !result.data) {
			return;
		}
		const updatedValues: Partial<ApplicationStatus> = {};
		if (type === 'proceed') {
			updatedValues.proceed_to_status_id = result.data.id;
		}
		if (type === 'reject') {
			updatedValues.reject_to_status_id = result.data.id;
		}
		const updateResult = await updateApplicationStatus(
			statusId,
			updatedValues
		);
		if (!updateResult.isSuccess || !updateResult.data) {
			return;
		}
		await getApplicationStatuses();
	};

	const handleUpdateNode = async (
		statusId: number,
		updates: { name?: string; icon?: string }
	) => {
		const updatedValues: Partial<ApplicationStatus> = {};
		if (updates.name) {
			updatedValues.name = updates.name;
		}
		if (updates.icon) {
			updatedValues.icon = updates.icon;
		}
		const updateResult = await updateApplicationStatus(
			statusId,
			updatedValues
		);
		if (!updateResult.isSuccess || !updateResult.data) {
			return;
		}
		await getApplicationStatuses();
	};

	const handleDeleteNode = async (statusId: number) => {
		const result = await deleteApplicationStatus(statusId);
		if (!result.isSuccess) {
			return;
		}
		if (!company) return;
		const statusResult = await getApplicationStatusesByCompanyId(
			company.id
		);
		if (statusResult.isSuccess && statusResult.data) {
			const filteredStatuses = statusResult.data.filter(
				(status) => status.company_id === company.id
			);
			await Promise.all(
				filteredStatuses.map(async (status) => {
					const updates: Promise<APIResult<ApplicationStatus>>[] = [];
					if (status.proceed_to_status_id === statusId) {
						updates.push(
							updateApplicationStatus(status.id, {
								proceed_to_status_id: null,
							})
						);
					}
					if (status.reject_to_status_id === statusId) {
						updates.push(
							updateApplicationStatus(status.id, {
								reject_to_status_id: null,
							})
						);
					}
					return Promise.all(updates);
				})
			);
		}
		await getApplicationStatuses();
	};

	const getApplicationStatuses = async () => {
		if (!company) return;
		if (!id) return;
		const parsedId = parseInt(id);
		if (isNaN(parsedId)) return;
		setRootNodeId(parsedId);
		const statusResult = await getApplicationStatusesByCompanyId(
			company.id
		);
		if (statusResult.isSuccess && statusResult.data) {
			const filteredStatuses = statusResult.data.filter(
				(status) => status.company_id === company.id
			);
			const rootStatus = filteredStatuses.find(
				(status) => status.is_root && status.id === parsedId
			);
			if (rootStatus) {
				setFlowName(rootStatus.flow_name || '');
				setWorkflowName(rootStatus.flow_name || '');
			}
			setStatuses(filteredStatuses);
		}
	};

	useEffect(() => {
		getApplicationStatuses();
	}, []);

	const updateWorkflowName = async () => {
		if (!rootNodeId) return;
		const updateResult = await updateApplicationStatus(rootNodeId, {
			flow_name: workflowName,
		});
		if (!updateResult.isSuccess || !updateResult.data) return;
		getApplicationStatuses();
	};

	return (
		<div className='flex flex-col justify-start flex-1 w-full h-full gap-4'>
			<h3 className='text-xl font-semibold'>{flowName} Workflow</h3>
			<div className='max-w-[1260px] w-[720px] flex gap-4'>
				<div className='flex-1 flex'>
					<TextInput
						value={workflowName}
						onChange={(e) => setWorkflowName(e.target.value)}
						placeholder='Workflow Name'
						type='text'
						name='workflowName'
					/>
				</div>
				<div>
					<PrimaryButton
						text='Update Workflow Name'
						onClick={updateWorkflowName}
					/>
				</div>
			</div>
			<WorkflowVisualizer
				rootNodeId={rootNodeId}
				statuses={statuses}
				onUpdateStatus={handleUpdateStatus}
				onUpdateNode={handleUpdateNode}
				onDeleteNode={handleDeleteNode}
			/>
		</div>
	);
};

export default EditWorkflow;
