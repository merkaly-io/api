import type { DashboardTenantStore, DashboardTenantStoreFailure } from './store';
import type { SettingsBillingPlanEnum, SettingsOrganizationModeEnum } from "../../settings/tenant.enum";
export interface DashboardFinanceRevenueTotal {
    amount: number;
    count: number;
}
export interface DashboardFinanceRevenueStore extends DashboardTenantStore {
    plan: SettingsBillingPlanEnum;
    serviceFees: DashboardFinanceRevenueTotal;
    invoices: DashboardFinanceRevenueTotal;
    amount: number;
}
export interface DashboardFinanceRevenueReport {
    from: Date;
    to: Date;
    mode: SettingsOrganizationModeEnum;
    amount: number;
    serviceFees: DashboardFinanceRevenueTotal;
    invoices: DashboardFinanceRevenueTotal;
    stores: DashboardFinanceRevenueStore[];
    failures: DashboardTenantStoreFailure[];
}
