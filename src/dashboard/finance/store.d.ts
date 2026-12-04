import type { SettingsOrganizationModeEnum } from "../../settings/organization.enum";
export interface DashboardTenantStore {
    orgId: string;
    orgName: string;
    mode: SettingsOrganizationModeEnum;
}
export interface DashboardTenantStoreFilter {
    orgId?: string;
    mode?: SettingsOrganizationModeEnum;
}
export interface DashboardTenantStoreFailure extends DashboardTenantStore {
    message: string;
}
export type DashboardTenantStoreOutcome<T> = {
    data: T;
    store: DashboardTenantStore;
} | {
    failure: DashboardTenantStoreFailure;
};
