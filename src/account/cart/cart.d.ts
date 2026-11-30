import type { CatalogProductEntity } from "../../inventory/catalog/product/product.entity";
import type { CatalogVariantEntity } from "../../inventory/catalog/variant/variant.entity";
export type AccountCartItem = {
    product: string;
    quantity: number;
    variant: string;
};
export type AccountCartLine = {
    price: number;
    product: CatalogProductEntity;
    quantity: number;
    variant: CatalogVariantEntity;
};
export type AccountCart = {
    items: AccountCartLine[];
    updatedAt: Date | null;
};
