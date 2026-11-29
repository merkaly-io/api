import type { AccountAuthOrganization, AccountAuthOrganizationInvitation, AccountAuthOrganizationMember } from "../../account/auth/auth";
import type { MetaPagination } from "../../query.types";
export type DashboardClientList = AccountAuthOrganization[];
export interface DashboardClientListMeta {
    pagination: MetaPagination;
}
export interface DashboardClientDetail {
    invitations: AccountAuthOrganizationInvitation[];
    members: AccountAuthOrganizationMember[];
    organization: AccountAuthOrganization;
}
export interface DashboardClientRole {
    id: string;
    name: string;
}
