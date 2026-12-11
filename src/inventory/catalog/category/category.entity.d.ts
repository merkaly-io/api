import { Types } from 'mongoose';
import { AbstractEntity } from "../../../abstract.entity";
import { SettingsProviderEnum } from "../../../settings/provider.enum";
import { CatalogRelationStatusEnum } from '../../../relation.status.enum';
import { CatalogProductEntity } from '../product/product.entity';
import type { AssetEntity } from "../../../assets/asset/asset.entity";
export declare class CatalogCategoryProviderEntity {
    name: SettingsProviderEnum;
    categoryId: string;
}
export declare const CatalogCategoryProviderSchema: import("mongoose").Schema<CatalogCategoryProviderEntity, import("mongoose").Model<CatalogCategoryProviderEntity, any, any, any, import("mongoose").Document<unknown, any, CatalogCategoryProviderEntity, any, {}> & CatalogCategoryProviderEntity & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, CatalogCategoryProviderEntity, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<CatalogCategoryProviderEntity>, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").FlatRecord<CatalogCategoryProviderEntity> & {
    _id: Types.ObjectId;
} & {
    __v: number;
}>;
export declare class CatalogCategoryEntity extends AbstractEntity {
    name: string;
    description?: string;
    icon?: string | null;
    parent?: CatalogCategoryEntity;
    provider?: CatalogCategoryProviderEntity | null;
    posterId?: string | null;
    readonly poster?: AssetEntity | null;
    readonly children?: CatalogCategoryEntity[];
    readonly products?: CatalogProductEntity[];
    readonly status: CatalogRelationStatusEnum;
}
