import type { SettingsProviderAccountStatusEnum, SettingsProviderEnum } from './provider.enum';
export interface SettingsProviderAccount {
    _id: string;
    provider: SettingsProviderEnum;
    sellerId: string;
    email: string | null;
    label: string | null;
    status: SettingsProviderAccountStatusEnum;
    blockedAt: Date | null;
    blockedReason: string | null;
    connectedAt: Date;
    expiresAt: Date;
    expired: boolean;
    reconnectBy: Date | null;
    createdAt: Date;
    updatedAt: Date | null;
}
export interface SettingsProviderAccountPoolMeta {
    authorization: SettingsProviderAccountAuthorization | null;
    waiting: number;
}
export interface SettingsProviderAccountAuthorization {
    expiresAt: Date;
    state: string;
    url?: string | null;
}
export interface SettingsProviderAccountListRequest {
    provider: SettingsProviderEnum;
    redirectUri?: string;
}
export interface SettingsProviderAccountCreateRequest {
    provider: SettingsProviderEnum;
    code: string;
    state: string;
}
export interface SettingsProviderAccountUpdateRequest {
    account: string;
    status?: SettingsProviderAccountStatusEnum;
    label?: string | null;
}
export interface SettingsProviderOrderEntry {
    provider: SettingsProviderEnum;
    account: string;
    order: string;
    organization: string;
    purchase: string;
    reference: string | null;
}
export interface SettingsProviderOrderOwner {
    organization: string;
    purchase: string;
}
