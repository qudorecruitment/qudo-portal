import { Application } from '@/types/application';
import { CV } from '@/types/cv';
import { Job } from '@/types/job';
import { Referral } from '@/types/referral';
import { Role } from '@/types/role';
import { AuditLog } from './audit-log';
import { CompanyUser } from './company-user';
import { Endorsement } from './endorsement';
import { JobFavourite } from './job-favourite';
import { JobView } from './job-view';
import { PreferredLocation } from './preferred-location';
import { PreferredSector } from './preferred-sector';

export interface User {
	id: string;
	user_id: string;
	role_id: number;
	email: string;
	first_name: string;
	last_name?: string;
	radius: number;
	is_verified: boolean;
	verified_at?: Date;
	profile_picture?: string;
	is_deleted: boolean;

	ReferralsToMe: Referral[];
	ReferralsByMe: Referral[];
	Applications: Application[];
	CVs: CV[];
	CreatedJobs: Job[];
	Notifications: Notification[];
	Role: Role;
	CompanyUsers: CompanyUser[];
	Endorsements: Endorsement[];
	AuditLogs: AuditLog[];
	TargetAuditLogs: AuditLog[];
	JobViews: JobView[];
	JobFavourites: JobFavourite[];
	PreferredLocations: PreferredLocation[];
	PreferredSectors: PreferredSector[];
}
