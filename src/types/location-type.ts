import { Job } from '@/types/job';

export interface LocationType {
	id: number;
	name: string;
	is_deleted: boolean;

	Jobs: Job[];
}
