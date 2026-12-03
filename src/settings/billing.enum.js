"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SettingsBillingErrorCodeEnum = exports.SETTINGS_BILLING_PAID_PLANS = exports.SettingsBillingPlanEnum = void 0;
var SettingsBillingPlanEnum;
(function (SettingsBillingPlanEnum) {
    SettingsBillingPlanEnum["FREE"] = "FREE";
    SettingsBillingPlanEnum["VARIABLE"] = "VARIABLE";
})(SettingsBillingPlanEnum || (exports.SettingsBillingPlanEnum = SettingsBillingPlanEnum = {}));
exports.SETTINGS_BILLING_PAID_PLANS = [
    SettingsBillingPlanEnum.VARIABLE,
];
var SettingsBillingErrorCodeEnum;
(function (SettingsBillingErrorCodeEnum) {
    SettingsBillingErrorCodeEnum["ACCOUNT_REQUIRED"] = "BILLING_ACCOUNT_REQUIRED";
    SettingsBillingErrorCodeEnum["CARD_REQUIRED"] = "BILLING_CARD_REQUIRED";
})(SettingsBillingErrorCodeEnum || (exports.SettingsBillingErrorCodeEnum = SettingsBillingErrorCodeEnum = {}));
//# sourceMappingURL=billing.enum.js.map