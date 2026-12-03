"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SettingsGatewaySubaccountReadinessEnum = exports.SettingsGatewayRequirementDueEnum = exports.SettingsGatewayFilePurposeEnum = exports.SettingsGatewayHolderTypeEnum = exports.SettingsGatewayAccountStatusEnum = void 0;
var SettingsGatewayAccountStatusEnum;
(function (SettingsGatewayAccountStatusEnum) {
    SettingsGatewayAccountStatusEnum["PENDING"] = "PENDING";
    SettingsGatewayAccountStatusEnum["ACTIVE"] = "ACTIVE";
    SettingsGatewayAccountStatusEnum["RESTRICTED"] = "RESTRICTED";
    SettingsGatewayAccountStatusEnum["REJECTED"] = "REJECTED";
})(SettingsGatewayAccountStatusEnum || (exports.SettingsGatewayAccountStatusEnum = SettingsGatewayAccountStatusEnum = {}));
var SettingsGatewayHolderTypeEnum;
(function (SettingsGatewayHolderTypeEnum) {
    SettingsGatewayHolderTypeEnum["INDIVIDUAL"] = "INDIVIDUAL";
    SettingsGatewayHolderTypeEnum["COMPANY"] = "COMPANY";
})(SettingsGatewayHolderTypeEnum || (exports.SettingsGatewayHolderTypeEnum = SettingsGatewayHolderTypeEnum = {}));
var SettingsGatewayFilePurposeEnum;
(function (SettingsGatewayFilePurposeEnum) {
    SettingsGatewayFilePurposeEnum["IDENTITY_FRONT"] = "IDENTITY_FRONT";
    SettingsGatewayFilePurposeEnum["IDENTITY_BACK"] = "IDENTITY_BACK";
    SettingsGatewayFilePurposeEnum["ADDRESS_PROOF"] = "ADDRESS_PROOF";
    SettingsGatewayFilePurposeEnum["COMPANY_REGISTRATION"] = "COMPANY_REGISTRATION";
})(SettingsGatewayFilePurposeEnum || (exports.SettingsGatewayFilePurposeEnum = SettingsGatewayFilePurposeEnum = {}));
var SettingsGatewayRequirementDueEnum;
(function (SettingsGatewayRequirementDueEnum) {
    SettingsGatewayRequirementDueEnum["NOW"] = "NOW";
    SettingsGatewayRequirementDueEnum["LATER"] = "LATER";
    SettingsGatewayRequirementDueEnum["OVERDUE"] = "OVERDUE";
})(SettingsGatewayRequirementDueEnum || (exports.SettingsGatewayRequirementDueEnum = SettingsGatewayRequirementDueEnum = {}));
var SettingsGatewaySubaccountReadinessEnum;
(function (SettingsGatewaySubaccountReadinessEnum) {
    SettingsGatewaySubaccountReadinessEnum["NOT_CONNECTED"] = "NOT_CONNECTED";
    SettingsGatewaySubaccountReadinessEnum["DISCONNECTED"] = "DISCONNECTED";
    SettingsGatewaySubaccountReadinessEnum["PENDING_DOCUMENTS"] = "PENDING_DOCUMENTS";
    SettingsGatewaySubaccountReadinessEnum["IN_REVIEW"] = "IN_REVIEW";
    SettingsGatewaySubaccountReadinessEnum["REJECTED"] = "REJECTED";
    SettingsGatewaySubaccountReadinessEnum["READY"] = "READY";
})(SettingsGatewaySubaccountReadinessEnum || (exports.SettingsGatewaySubaccountReadinessEnum = SettingsGatewaySubaccountReadinessEnum = {}));
//# sourceMappingURL=gateway.subaccount.enum.js.map