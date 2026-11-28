import type { OrderSaleAttentionEnum } from "../../order/sale/attention.enum";
import type { OrderSaleStatusEnum } from "../../order/sale/sale.enum";
import type { OrderSaleAttentionSummary } from "../../order/sale/attention";
import type { SettingsGatewaySubaccountBalance, SettingsGatewaySubaccountStatus } from "../../settings/gateway.subaccount";
import type { SettingsProviderConnectionStatus } from "../../settings/provider.connection";
export interface DashboardHomeDay {
    date: string;
    orders: number;
    revenue: number;
    profit: number;
}
export interface DashboardHomePeriodTotals {
    orders: number;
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
export interface DashboardHomePeriod {
    days: number;
    from: Date;
    to: Date;
    orders: number;
    revenue: number;
    profit: number;
    margin: number | null;
    withoutCost: number;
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
    attention: OrderSaleAttentionEnum | null;
}
export interface DashboardHomeIntegrations {
    supplier: SettingsProviderConnectionStatus | null;
    payment: SettingsGatewaySubaccountStatus | null;
    balance: SettingsGatewaySubaccountBalance | null;
    failures: ('supplier' | 'payment' | 'balance')[];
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
