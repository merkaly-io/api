import type { SettingsProviderEnum } from './provider.enum';
export interface SettingsProviderConnectionStatus {
    appKey: string | null;
    connected: boolean;
    connectedAt: Date | null;
    email: string | null;
    expiresAt: Date | null;
    expired: boolean;
    reconnectBy: Date | null;
    catalog: boolean;
    catalogFallback: boolean;
}
export interface SettingsProviderCatalogConnection {
    connection: SettingsProviderConnectionStatus | null;
    orgId: string | null;
    orgName: string | null;
}
export interface SettingsProviderConnectionActivity {
    importedAt: Date | null;
    orderedAt: Date | null;
    syncedAt: Date | null;
}
export interface SettingsProviderConnectionAuthorization {
    expiresAt: Date;
    state: string;
}
export interface SettingsProviderConnectionRequest {
    provider: SettingsProviderEnum;
}
export interface SettingsProviderConnectionCreateRequest extends SettingsProviderConnectionRequest {
    code: string;
    state: string;
}
