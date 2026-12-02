import type { FinancePaymentReportFailure, FinancePaymentReportTotal } from './report';
export interface FinanceOverviewBilled extends FinancePaymentReportTotal {
    previousAmount: number | null;
}
export type FinanceOverviewMerkaly = FinancePaymentReportTotal;
export interface FinanceOverviewIncoming {
    amount: number;
    debts: FinancePaymentReportTotal;
    pending: number;
}
export interface FinanceOverviewToPay extends FinancePaymentReportTotal {
    nextExpiryAt: Date | null;
}
export interface FinanceOverviewRisk extends FinancePaymentReportTotal {
    disputes: FinancePaymentReportTotal;
    refunds: FinancePaymentReportTotal;
}
export interface FinanceOverviewReport {
    billed: FinanceOverviewBilled;
    failures: FinancePaymentReportFailure[];
    from: Date;
    incoming: FinanceOverviewIncoming;
    merkaly: FinanceOverviewMerkaly;
    risk: FinanceOverviewRisk;
    to: Date;
    toPay: FinanceOverviewToPay;
}
