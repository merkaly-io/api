import { Schema as MongoSchema } from 'mongoose';
import { AbstractEntity } from "../../abstract.entity";
import { FinanceDebtReasonEnum, FinanceDebtStatusEnum } from './debt.enum';
import { FinancePaymentEntity } from '../payment/payment.entity';
export declare class FinanceDebtHistoryEntity {
    date: Date;
    status: FinanceDebtStatusEnum;
    reduced?: number;
    source?: string | null;
}
export declare const FinanceDebtHistorySchema: MongoSchema<FinanceDebtHistoryEntity, import("mongoose").Model<FinanceDebtHistoryEntity, any, any, any, import("mongoose").Document<unknown, any, FinanceDebtHistoryEntity, any, {}> & FinanceDebtHistoryEntity & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, FinanceDebtHistoryEntity, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<FinanceDebtHistoryEntity>, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").FlatRecord<FinanceDebtHistoryEntity> & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}>;
export declare class FinanceDebtEntity extends AbstractEntity {
    amount: number;
    reason: FinanceDebtReasonEnum;
    payment: FinancePaymentEntity | string;
    refund?: string | null;
    status: FinanceDebtStatusEnum;
    history: FinanceDebtHistoryEntity[];
}
