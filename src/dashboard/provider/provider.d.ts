import type { DashboardProviderEnum, DashboardProviderKindEnum, DashboardProviderStatusEnum, DashboardProviderStepEnum } from './provider.enum';
export interface DashboardProviderOnboarding {
    index: number;
    step: DashboardProviderStepEnum;
    total: number;
}
export interface DashboardProviderError {
    code: string;
    message: string;
}
export interface DashboardProviderAccount {
    account: string | null;
    error: DashboardProviderError | null;
    kind: DashboardProviderKindEnum;
    onboarding: DashboardProviderOnboarding | null;
    provider: DashboardProviderEnum;
    since: Date;
    status: DashboardProviderStatusEnum;
    updatedAt: Date;
}
export interface DashboardProviderAccountItem extends DashboardProviderAccount {
    orgId: string;
    orgName: string;
}
export interface DashboardProviderAccountList {
    items: DashboardProviderAccountItem[];
    limit: number;
    page: number;
    total: number;
}
export interface DashboardProviderSummaryItem {
    kind: DashboardProviderKindEnum;
    provider: DashboardProviderEnum;
    statuses: Partial<Record<DashboardProviderStatusEnum, number>>;
    total: number;
}
export interface DashboardProviderSummary {
    items: DashboardProviderSummaryItem[];
}
export interface DashboardProviderSearchRequest {
    kind?: DashboardProviderKindEnum;
    limit?: number;
    org?: string;
    page?: number;
    provider?: DashboardProviderEnum;
    status?: DashboardProviderStatusEnum;
}
