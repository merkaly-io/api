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
export interface PlatformProviderCredential {
    id: string;
    account: string;
    accessToken: string;
    refreshToken: string | null;
    accessTokenExpiresAt: Date | null;
    connectedAt: Date;
}
export interface PlatformProviderConnection {
    account: string | null;
    email: string | null;
    accessToken: string;
    accessTokenExpiresAt: string;
    refreshToken: string | null;
    refreshTokenExpiresAt: string | null;
}
export interface PlatformProviderAccountTokens {
    accessToken: string;
    refreshToken: string | null;
    expiresAt: Date;
    refreshExpiresAt: Date | null;
    connectedAt: Date;
}
export interface PlatformProviderAccountConnection extends PlatformProviderAccountTokens {
    email: string | null;
    provider: SettingsProviderEnum;
    sellerId: string;
}
export interface PlatformProviderAccountStatusChange {
    reason?: string | null;
    status: SettingsProviderAccountStatusEnum;
}
