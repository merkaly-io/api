export declare enum FinanceRefundOriginEnum {
    MERKALY = "MERKALY",
    AUTOMATIC = "AUTOMATIC",
    PURCHASE = "PURCHASE",
    EXTERNAL = "EXTERNAL"
}
export declare enum FinanceRefundStatusEnum {
    PENDING = "PENDING",
    DENIED = "DENIED",
    PROCESSING = "PROCESSING",
    DONE = "DONE",
    MANUAL = "MANUAL"
}
export declare const FINANCE_REFUND_OPEN_STATUSES: readonly FinanceRefundStatusEnum[];
