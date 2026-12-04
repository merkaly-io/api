import { Schema as MongoSchema } from 'mongoose';
import { ContactVendorEntity } from "../../contact/vendor/vendor.entity";
import { SettingsProviderErrorCodeEnum, SettingsProviderEnum } from "../../settings/provider.enum";
import { ItemEntity } from "../item/item.entity";
import { TransactionEntity } from "../../transaction.entity";
import { OrderPurchaseStatusEnum } from './purchase.enum';
import type { OrderSaleEntity } from '../sale/sale.entity';
export declare class OrderPurchaseProviderErrorEntity {
    code: SettingsProviderErrorCodeEnum | null;
    message: string;
}
export declare const OrderPurchaseProviderErrorSchema: MongoSchema<OrderPurchaseProviderErrorEntity, import("mongoose").Model<OrderPurchaseProviderErrorEntity, any, any, any, import("mongoose").Document<unknown, any, OrderPurchaseProviderErrorEntity, any, {}> & OrderPurchaseProviderErrorEntity & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, OrderPurchaseProviderErrorEntity, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<OrderPurchaseProviderErrorEntity>, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").FlatRecord<OrderPurchaseProviderErrorEntity> & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}>;
export declare class OrderPurchaseProviderOrderItemEntity {
    item: string;
    quantity: number;
}
export declare const OrderPurchaseProviderOrderItemSchema: MongoSchema<OrderPurchaseProviderOrderItemEntity, import("mongoose").Model<OrderPurchaseProviderOrderItemEntity, any, any, any, import("mongoose").Document<unknown, any, OrderPurchaseProviderOrderItemEntity, any, {}> & OrderPurchaseProviderOrderItemEntity & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, OrderPurchaseProviderOrderItemEntity, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<OrderPurchaseProviderOrderItemEntity>, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").FlatRecord<OrderPurchaseProviderOrderItemEntity> & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}>;
export declare class OrderPurchaseProviderOrderPartEntity {
    id: string;
    status?: OrderPurchaseStatusEnum | null;
    rawStatus?: string | null;
    items: OrderPurchaseProviderOrderItemEntity[];
    productCost?: number | null;
    shippingCost?: number | null;
    taxCost?: number | null;
    cancelledAt?: Date | null;
}
export declare const OrderPurchaseProviderOrderPartSchema: MongoSchema<OrderPurchaseProviderOrderPartEntity, import("mongoose").Model<OrderPurchaseProviderOrderPartEntity, any, any, any, import("mongoose").Document<unknown, any, OrderPurchaseProviderOrderPartEntity, any, {}> & OrderPurchaseProviderOrderPartEntity & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, OrderPurchaseProviderOrderPartEntity, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<OrderPurchaseProviderOrderPartEntity>, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").FlatRecord<OrderPurchaseProviderOrderPartEntity> & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}>;
export declare class OrderPurchaseLogisticsEntity {
    sku: string;
    service: string;
    shipsFrom?: string | null;
    platformShipping?: boolean;
}
export declare const OrderPurchaseLogisticsSchema: MongoSchema<OrderPurchaseLogisticsEntity, import("mongoose").Model<OrderPurchaseLogisticsEntity, any, any, any, import("mongoose").Document<unknown, any, OrderPurchaseLogisticsEntity, any, {}> & OrderPurchaseLogisticsEntity & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, OrderPurchaseLogisticsEntity, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<OrderPurchaseLogisticsEntity>, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").FlatRecord<OrderPurchaseLogisticsEntity> & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}>;
export declare class OrderPurchaseProviderOrderRequestEntity {
    reference: string;
    skus: string[];
    orderIds: string[];
    account?: string | null;
}
export declare const OrderPurchaseProviderOrderRequestSchema: MongoSchema<OrderPurchaseProviderOrderRequestEntity, import("mongoose").Model<OrderPurchaseProviderOrderRequestEntity, any, any, any, import("mongoose").Document<unknown, any, OrderPurchaseProviderOrderRequestEntity, any, {}> & OrderPurchaseProviderOrderRequestEntity & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, OrderPurchaseProviderOrderRequestEntity, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<OrderPurchaseProviderOrderRequestEntity>, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").FlatRecord<OrderPurchaseProviderOrderRequestEntity> & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}>;
export declare class OrderPurchaseProviderOrderEntity {
    provider: SettingsProviderEnum;
    orderIds: string[];
    requests?: OrderPurchaseProviderOrderRequestEntity[];
    orders?: OrderPurchaseProviderOrderPartEntity[];
    account?: string | null;
    reference?: string;
    rawStatus?: string;
    placedAt: Date;
    syncedAt?: Date;
    payExpiryDate?: Date;
    error?: OrderPurchaseProviderErrorEntity | null;
    paidAfterCancelAt?: Date;
}
export declare const OrderPurchaseProviderOrderSchema: MongoSchema<OrderPurchaseProviderOrderEntity, import("mongoose").Model<OrderPurchaseProviderOrderEntity, any, any, any, import("mongoose").Document<unknown, any, OrderPurchaseProviderOrderEntity, any, {}> & OrderPurchaseProviderOrderEntity & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, OrderPurchaseProviderOrderEntity, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<OrderPurchaseProviderOrderEntity>, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").FlatRecord<OrderPurchaseProviderOrderEntity> & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}>;
export declare class OrderPurchaseEntity extends TransactionEntity<OrderPurchaseStatusEnum> {
    vendor?: ContactVendorEntity;
    sale?: OrderSaleEntity;
    items: ItemEntity[];
    shippingCost?: number;
    taxCost?: number;
    chargedAt?: Date;
    logistics?: OrderPurchaseLogisticsEntity[];
    providerOrder?: OrderPurchaseProviderOrderEntity;
}
