import type { FinancePaymentMethodEnum, FinancePaymentStatusEnum } from './payment.enum';
import type { MetaPagination } from "../../query.types";
import type { SettingsGatewayChargeStatusEnum } from "../../settings/gateway.charge.enum";
export type FinancePaymentReportStatus = SettingsGatewayChargeStatusEnum;
export interface FinancePaymentReportTotal {
    amount: number;
    count: number;
}
export interface FinancePaymentReportFailure {
    message: string;
    orgId: string;
    orgName: string;
    summaryMissing?: boolean;
}
export interface FinancePaymentReportStore {
    attemptCount: number;
    expiredCount: number;
    lastPaymentAt: Date | null;
    orgId: string;
    orgName: string;
    paidAmount: number;
    paidCount: number;
}
export interface FinancePaymentReportSummary {
    attempts: Partial<Record<FinancePaymentReportStatus, number>> & {
        total: number;
    };
    failures: FinancePaymentReportFailure[];
    from: Date;
    methods: Partial<Record<FinancePaymentMethodEnum, FinancePaymentReportTotal>>;
    paid: FinancePaymentReportTotal;
    storeCount: number;
    stores: FinancePaymentReportStore[];
    to: Date;
}
export interface FinancePaymentReportItem {
    amount: number;
    attempt: number;
    createdAt: Date;
    method: FinancePaymentMethodEnum;
    orgId: string;
    orgName: string;
    paid: boolean;
    paymentId: string;
    paymentStatus: FinancePaymentStatusEnum;
    reference: string | null;
    saleId: string | null;
    saleNumber: string | null;
    status: FinancePaymentReportStatus;
    syncedAt: Date;
}
export type FinancePaymentReportList = FinancePaymentReportItem[];
export interface FinancePaymentReportListMeta {
    failures: FinancePaymentReportFailure[];
    pagination: MetaPagination;
}
