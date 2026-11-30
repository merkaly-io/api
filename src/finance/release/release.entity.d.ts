import { Schema as MongoSchema } from 'mongoose';
import { AbstractEntity } from "../../abstract.entity";
import { FinanceReleaseStatusEnum } from './release.enum';
import type { FinancePaymentEntity } from '../payment/payment.entity';
import type { LogisticsShipmentEntity } from "../../logistics/shipment/shipment.entity";
import type { OrderSaleEntity } from "../../order/sale/sale.entity";
export declare class FinanceReleaseItemEntity {
    item: string;
    variant: string;
    quantity: number;
    profit: number;
}
export declare const FinanceReleaseItemSchema: MongoSchema<FinanceReleaseItemEntity, import("mongoose").Model<FinanceReleaseItemEntity, any, any, any, import("mongoose").Document<unknown, any, FinanceReleaseItemEntity, any, {}> & FinanceReleaseItemEntity & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, FinanceReleaseItemEntity, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<FinanceReleaseItemEntity>, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").FlatRecord<FinanceReleaseItemEntity> & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}>;
export declare class FinanceReleaseReversalEntity {
    reference: string;
    reversalId?: string | null;
    amount: number;
    date: Date;
}
export declare const FinanceReleaseReversalSchema: MongoSchema<FinanceReleaseReversalEntity, import("mongoose").Model<FinanceReleaseReversalEntity, any, any, any, import("mongoose").Document<unknown, any, FinanceReleaseReversalEntity, any, {}> & FinanceReleaseReversalEntity & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, FinanceReleaseReversalEntity, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<FinanceReleaseReversalEntity>, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").FlatRecord<FinanceReleaseReversalEntity> & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}>;
export declare class FinanceReleaseHistoryEntity {
    date: Date;
    status: FinanceReleaseStatusEnum;
    error?: string | null;
}
export declare const FinanceReleaseHistorySchema: MongoSchema<FinanceReleaseHistoryEntity, import("mongoose").Model<FinanceReleaseHistoryEntity, any, any, any, import("mongoose").Document<unknown, any, FinanceReleaseHistoryEntity, any, {}> & FinanceReleaseHistoryEntity & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, FinanceReleaseHistoryEntity, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<FinanceReleaseHistoryEntity>, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").FlatRecord<FinanceReleaseHistoryEntity> & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}>;
export declare class FinanceReleaseEntity extends AbstractEntity {
    reference: string;
    sale: OrderSaleEntity | string;
    payment: FinancePaymentEntity | string;
    shipment: LogisticsShipmentEntity | string;
    items: FinanceReleaseItemEntity[];
    amount: number;
    commission: number;
    reversed: number;
    releaseId?: string | null;
    chargeId?: string | null;
    accountId?: string | null;
    status: FinanceReleaseStatusEnum;
    error?: string | null;
    releasedAt?: Date | null;
    attemptedAt?: Date | null;
    reversals: FinanceReleaseReversalEntity[];
    history: FinanceReleaseHistoryEntity[];
}
