export interface DashboardTenantStore {
    orgId: string;
    orgName: string;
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
