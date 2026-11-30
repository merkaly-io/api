import type { OrderSaleAttentionEnum } from "../../order/sale/attention.enum";
import type { OrderSaleCancelByEnum, OrderSaleStatusEnum } from "../../order/sale/sale.enum";
import type { OrderSaleAttentionSummary } from "../../order/sale/attention";
import type { SettingsGatewaySubaccountBalance, SettingsGatewaySubaccountStatus } from "../../settings/gateway.subaccount";
import type { SettingsProviderConnectionStatus } from "../../settings/provider.connection";
export interface DashboardHomeDay {
    date: string;
    orders: number;
    revenue: number;
    profit: number;
    paid: DashboardHomeDayPaid;
}
export interface DashboardHomeDayPaid {
    orders: number;
    profit: number;
}
export interface DashboardHomePeriodTotals {
    orders: number;
    delivered: number;
    revenue: number;
    profit: number;
}
export interface DashboardHomeTopProduct {
    product: string;
    name: string;
    image: string | null;
    units: number;
    revenue: number;
}
export interface DashboardHomeInProgress {
    orders: number;
    profit: number;
}
export interface DashboardHomePeriod {
    days: number;
    from: Date;
    to: Date;
    orders: number;
    delivered: number;
    revenue: number;
    profit: number;
    margin: number | null;
    withoutCost: number;
    inProgress: DashboardHomeInProgress;
    series: DashboardHomeDay[];
    previous: DashboardHomePeriodTotals;
    top: DashboardHomeTopProduct[];
}
export interface DashboardHomeSale {
    _id: string;
    number: string;
    createdAt: Date;
    customer: string | null;
    total: number;
    profit: number | null;
    status: OrderSaleStatusEnum;
    cancelledBy: OrderSaleCancelByEnum | null;
    attention: OrderSaleAttentionEnum | null;
}
export interface DashboardHomeIntegrations {
    provider: SettingsProviderConnectionStatus | null;
    payment: SettingsGatewaySubaccountStatus | null;
    balance: SettingsGatewaySubaccountBalance | null;
    failures: ('provider' | 'payment' | 'balance')[];
}
export interface DashboardHomeOnboarding {
    products: number;
    sales: number;
}
export interface DashboardHome {
    attention: OrderSaleAttentionSummary;
    recent: DashboardHomeSale[];
    integrations: DashboardHomeIntegrations;
    onboarding: DashboardHomeOnboarding;
}
