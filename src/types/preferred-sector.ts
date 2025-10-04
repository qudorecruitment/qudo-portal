import { Sector } from './sector';
import { User } from './user';

export interface PreferredSector {
	id: string;
	user_id: string;
	sector_id: number;
	is_deleted: boolean;

	User: User;
	Sector: Sector;
}
