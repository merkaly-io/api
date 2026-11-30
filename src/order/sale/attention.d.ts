import type { OrderSaleAttentionEnum } from "./attention.enum";
import type { OrderSaleStatusEnum } from "./sale.enum";
export interface OrderSaleAttentionSummary {
    attention: Record<OrderSaleAttentionEnum, number>;
    disputeRespondBy: Date | null;
    statuses: Record<OrderSaleStatusEnum, number>;
    shipmentDelayDays: number;
}
export interface OrderSaleAttentionCutoffs {
    delayedBefore: Date;
    autoOrderBefore: Date;
    staleClaimBefore: Date;
}
