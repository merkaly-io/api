import type { SettingsOrganizationStoreNameReasonEnum } from './tenant.enum';
export declare const SETTINGS_STORE_NAME_MIN = 3;
export declare const SETTINGS_STORE_NAME_MAX = 50;
export declare const SETTINGS_STORE_NAME_PATTERN: RegExp;
export declare const SETTINGS_STORE_NAME_RESERVED: readonly string[];
export interface SettingsOrganizationStoreAvailabilityContract {
    name: string;
    available: boolean;
    reason?: SettingsOrganizationStoreNameReasonEnum;
}
export interface PlatformTenantNameRequest {
    name: string;
    organization: string;
}
