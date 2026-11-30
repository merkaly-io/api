"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FINANCE_CHARGEBACK_OPEN_STATUSES = exports.FinanceChargebackStatusEnum = void 0;
var FinanceChargebackStatusEnum;
(function (FinanceChargebackStatusEnum) {
    FinanceChargebackStatusEnum["OPEN"] = "OPEN";
    FinanceChargebackStatusEnum["UNDER_REVIEW"] = "UNDER_REVIEW";
    FinanceChargebackStatusEnum["WON"] = "WON";
    FinanceChargebackStatusEnum["LOST"] = "LOST";
})(FinanceChargebackStatusEnum || (exports.FinanceChargebackStatusEnum = FinanceChargebackStatusEnum = {}));
exports.FINANCE_CHARGEBACK_OPEN_STATUSES = [
    FinanceChargebackStatusEnum.OPEN,
    FinanceChargebackStatusEnum.UNDER_REVIEW,
];
//# sourceMappingURL=chargeback.enum.js.map