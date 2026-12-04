"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FINANCE_REFUND_OPEN_STATUSES = exports.FinanceRefundStatusEnum = exports.FinanceRefundOriginEnum = void 0;
var FinanceRefundOriginEnum;
(function (FinanceRefundOriginEnum) {
    FinanceRefundOriginEnum["MERKALY"] = "MERKALY";
    FinanceRefundOriginEnum["AUTOMATIC"] = "AUTOMATIC";
    FinanceRefundOriginEnum["PURCHASE"] = "PURCHASE";
    FinanceRefundOriginEnum["EXTERNAL"] = "EXTERNAL";
})(FinanceRefundOriginEnum || (exports.FinanceRefundOriginEnum = FinanceRefundOriginEnum = {}));
var FinanceRefundStatusEnum;
(function (FinanceRefundStatusEnum) {
    FinanceRefundStatusEnum["PENDING"] = "PENDING";
    FinanceRefundStatusEnum["DENIED"] = "DENIED";
    FinanceRefundStatusEnum["PROCESSING"] = "PROCESSING";
    FinanceRefundStatusEnum["DONE"] = "DONE";
    FinanceRefundStatusEnum["MANUAL"] = "MANUAL";
})(FinanceRefundStatusEnum || (exports.FinanceRefundStatusEnum = FinanceRefundStatusEnum = {}));
exports.FINANCE_REFUND_OPEN_STATUSES = [
    FinanceRefundStatusEnum.PENDING,
    FinanceRefundStatusEnum.DENIED,
    FinanceRefundStatusEnum.PROCESSING,
];
//# sourceMappingURL=refund.enum.js.map