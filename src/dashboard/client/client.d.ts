import type { MetaPagination } from "../../query.types";
import type { SettingsOrganizationModeEnum } from "../../settings/tenant.enum";
import type { AccountAuthOrganization, AccountAuthOrganizationInvitation, AccountAuthOrganizationMember } from "../../account/auth/auth";
export interface DashboardClient extends AccountAuthOrganization {
    mode: SettingsOrganizationModeEnum;
}
export type DashboardClientList = DashboardClient[];
export interface DashboardClientPayload {
    mode: SettingsOrganizationModeEnum;
}
export interface DashboardClientListMeta {
    pagination: MetaPagination;
}
export interface DashboardClientDetail {
    invitations: AccountAuthOrganizationInvitation[];
    members: AccountAuthOrganizationMember[];
    organization: DashboardClient;
}
export interface DashboardClientRole {
    id: string;
    name: string;
}
