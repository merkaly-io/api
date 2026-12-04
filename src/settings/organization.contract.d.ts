import { SettingsOrganizationModeEnum, SettingsOrganizationSocialEnum, SettingsOrganizationStoreNameReasonEnum } from "./organization.enum";
import { SettingsOrganizationKeyEnum } from "./organization.key.enum";
import type { SettingsBillingPlanReadiness } from './billing';
import type { SettingsGatewaySubaccountReadinessEnum } from "./gateway.subaccount.enum";
import type { SettingsProviderReadinessEnum } from "./provider.enum";
export interface SettingsOrganizationLocationContract {
    lat?: number;
    lng?: number;
}
export interface SettingsOrganizationAddressContract {
    city?: string;
    code?: string;
    country?: string;
    line1?: string;
    line2?: string;
    location?: SettingsOrganizationLocationContract;
    state?: string;
}
export type SettingsOrganizationSocialContract = Partial<Record<SettingsOrganizationSocialEnum, string>>;
export interface SettingsOrganizationContactContract {
    email?: string;
    phone?: string;
    social?: SettingsOrganizationSocialContract;
    website?: string;
}
export interface SettingsOrganizationLocalizationContract {
    country?: string;
    currency?: string;
    language?: string;
}
export interface SettingsOrganizationIdentityContract {
    legalName?: string;
    name?: string;
    taxId?: string;
}
export interface SettingsOrganizationBrandingContract {
    description?: string;
    favicon?: string;
    logo?: string;
    ogImage?: string;
    primaryColor?: string;
}
export type SettingsOrganizationBrandingImage = 'favicon' | 'logo' | 'ogImage';
export interface SettingsOrganizationBrandingStoredContract extends SettingsOrganizationBrandingContract {
    keys?: Partial<Record<SettingsOrganizationBrandingImage, string>>;
}
export interface SettingsOrganizationBillingContract {
    email?: string;
}
export type SettingsOrganizationSecurityContract = Record<string, unknown>;
export type SettingsOrganizationSequenceContract = Record<string, unknown>;
export interface SettingsOrganizationStoreContract {
    name: string;
    domain: string;
    host: string;
    url: string;
    mode: SettingsOrganizationModeEnum;
}
export interface SettingsOrganizationStorePayload {
    name: string;
}
export interface SettingsOrganizationStoreAvailabilityContract {
    name: string;
    available: boolean;
    reason?: SettingsOrganizationStoreNameReasonEnum;
}
export interface SettingsOrganizationProfileContract {
    address: SettingsOrganizationAddressContract;
    billing: SettingsOrganizationBillingContract;
    branding: SettingsOrganizationBrandingContract;
    contact: SettingsOrganizationContactContract;
    identity: SettingsOrganizationIdentityContract;
    localization: SettingsOrganizationLocalizationContract;
}
export interface SettingsOrganizationReadinessContract {
    canSell: boolean;
    payments: SettingsGatewaySubaccountReadinessEnum;
    provider: SettingsProviderReadinessEnum;
    plan: SettingsBillingPlanReadiness;
}
export interface SettingsOrganizationProfileResponse extends SettingsOrganizationProfileContract {
    readiness: SettingsOrganizationReadinessContract;
    store: SettingsOrganizationStoreContract;
}
export interface SettingsOrganizationValueMap {
    [SettingsOrganizationKeyEnum.ADDRESS]: SettingsOrganizationAddressContract;
    [SettingsOrganizationKeyEnum.BILLING]: SettingsOrganizationBillingContract;
    [SettingsOrganizationKeyEnum.BRANDING]: SettingsOrganizationBrandingStoredContract;
    [SettingsOrganizationKeyEnum.CONTACT]: SettingsOrganizationContactContract;
    [SettingsOrganizationKeyEnum.IDENTITY]: SettingsOrganizationIdentityContract;
    [SettingsOrganizationKeyEnum.LOCALIZATION]: SettingsOrganizationLocalizationContract;
    [SettingsOrganizationKeyEnum.SECURITY]: SettingsOrganizationSecurityContract;
    [SettingsOrganizationKeyEnum.SEQUENCE]: SettingsOrganizationSequenceContract;
}
export type SettingsOrganizationKey = keyof SettingsOrganizationValueMap;
