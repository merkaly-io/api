"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SettingsProviderAccountStatusEnum = exports.SettingsProviderErrorCodeEnum = exports.SettingsProviderEnum = void 0;
var SettingsProviderEnum;
(function (SettingsProviderEnum) {
    SettingsProviderEnum["ALIEXPRESS"] = "aliexpress";
})(SettingsProviderEnum || (exports.SettingsProviderEnum = SettingsProviderEnum = {}));
var SettingsProviderErrorCodeEnum;
(function (SettingsProviderErrorCodeEnum) {
    SettingsProviderErrorCodeEnum["ACCESS_DENIED"] = "PROVIDER_ACCESS_DENIED";
    SettingsProviderErrorCodeEnum["CONNECTION_EXPIRED"] = "PROVIDER_CONNECTION_EXPIRED";
    SettingsProviderErrorCodeEnum["CONNECTION_REQUIRED"] = "PROVIDER_CONNECTION_REQUIRED";
    SettingsProviderErrorCodeEnum["NO_ACTIVE_ACCOUNT"] = "PROVIDER_NO_ACTIVE_ACCOUNT";
    SettingsProviderErrorCodeEnum["NO_DELIVERY"] = "PROVIDER_NO_DELIVERY";
    SettingsProviderErrorCodeEnum["RECIPIENT_DOCUMENT_INVALID"] = "PROVIDER_RECIPIENT_DOCUMENT_INVALID";
    SettingsProviderErrorCodeEnum["REQUEST_REJECTED"] = "PROVIDER_REQUEST_REJECTED";
    SettingsProviderErrorCodeEnum["UNAVAILABLE"] = "PROVIDER_UNAVAILABLE";
})(SettingsProviderErrorCodeEnum || (exports.SettingsProviderErrorCodeEnum = SettingsProviderErrorCodeEnum = {}));
var SettingsProviderAccountStatusEnum;
(function (SettingsProviderAccountStatusEnum) {
    SettingsProviderAccountStatusEnum["ACTIVE"] = "ACTIVE";
    SettingsProviderAccountStatusEnum["BLOCKED"] = "BLOCKED";
    SettingsProviderAccountStatusEnum["DISCONNECTED"] = "DISCONNECTED";
})(SettingsProviderAccountStatusEnum || (exports.SettingsProviderAccountStatusEnum = SettingsProviderAccountStatusEnum = {}));
//# sourceMappingURL=provider.enum.js.map