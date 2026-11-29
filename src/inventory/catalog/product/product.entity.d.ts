import { Schema as MongoSchema, Types } from 'mongoose';
import { AssetEntity } from "../../../assets/asset/asset.entity";
import { CatalogProductProviderStateEnum } from "./product.supplier.enum";
import { AbstractEntity } from "../../../abstract.entity";
import type { CatalogBrandEntity } from '../brand/brand.entity';
import type { CatalogCategoryEntity } from '../category/category.entity';
import type { CatalogVariantEntity } from '../variant/variant.entity';
import type { ContactVendorEntity } from "../../../contact/vendor/vendor.entity";
export declare class CatalogProductPropertyEntity {
    name: string;
    value: string;
    unit?: string | null;
}
export declare const CatalogProductPropertySchema: MongoSchema<CatalogProductPropertyEntity, import("mongoose").Model<CatalogProductPropertyEntity, any, any, any, import("mongoose").Document<unknown, any, CatalogProductPropertyEntity, any, {}> & CatalogProductPropertyEntity & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, CatalogProductPropertyEntity, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<CatalogProductPropertyEntity>, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").FlatRecord<CatalogProductPropertyEntity> & {
    _id: Types.ObjectId;
} & {
    __v: number;
}>;
export declare class CatalogProductProviderEntity {
    productId?: string | null;
    handlingDays?: number | null;
    rating?: number | null;
    ratingCount?: number | null;
    soldCount?: number | null;
    state?: CatalogProductProviderStateEnum | null;
    checkedAt?: Date | null;
    syncedAt?: Date | null;
}
export declare const CatalogProductProviderSchema: MongoSchema<CatalogProductProviderEntity, import("mongoose").Model<CatalogProductProviderEntity, any, any, any, import("mongoose").Document<unknown, any, CatalogProductProviderEntity, any, {}> & CatalogProductProviderEntity & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, CatalogProductProviderEntity, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<CatalogProductProviderEntity>, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").FlatRecord<CatalogProductProviderEntity> & {
    _id: Types.ObjectId;
} & {
    __v: number;
}>;
export declare class CatalogProductEntity extends AbstractEntity {
    sku?: string;
    name: string;
    description?: string;
    active: boolean;
    vendor?: ContactVendorEntity;
    provider?: CatalogProductProviderEntity | null;
    properties?: CatalogProductPropertyEntity[];
    defaultVariant: CatalogVariantEntity;
    readonly providerPrice: number;
    readonly retailPrice: number;
    category?: CatalogCategoryEntity;
    brand?: CatalogBrandEntity;
    posterId?: string | null;
    readonly picture: AssetEntity;
    readonly assets: AssetEntity[];
    readonly options: {
        name: string;
        values: string[];
    }[];
    readonly variants: CatalogVariantEntity[];
}
