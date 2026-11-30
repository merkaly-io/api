"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FinanceDebtStatusEnum = exports.FinanceDebtReasonEnum = void 0;
var FinanceDebtReasonEnum;
(function (FinanceDebtReasonEnum) {
    FinanceDebtReasonEnum["RELEASE_UNRECOVERED"] = "RELEASE_UNRECOVERED";
    FinanceDebtReasonEnum["REFUND_FEE"] = "REFUND_FEE";
    FinanceDebtReasonEnum["PROVIDER_COST"] = "PROVIDER_COST";
    FinanceDebtReasonEnum["DISPUTE_LOST"] = "DISPUTE_LOST";
})(FinanceDebtReasonEnum || (exports.FinanceDebtReasonEnum = FinanceDebtReasonEnum = {}));
var FinanceDebtStatusEnum;
(function (FinanceDebtStatusEnum) {
    FinanceDebtStatusEnum["OPEN"] = "OPEN";
    FinanceDebtStatusEnum["SETTLED"] = "SETTLED";
    FinanceDebtStatusEnum["CANCELLED"] = "CANCELLED";
})(FinanceDebtStatusEnum || (exports.FinanceDebtStatusEnum = FinanceDebtStatusEnum = {}));
//# sourceMappingURL=debt.enum.js.map