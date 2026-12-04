import { FinancePaymentMethodEnum } from "../finance/payment/payment.enum";
import type { SettingsGatewayChargeStatusEnum } from './gateway.charge.enum';
export declare const SETTINGS_GATEWAY_STORE_METHODS: readonly [FinancePaymentMethodEnum.CARD, FinancePaymentMethodEnum.BOLETO, FinancePaymentMethodEnum.PIX];
export type SettingsGatewayStoreMethod = (typeof SETTINGS_GATEWAY_STORE_METHODS)[number];
export interface SettingsGatewayStoreConfig {
    methods: SettingsGatewayStoreMethod[];
    account: string | null;
    publishableKey: string | null;
}
export interface SettingsGatewayChargeConfirmation {
    token: string;
}
export interface SettingsGatewayChargeVoucher {
    url: string;
    code: string;
}
export interface SettingsGatewayCharge {
    amount: number;
    attempt: number;
    expiresAt: Date | null;
    method: SettingsGatewayStoreMethod;
    paid: boolean;
    confirmation: SettingsGatewayChargeConfirmation | null;
    voucher: SettingsGatewayChargeVoucher | null;
    status: SettingsGatewayChargeStatusEnum;
}
