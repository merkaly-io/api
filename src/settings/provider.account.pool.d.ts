import type { SettingsProviderAccount } from './provider.account';
import type { SettingsProviderAccountStatusEnum, SettingsProviderEnum } from './provider.enum';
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
export interface PlatformProviderAccountList {
    accounts: SettingsProviderAccount[];
    authorization: SettingsProviderAccountAuthorization | null;
}
