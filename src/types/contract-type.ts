import { Job } from '@/types/job';

export interface ContractType {
	id: number;
	name: string;
	is_deleted: boolean;

	Jobs: Job[];
}
