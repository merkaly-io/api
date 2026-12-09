import { Schema as MongoSchema } from 'mongoose';
import { AbstractEntity } from "../../abstract.entity";
import { StatusEntity } from "../../status.plugin";
import { ITransitionable } from "../../transitionable.types";
import { OrderSaleEntity } from "../../order/sale/sale.entity";
import { SettingsGatewayChargeStatusEnum } from "../../settings/gateway.charge.enum";
import { FinancePaymentMethodEnum, FinancePaymentStatusEnum } from './payment.enum';
import type { FinanceDebtEntity } from '../debt/debt.entity';
import type { FinanceRefundEntity } from '../refund/refund.entity';
export interface FinancePaymentVoucherDetails {
    url: string;
    code: string;
    simulateUrl?: string | null;
}
export type FinancePaymentGatewayDetails = FinancePaymentVoucherDetails;
export declare class FinancePaymentGatewayEntity {
    reference?: string | null;
    method: FinancePaymentMethodEnum;
    status: SettingsGatewayChargeStatusEnum;
    fee?: number | null;
    availableAt?: Date | null;
    paidAt?: Date | null;
    attempt: number;
    amount: number;
    details?: FinancePaymentGatewayDetails | null;
    expiresAt?: Date | null;
    syncedAt: Date;
}
export declare const FinancePaymentGatewaySchema: MongoSchema<FinancePaymentGatewayEntity, import("mongoose").Model<FinancePaymentGatewayEntity, any, any, any, import("mongoose").Document<unknown, any, FinancePaymentGatewayEntity, any, {}> & FinancePaymentGatewayEntity & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, FinancePaymentGatewayEntity, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<FinancePaymentGatewayEntity>, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").FlatRecord<FinancePaymentGatewayEntity> & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}>;
export declare class FinancePaymentAttemptEntity {
    reference?: string | null;
    method: FinancePaymentMethodEnum;
    status: SettingsGatewayChargeStatusEnum;
    amount: number;
    expiresAt?: Date | null;
    createdAt: Date;
    syncedAt: Date;
}
export declare const FinancePaymentAttemptSchema: MongoSchema<FinancePaymentAttemptEntity, import("mongoose").Model<FinancePaymentAttemptEntity, any, any, any, import("mongoose").Document<unknown, any, FinancePaymentAttemptEntity, any, {}> & FinancePaymentAttemptEntity & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, FinancePaymentAttemptEntity, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<FinancePaymentAttemptEntity>, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").FlatRecord<FinancePaymentAttemptEntity> & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}>;
export declare class FinancePaymentSplitLineEntity {
    variant: string;
    profit: number;
}
export declare const FinancePaymentSplitLineSchema: MongoSchema<FinancePaymentSplitLineEntity, import("mongoose").Model<FinancePaymentSplitLineEntity, any, any, any, import("mongoose").Document<unknown, any, FinancePaymentSplitLineEntity, any, {}> & FinancePaymentSplitLineEntity & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, FinancePaymentSplitLineEntity, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<FinancePaymentSplitLineEntity>, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").FlatRecord<FinancePaymentSplitLineEntity> & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}>;
export declare class FinancePaymentSplitEntity {
    amount: number;
    lines: FinancePaymentSplitLineEntity[];
}
export declare const FinancePaymentSplitSchema: MongoSchema<FinancePaymentSplitEntity, import("mongoose").Model<FinancePaymentSplitEntity, any, any, any, import("mongoose").Document<unknown, any, FinancePaymentSplitEntity, any, {}> & FinancePaymentSplitEntity & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, FinancePaymentSplitEntity, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<FinancePaymentSplitEntity>, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").FlatRecord<FinancePaymentSplitEntity> & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}>;
export declare class FinancePaymentEntity extends AbstractEntity implements ITransitionable<FinancePaymentStatusEnum> {
    order: OrderSaleEntity;
    amount: number;
    method?: FinancePaymentMethodEnum | null;
    gateway?: FinancePaymentGatewayEntity | null;
    attempts: FinancePaymentAttemptEntity[];
    split?: FinancePaymentSplitEntity | null;
    status: FinancePaymentStatusEnum;
    history: StatusEntity<FinancePaymentStatusEnum>[];
    readonly number: string;
    readonly refunds?: FinanceRefundEntity[];
    readonly refundFeeDebts?: FinanceDebtEntity[];
    readonly providerCostDebts?: FinanceDebtEntity[];
}
