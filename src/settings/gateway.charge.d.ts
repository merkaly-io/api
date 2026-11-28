import { FinancePaymentMethodEnum } from "../finance/payment/payment.enum";
import type { SettingsGatewayChargeStatusEnum } from './gateway.charge.enum';
import type { SettingsGatewayEnum } from './gateway.enum';
export declare const SETTINGS_GATEWAY_STORE_METHODS: readonly [FinancePaymentMethodEnum.PIX];
export type SettingsGatewayStoreMethod = (typeof SETTINGS_GATEWAY_STORE_METHODS)[number];
export interface SettingsGatewayStoreConfig {
    fees: Partial<Record<SettingsGatewayStoreMethod, number>>;
    methods: SettingsGatewayStoreMethod[];
    provider: SettingsGatewayEnum | null;
}
export interface SettingsGatewayCharge {
    amount: number;
    attempt: number;
    expiresAt: Date | null;
    method: SettingsGatewayStoreMethod;
    paid: boolean;
    qrCode: string | null;
    qrImage: string | null;
    status: SettingsGatewayChargeStatusEnum;
    statusDetail: string | null;
}
