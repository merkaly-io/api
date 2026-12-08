"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SettingsBillingErrorCodeEnum = exports.SETTINGS_BILLING_PAID_PLANS = void 0;
const tenant_enum_1 = require("./tenant.enum");
exports.SETTINGS_BILLING_PAID_PLANS = [
    tenant_enum_1.SettingsBillingPlanEnum.VARIABLE,
];
var SettingsBillingErrorCodeEnum;
(function (SettingsBillingErrorCodeEnum) {
    SettingsBillingErrorCodeEnum["ACCOUNT_REQUIRED"] = "BILLING_ACCOUNT_REQUIRED";
    SettingsBillingErrorCodeEnum["CARD_REQUIRED"] = "BILLING_CARD_REQUIRED";
})(SettingsBillingErrorCodeEnum || (exports.SettingsBillingErrorCodeEnum = SettingsBillingErrorCodeEnum = {}));
//# sourceMappingURL=billing.enum.js.map