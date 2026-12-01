"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FINANCE_WITHDRAWAL_OPEN_STATUSES = exports.FinanceWithdrawalKindEnum = exports.FinanceWithdrawalStatusEnum = void 0;
var FinanceWithdrawalStatusEnum;
(function (FinanceWithdrawalStatusEnum) {
    FinanceWithdrawalStatusEnum["PENDING"] = "PENDING";
    FinanceWithdrawalStatusEnum["IN_TRANSIT"] = "IN_TRANSIT";
    FinanceWithdrawalStatusEnum["PAID"] = "PAID";
    FinanceWithdrawalStatusEnum["FAILED"] = "FAILED";
    FinanceWithdrawalStatusEnum["CANCELLED"] = "CANCELLED";
})(FinanceWithdrawalStatusEnum || (exports.FinanceWithdrawalStatusEnum = FinanceWithdrawalStatusEnum = {}));
var FinanceWithdrawalKindEnum;
(function (FinanceWithdrawalKindEnum) {
    FinanceWithdrawalKindEnum["WITHDRAWAL"] = "WITHDRAWAL";
})(FinanceWithdrawalKindEnum || (exports.FinanceWithdrawalKindEnum = FinanceWithdrawalKindEnum = {}));
exports.FINANCE_WITHDRAWAL_OPEN_STATUSES = [
    FinanceWithdrawalStatusEnum.PENDING,
    FinanceWithdrawalStatusEnum.IN_TRANSIT,
];
//# sourceMappingURL=withdrawal.enum.js.map