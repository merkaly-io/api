import type { DashboardStoreAccount } from '../account/account';
import type { DashboardAlertCodeEnum, DashboardAlertSeverityEnum } from './alert.enum';
export interface DashboardAlertAccountData {
    account: DashboardStoreAccount;
}
export interface DashboardAlertPaymentData {
    amount: number;
    paymentId: string;
    saleId: string | null;
    saleNumber: string | null;
}
export interface DashboardAlertSplitData extends DashboardAlertPaymentData {
    reason: string;
}
export interface DashboardAlertDebtData {
    amount: number;
    count: number;
}
interface DashboardAlertBase<C extends DashboardAlertCodeEnum, D> {
    code: C;
    createdAt: Date;
    data: D;
    id: string;
    orgId: string;
    orgName: string;
    severity: DashboardAlertSeverityEnum;
}
type DashboardAlertOf<C extends DashboardAlertCodeEnum, D> = C extends DashboardAlertCodeEnum ? DashboardAlertBase<C, D> : never;
type AccountCode = DashboardAlertCodeEnum.PROVIDER_ACCOUNT_BLOCKED | DashboardAlertCodeEnum.PROVIDER_ACCOUNT_EXPIRED | DashboardAlertCodeEnum.PROVIDER_ACCOUNT_PENDING | DashboardAlertCodeEnum.PAYMENT_ACCOUNT_BLOCKED | DashboardAlertCodeEnum.PAYMENT_ACCOUNT_PENDING;
type PaymentCode = DashboardAlertCodeEnum.PAYMENT_DISPUTED | DashboardAlertCodeEnum.REFUND_PENDING;
export type DashboardAlert = DashboardAlertOf<AccountCode, DashboardAlertAccountData> | DashboardAlertOf<PaymentCode, DashboardAlertPaymentData> | DashboardAlertBase<DashboardAlertCodeEnum.PAYMENT_SPLIT_NOT_APPLIED, DashboardAlertSplitData> | DashboardAlertBase<DashboardAlertCodeEnum.STORE_DEBT, DashboardAlertDebtData>;
export interface DashboardAlertList {
    counts: Record<DashboardAlertSeverityEnum, number>;
    items: DashboardAlert[];
}
export {};
