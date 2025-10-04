import { City } from './city';
import { User } from './user';

export interface PreferredLocation {
	id: string;
	user_id: string;
	city_id: number;
	is_deleted: boolean;

	User: User;
	City: City;
}
