import type { DashboardTenantStoreFailure } from './store';
import type { SettingsBillingPlanEnum } from "../../settings/billing.enum";
export interface DashboardFinanceRevenueTotal {
    amount: number;
    count: number;
}
export interface DashboardFinanceRevenueStore {
    orgId: string;
    orgName: string;
    plan: SettingsBillingPlanEnum;
    serviceFees: DashboardFinanceRevenueTotal;
    invoices: DashboardFinanceRevenueTotal;
    amount: number;
}
export interface DashboardFinanceRevenueReport {
    from: Date;
    to: Date;
    amount: number;
    serviceFees: DashboardFinanceRevenueTotal;
    invoices: DashboardFinanceRevenueTotal;
    stores: DashboardFinanceRevenueStore[];
    failures: DashboardTenantStoreFailure[];
}
