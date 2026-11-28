"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DashboardProviderStepEnum = exports.DashboardProviderStatusEnum = exports.DashboardProviderKindEnum = exports.DashboardProviderEnum = void 0;
var DashboardProviderEnum;
(function (DashboardProviderEnum) {
    DashboardProviderEnum["ALIEXPRESS"] = "aliexpress";
    DashboardProviderEnum["ASAAS"] = "asaas";
})(DashboardProviderEnum || (exports.DashboardProviderEnum = DashboardProviderEnum = {}));
var DashboardProviderKindEnum;
(function (DashboardProviderKindEnum) {
    DashboardProviderKindEnum["PAYMENT"] = "PAYMENT";
    DashboardProviderKindEnum["SUPPLIER"] = "SUPPLIER";
})(DashboardProviderKindEnum || (exports.DashboardProviderKindEnum = DashboardProviderKindEnum = {}));
var DashboardProviderStatusEnum;
(function (DashboardProviderStatusEnum) {
    DashboardProviderStatusEnum["NOT_CONNECTED"] = "NOT_CONNECTED";
    DashboardProviderStatusEnum["PENDING"] = "PENDING";
    DashboardProviderStatusEnum["CONNECTED"] = "CONNECTED";
    DashboardProviderStatusEnum["EXPIRED"] = "EXPIRED";
    DashboardProviderStatusEnum["BLOCKED"] = "BLOCKED";
})(DashboardProviderStatusEnum || (exports.DashboardProviderStatusEnum = DashboardProviderStatusEnum = {}));
var DashboardProviderStepEnum;
(function (DashboardProviderStepEnum) {
    DashboardProviderStepEnum["ACCOUNT_CREATION"] = "ACCOUNT_CREATION";
    DashboardProviderStepEnum["ACCOUNT_VERIFICATION"] = "ACCOUNT_VERIFICATION";
    DashboardProviderStepEnum["TERMS_ACCEPTANCE"] = "TERMS_ACCEPTANCE";
    DashboardProviderStepEnum["CONNECTION"] = "CONNECTION";
    DashboardProviderStepEnum["DOCUMENTS_SUBMISSION"] = "DOCUMENTS_SUBMISSION";
    DashboardProviderStepEnum["DOCUMENTS_REVIEW"] = "DOCUMENTS_REVIEW";
})(DashboardProviderStepEnum || (exports.DashboardProviderStepEnum = DashboardProviderStepEnum = {}));
//# sourceMappingURL=provider.enum.js.map