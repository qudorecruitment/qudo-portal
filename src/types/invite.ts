export interface Invite {
	id: string;
	email: string;
	company_id: number;
	inviter_id: string;
	status: string;
	token: string;
	expires_at: Date;
	created_at: Date;
	used_at: Date;
}
