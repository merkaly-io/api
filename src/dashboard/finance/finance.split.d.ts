import type { DashboardTenantStoreFailure } from './store';
import type { SettingsOrganizationModeEnum } from "../../settings/organization.enum";
export interface DashboardFinanceSplitMerchant {
    pending: number;
    released: number;
}
export interface DashboardFinanceSplitTotals {
    gross: number;
    merkaly: number;
    provider: number;
    merchants: DashboardFinanceSplitMerchant;
    processing: number;
    refunds: number;
    salesCount: number;
}
export interface DashboardFinanceSplitOrganization {
    id: string;
    name: string;
    mode: SettingsOrganizationModeEnum;
}
export interface DashboardFinanceSplitStore {
    organization: DashboardFinanceSplitOrganization;
    account: string | null;
    merchant: DashboardFinanceSplitMerchant;
    merkaly: number;
    provider: number;
    processing: number;
    refunds: number;
    gross: number;
    salesCount: number;
}
export interface DashboardFinanceSplitReport {
    month: string;
    mode: SettingsOrganizationModeEnum;
    from: Date;
    to: Date;
    totals: DashboardFinanceSplitTotals;
    stores: DashboardFinanceSplitStore[];
    failures: DashboardTenantStoreFailure[];
}
