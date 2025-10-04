import { ApplicationStatus } from '@/types/application-status';

export interface Position {
	x: number;
	y: number;
}

export interface Line {
	from: number;
	to: number;
	type: 'proceed' | 'reject';
}

export interface StatusNodeProps {
	status: ApplicationStatus;
	position: Position;
	onUpdateStatus: (statusId: number, type: 'proceed' | 'reject') => void;
	onUpdateNode: (
		statusId: number,
		updates: { name?: string; icon?: string }
	) => void;
	onDeleteNode: (statusId: number) => void;
}

export interface WorkflowVisualizerProps {
	statuses: ApplicationStatus[];
	onUpdateStatus: (statusId: number, type: 'proceed' | 'reject') => void;
	onUpdateNode: (
		statusId: number,
		updates: { name?: string; icon?: string }
	) => void;
	onDeleteNode: (statusId: number) => void;
	rootNodeId?: number;
}
