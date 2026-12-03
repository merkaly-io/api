import { AccountUserEntity } from "./account/user/user.entity";
import { FinancePaymentEntity } from "./finance/payment/payment.entity";
import { AbstractEntity } from "./abstract.entity";
import { StatusEntity } from './status.plugin';
import { ITransitionable } from './transitionable.types';
import { ItemEntity } from './order/item/item.entity';
export interface TransactionCapabilities {
    addItems: boolean;
    editItems: boolean;
    deleteItems: boolean;
}
export declare class TransactionEntity<S extends string> extends AbstractEntity implements ITransitionable<S> {
    user?: AccountUserEntity | null;
    notes?: string;
    status: S;
    items: ItemEntity[];
    readonly number: string;
    readonly pricing: {
        serviceFee: number;
        processingFee: number;
        shipping: number;
        subtotal: number;
        taxes: number;
        total: number;
        units: number;
    };
    readonly payment: FinancePaymentEntity;
    readonly capabilities: TransactionCapabilities;
    readonly history: StatusEntity<S>[];
}
