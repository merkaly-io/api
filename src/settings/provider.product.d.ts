import type { SettingsProviderErrorCodeEnum, SettingsProviderEnum } from "./provider.enum";
import type { AssetType } from "../assets/asset/asset.enum";
export interface SettingsProviderProductAsset {
    type: AssetType;
    url: string;
}
export interface SettingsProviderProductOption {
    name: string;
    value: string;
    label?: string;
    unclear?: boolean;
    externalNameId: string;
    externalValueId: string;
}
export interface SettingsProviderProductProperty {
    name: string;
    value: string;
    unit?: string;
}
export interface SettingsProviderProductVariant {
    externalVariantId: string;
    name: string;
    options: SettingsProviderProductOption[];
    shipsFrom?: SettingsProviderProductOption;
    providerPrice: number;
    stock: number;
    picture?: string;
}
export interface SettingsProviderProductShipping {
    country: string;
    amount: number;
    currency: string;
    service?: string;
    deliveryDays?: {
        min?: number;
        max?: number;
    };
}
export interface SettingsProviderCategory {
    externalCategoryId: string;
    externalParentId: string | null;
    name: string;
}
export interface SettingsProviderProduct {
    provider: SettingsProviderEnum;
    externalProductId: string;
    externalCategoryId?: string | null;
    name: string;
    description: string;
    assets: SettingsProviderProductAsset[];
    currency: string;
    handlingDays?: number | null;
    properties: SettingsProviderProductProperty[];
    ratingValue: number | null;
    ratingCount: number | null;
    soldCount: number | null;
    store?: {
        externalId: string;
        name: string;
        rating?: string;
    };
    variants: SettingsProviderProductVariant[];
    importedProduct?: string;
    defaultMarkup?: number;
    shipping?: SettingsProviderProductShipping | null;
}
export interface SettingsProviderProductSource {
    product: SettingsProviderProduct;
    offers: SettingsProviderProductVariant[];
}
export interface SettingsProviderProductImportRequest {
    urls: string[];
}
export interface SettingsProviderProductSyncRequest {
    product: string;
}
export interface SettingsProviderProductPreviewRequest {
    url: string;
}
export interface SettingsProviderProductReadRequest {
    product: string;
}
export interface SettingsProviderProductReadError {
    code?: SettingsProviderErrorCodeEnum;
    message: string;
}
