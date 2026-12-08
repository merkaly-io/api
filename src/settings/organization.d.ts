import type { SettingsOrganizationModeEnum } from "./tenant.enum";
import type { SettingsOrganizationSocialContract } from "./organization.contract";
export interface SettingsOrganizationSelectOption {
    text: string;
    value: string;
}
export interface SettingsOrganizationProfileMeta {
    countries: SettingsOrganizationSelectOption[];
    currencies: SettingsOrganizationSelectOption[];
}
export interface SettingsOrganizationStoreProfile {
    description?: string;
    email?: string;
    favicon?: string;
    logo?: string;
    name: string;
    ogImage?: string;
    primaryColor?: string;
    social?: SettingsOrganizationSocialContract;
}
export interface SettingsOrganizationStoreCompany extends SettingsOrganizationStoreProfile {
    checkout: {
        available: boolean;
    };
    mode: SettingsOrganizationModeEnum;
}
export interface SettingsOrganizationStoreReadiness {
    products: number;
    payments: boolean;
    ready: boolean;
}
