import type { MetaPagination } from "../../query.types";
import type { FinancePaymentMethodEnum, FinancePaymentStatusEnum } from "../../finance/payment/payment.enum";
import type { FinanceRefundOriginEnum, FinanceRefundStatusEnum } from "../../finance/refund/refund.enum";
import type { OrderSaleCancelByEnum, OrderSaleSourceEnum, OrderSaleStatusEnum } from "../../order/sale/sale.enum";
import type { SettingsGatewayChargeStatusEnum } from "../../settings/gateway.charge.enum";
export interface DashboardClientOrderRow {
    _id: string;
    createdAt: Date;
    customer: {
        email: string | null;
        name: string | null;
    } | null;
    itemCount: number;
    number: string;
    payment: {
        method: FinancePaymentMethodEnum | null;
        status: FinancePaymentStatusEnum;
    } | null;
    status: OrderSaleStatusEnum;
    total: number;
}
export type DashboardClientOrderList = DashboardClientOrderRow[];
export interface DashboardClientOrderListMeta {
    pagination: MetaPagination;
}
export interface DashboardClientOrderCustomer {
    document: string | null;
    email: string | null;
    name: string | null;
    phone: string | null;
}
export interface DashboardClientOrderItem {
    image: string | null;
    name: string | null;
    price: number;
    quantity: number;
    variant: string | null;
}
export interface DashboardClientOrderDelivery {
    address: {
        city: string;
        complement: string | null;
        country: string;
        district: string;
        number: string;
        state: string;
        street: string;
        zipCode: string;
    } | null;
    recipient: {
        birthDate: string | null;
        document: string;
        email: string;
        name: string;
        phone: string;
    } | null;
    shippingPrice: number | null;
    taxes: number | null;
}
export interface DashboardClientOrderPaymentAttempt {
    amount: number;
    attempt: number;
    createdAt: Date;
    expiresAt: Date | null;
    method: FinancePaymentMethodEnum;
    reference: string | null;
    status: SettingsGatewayChargeStatusEnum;
}
export interface DashboardClientOrderRefund {
    amount: number;
    createdAt: Date;
    error: string | null;
    origin: FinanceRefundOriginEnum;
    refundedAt: Date | null;
    status: FinanceRefundStatusEnum;
}
export interface DashboardClientOrderPayment {
    amount: number;
    attempts: DashboardClientOrderPaymentAttempt[];
    fee: number | null;
    history: {
        date: Date;
        status: FinancePaymentStatusEnum;
    }[];
    method: FinancePaymentMethodEnum | null;
    paidAt: Date | null;
    refunds: DashboardClientOrderRefund[];
    status: FinancePaymentStatusEnum;
}
export interface DashboardClientOrderDetail {
    _id: string;
    cancelledAt: Date | null;
    cancelledBy: OrderSaleCancelByEnum | null;
    createdAt: Date;
    customer: DashboardClientOrderCustomer | null;
    delivery: DashboardClientOrderDelivery | null;
    items: DashboardClientOrderItem[];
    number: string;
    payment: DashboardClientOrderPayment | null;
    source: OrderSaleSourceEnum;
    status: OrderSaleStatusEnum;
    total: number;
}
