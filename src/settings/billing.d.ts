import type { SettingsGatewayCard, SettingsGatewayInvoiceStatus, SettingsGatewaySubscriptionStatus } from './gateway';
import type { SettingsBillingPlanEnum } from './billing.enum';
export type SettingsBillingCard = SettingsGatewayCard;
export interface SettingsBillingSubscription {
    id: string;
    plan: SettingsBillingPlanEnum;
    status: SettingsGatewaySubscriptionStatus;
    currentPeriodStart: Date | null;
    currentPeriodEnd: Date | null;
    cancelledAt: Date | null;
    syncedAt: Date;
}
export interface SettingsBillingUsage {
    periodStart: Date;
    periodEnd: Date;
    units: number;
    unitAmount: number;
    amount: number;
    recorded: number;
}
export interface SettingsBillingOrderLimit {
    used: number;
    limit: number;
    reached: boolean;
}
export type SettingsBillingFailure = 'usage';
export interface SettingsBillingOverview {
    plan: SettingsBillingPlanEnum;
    subscription: SettingsBillingSubscription | null;
    card: SettingsBillingCard | null;
    usage: SettingsBillingUsage | null;
    orders: SettingsBillingOrderLimit | null;
    serviceFee: number;
    failures: SettingsBillingFailure[];
}
export interface SettingsBillingSetupIntent {
    token: string;
    publishableKey: string | null;
}
export interface SettingsBillingInvoice {
    id: string;
    subscription: string | null;
    number: string | null;
    status: SettingsGatewayInvoiceStatus;
    amount: number;
    paid: number;
    periodStart: Date | null;
    periodEnd: Date | null;
    paidAt: Date | null;
    url: string | null;
    syncedAt: Date;
}
export interface SettingsBillingPlanReadiness {
    plan: SettingsBillingPlanEnum;
    orders: SettingsBillingOrderLimit | null;
    paymentFailed: boolean;
}
