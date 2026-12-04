import type { DashboardTenantStore, DashboardTenantStoreFailure } from './store';
import type { SettingsBillingPlanEnum } from "../../settings/billing.enum";
import type { SettingsOrganizationModeEnum } from "../../settings/organization.enum";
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
