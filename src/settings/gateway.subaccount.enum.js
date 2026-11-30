"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SettingsGatewaySubaccountReadinessEnum = exports.SettingsGatewaySubaccountTypeEnum = exports.SettingsGatewayRequirementDueEnum = exports.SettingsGatewayAccountStatusEnum = void 0;
var SettingsGatewayAccountStatusEnum;
(function (SettingsGatewayAccountStatusEnum) {
    SettingsGatewayAccountStatusEnum["PENDING"] = "PENDING";
    SettingsGatewayAccountStatusEnum["ACTIVE"] = "ACTIVE";
    SettingsGatewayAccountStatusEnum["RESTRICTED"] = "RESTRICTED";
    SettingsGatewayAccountStatusEnum["REJECTED"] = "REJECTED";
})(SettingsGatewayAccountStatusEnum || (exports.SettingsGatewayAccountStatusEnum = SettingsGatewayAccountStatusEnum = {}));
var SettingsGatewayRequirementDueEnum;
(function (SettingsGatewayRequirementDueEnum) {
    SettingsGatewayRequirementDueEnum["NOW"] = "NOW";
    SettingsGatewayRequirementDueEnum["LATER"] = "LATER";
    SettingsGatewayRequirementDueEnum["OVERDUE"] = "OVERDUE";
})(SettingsGatewayRequirementDueEnum || (exports.SettingsGatewayRequirementDueEnum = SettingsGatewayRequirementDueEnum = {}));
var SettingsGatewaySubaccountTypeEnum;
(function (SettingsGatewaySubaccountTypeEnum) {
    SettingsGatewaySubaccountTypeEnum["INDIVIDUAL"] = "INDIVIDUAL";
    SettingsGatewaySubaccountTypeEnum["COMPANY"] = "COMPANY";
})(SettingsGatewaySubaccountTypeEnum || (exports.SettingsGatewaySubaccountTypeEnum = SettingsGatewaySubaccountTypeEnum = {}));
var SettingsGatewaySubaccountReadinessEnum;
(function (SettingsGatewaySubaccountReadinessEnum) {
    SettingsGatewaySubaccountReadinessEnum["NOT_CONNECTED"] = "NOT_CONNECTED";
    SettingsGatewaySubaccountReadinessEnum["PENDING_DOCUMENTS"] = "PENDING_DOCUMENTS";
    SettingsGatewaySubaccountReadinessEnum["IN_REVIEW"] = "IN_REVIEW";
    SettingsGatewaySubaccountReadinessEnum["REJECTED"] = "REJECTED";
    SettingsGatewaySubaccountReadinessEnum["READY"] = "READY";
})(SettingsGatewaySubaccountReadinessEnum || (exports.SettingsGatewaySubaccountReadinessEnum = SettingsGatewaySubaccountReadinessEnum = {}));
//# sourceMappingURL=gateway.subaccount.enum.js.map