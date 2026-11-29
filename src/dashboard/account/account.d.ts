import type { DashboardStoreAccountKindEnum, DashboardStoreAccountServiceEnum, DashboardStoreAccountStatusEnum, DashboardStoreAccountStepEnum } from './account.enum';
import type { MetaPagination } from "../../query.types";
export interface DashboardStoreAccountOnboarding {
    index: number;
    step: DashboardStoreAccountStepEnum;
    total: number;
}
export interface DashboardStoreAccountError {
    code: string;
    message: string;
}
export interface DashboardStoreAccount {
    error: DashboardStoreAccountError | null;
    identifier: string | null;
    kind: DashboardStoreAccountKindEnum;
    onboarding: DashboardStoreAccountOnboarding | null;
    service: DashboardStoreAccountServiceEnum;
    since: Date | null;
    status: DashboardStoreAccountStatusEnum;
    updatedAt: Date | null;
}
export interface DashboardStoreAccountItem extends DashboardStoreAccount {
    orgId: string;
    orgName: string;
}
export type DashboardStoreAccountList = DashboardStoreAccountItem[];
export interface DashboardStoreAccountFailure {
    message: string;
    orgId: string;
    orgName: string;
}
export interface DashboardStoreAccountListMeta {
    failures: DashboardStoreAccountFailure[];
    pagination: MetaPagination;
}
export interface DashboardStoreAccountSummaryMeta {
    failures: DashboardStoreAccountFailure[];
}
export interface DashboardStoreAccountSummaryItem {
    kind: DashboardStoreAccountKindEnum;
    service: DashboardStoreAccountServiceEnum;
    statuses: Partial<Record<DashboardStoreAccountStatusEnum, number>>;
    total: number;
}
export interface DashboardStoreAccountSummary {
    items: DashboardStoreAccountSummaryItem[];
}
export interface DashboardStoreAccountSearchRequest {
    kind?: DashboardStoreAccountKindEnum;
    limit?: number;
    org?: string;
    page?: number;
    service?: DashboardStoreAccountServiceEnum;
    status?: DashboardStoreAccountStatusEnum;
}
