import { AuditLog } from './audit-log';

export interface ActionType {
	id: number;
	name: string;
	is_deleted: boolean;

	AuditLogs: AuditLog[];
}
