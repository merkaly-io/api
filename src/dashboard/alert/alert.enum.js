"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DashboardAlertCodeEnum = exports.DashboardAlertSeverityEnum = void 0;
var DashboardAlertSeverityEnum;
(function (DashboardAlertSeverityEnum) {
    DashboardAlertSeverityEnum["CRITICAL"] = "CRITICAL";
    DashboardAlertSeverityEnum["WARNING"] = "WARNING";
    DashboardAlertSeverityEnum["INFO"] = "INFO";
})(DashboardAlertSeverityEnum || (exports.DashboardAlertSeverityEnum = DashboardAlertSeverityEnum = {}));
var DashboardAlertCodeEnum;
(function (DashboardAlertCodeEnum) {
    DashboardAlertCodeEnum["PAYMENT_ACCOUNT_BLOCKED"] = "PAYMENT_ACCOUNT_BLOCKED";
    DashboardAlertCodeEnum["PAYMENT_ACCOUNT_PENDING"] = "PAYMENT_ACCOUNT_PENDING";
    DashboardAlertCodeEnum["PAYMENT_SPLIT_NOT_APPLIED"] = "PAYMENT_SPLIT_NOT_APPLIED";
    DashboardAlertCodeEnum["PAYMENT_DISPUTED"] = "PAYMENT_DISPUTED";
    DashboardAlertCodeEnum["REFUND_PENDING"] = "REFUND_PENDING";
    DashboardAlertCodeEnum["STORE_DEBT"] = "STORE_DEBT";
})(DashboardAlertCodeEnum || (exports.DashboardAlertCodeEnum = DashboardAlertCodeEnum = {}));
//# sourceMappingURL=alert.enum.js.map