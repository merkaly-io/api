import type { DashboardTenantStoreFailure } from './store';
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
    from: Date;
    to: Date;
    totals: DashboardFinanceSplitTotals;
    stores: DashboardFinanceSplitStore[];
    failures: DashboardTenantStoreFailure[];
}
