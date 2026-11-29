"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DashboardStoreAccountErrorCodeEnum = exports.DashboardStoreAccountStepEnum = exports.DashboardStoreAccountStatusEnum = exports.DashboardStoreAccountServiceEnum = exports.DashboardStoreAccountKindEnum = void 0;
var DashboardStoreAccountKindEnum;
(function (DashboardStoreAccountKindEnum) {
    DashboardStoreAccountKindEnum["GATEWAY"] = "GATEWAY";
    DashboardStoreAccountKindEnum["PROVIDER"] = "PROVIDER";
})(DashboardStoreAccountKindEnum || (exports.DashboardStoreAccountKindEnum = DashboardStoreAccountKindEnum = {}));
var DashboardStoreAccountServiceEnum;
(function (DashboardStoreAccountServiceEnum) {
    DashboardStoreAccountServiceEnum["ALIEXPRESS"] = "aliexpress";
    DashboardStoreAccountServiceEnum["ASAAS"] = "asaas";
})(DashboardStoreAccountServiceEnum || (exports.DashboardStoreAccountServiceEnum = DashboardStoreAccountServiceEnum = {}));
var DashboardStoreAccountStatusEnum;
(function (DashboardStoreAccountStatusEnum) {
    DashboardStoreAccountStatusEnum["NOT_CONNECTED"] = "NOT_CONNECTED";
    DashboardStoreAccountStatusEnum["PENDING"] = "PENDING";
    DashboardStoreAccountStatusEnum["CONNECTED"] = "CONNECTED";
    DashboardStoreAccountStatusEnum["EXPIRED"] = "EXPIRED";
    DashboardStoreAccountStatusEnum["BLOCKED"] = "BLOCKED";
})(DashboardStoreAccountStatusEnum || (exports.DashboardStoreAccountStatusEnum = DashboardStoreAccountStatusEnum = {}));
var DashboardStoreAccountStepEnum;
(function (DashboardStoreAccountStepEnum) {
    DashboardStoreAccountStepEnum["ACCOUNT_CREATION"] = "ACCOUNT_CREATION";
    DashboardStoreAccountStepEnum["ACCOUNT_VERIFICATION"] = "ACCOUNT_VERIFICATION";
    DashboardStoreAccountStepEnum["TERMS_ACCEPTANCE"] = "TERMS_ACCEPTANCE";
    DashboardStoreAccountStepEnum["CONNECTION"] = "CONNECTION";
    DashboardStoreAccountStepEnum["DOCUMENTS_SUBMISSION"] = "DOCUMENTS_SUBMISSION";
    DashboardStoreAccountStepEnum["DOCUMENTS_REVIEW"] = "DOCUMENTS_REVIEW";
})(DashboardStoreAccountStepEnum || (exports.DashboardStoreAccountStepEnum = DashboardStoreAccountStepEnum = {}));
var DashboardStoreAccountErrorCodeEnum;
(function (DashboardStoreAccountErrorCodeEnum) {
    DashboardStoreAccountErrorCodeEnum["ACCOUNT_UNUSABLE"] = "ACCOUNT_UNUSABLE";
    DashboardStoreAccountErrorCodeEnum["CREDENTIALS_MISSING"] = "CREDENTIALS_MISSING";
    DashboardStoreAccountErrorCodeEnum["ACCOUNT_REJECTED"] = "ACCOUNT_REJECTED";
})(DashboardStoreAccountErrorCodeEnum || (exports.DashboardStoreAccountErrorCodeEnum = DashboardStoreAccountErrorCodeEnum = {}));
//# sourceMappingURL=account.enum.js.map