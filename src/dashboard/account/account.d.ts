import type { DashboardStoreAccountKindEnum, DashboardStoreAccountServiceEnum, DashboardStoreAccountStatusEnum, DashboardStoreAccountStepEnum } from './account.enum';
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
    since: Date;
    status: DashboardStoreAccountStatusEnum;
    updatedAt: Date;
}
export interface DashboardStoreAccountItem extends DashboardStoreAccount {
    orgId: string;
    orgName: string;
}
export interface DashboardStoreAccountList {
    items: DashboardStoreAccountItem[];
    limit: number;
    page: number;
    total: number;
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
