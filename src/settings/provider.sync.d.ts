import type { SettingsProviderProductVariant } from './provider.product';
import type { CatalogProductEntity } from "../inventory/catalog/product/product.entity";
import type { CatalogVariantOptionEntity } from "../inventory/catalog/variant/variant.option.entity";
export interface SettingsProviderProductSyncCostChange {
    variant: string;
    externalVariantId: string;
    from: number;
    to: number;
    retail: {
        from: number;
        to: number;
    };
}
export interface SettingsProviderProductSyncMissingVariant {
    variant: string;
    externalVariantId: string;
    options: CatalogVariantOptionEntity[];
}
export interface SettingsProviderProductSyncChanges {
    costChanged: SettingsProviderProductSyncCostChange[];
    missingVariants: SettingsProviderProductSyncMissingVariant[];
    newVariants: SettingsProviderProductVariant[];
    fields: string[];
}
export interface SettingsProviderProductSyncResult {
    product: CatalogProductEntity;
    changes: SettingsProviderProductSyncChanges;
}
