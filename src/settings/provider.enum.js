"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SettingsProviderReadinessEnum = exports.SettingsProviderErrorCodeEnum = exports.SettingsProviderEnum = void 0;
var SettingsProviderEnum;
(function (SettingsProviderEnum) {
    SettingsProviderEnum["ALIEXPRESS"] = "aliexpress";
})(SettingsProviderEnum || (exports.SettingsProviderEnum = SettingsProviderEnum = {}));
var SettingsProviderErrorCodeEnum;
(function (SettingsProviderErrorCodeEnum) {
    SettingsProviderErrorCodeEnum["ACCESS_DENIED"] = "SUPPLIER_ACCESS_DENIED";
    SettingsProviderErrorCodeEnum["CONNECTION_EXPIRED"] = "SUPPLIER_CONNECTION_EXPIRED";
    SettingsProviderErrorCodeEnum["CONNECTION_REQUIRED"] = "SUPPLIER_CONNECTION_REQUIRED";
    SettingsProviderErrorCodeEnum["RECIPIENT_DOCUMENT_INVALID"] = "SUPPLIER_RECIPIENT_DOCUMENT_INVALID";
    SettingsProviderErrorCodeEnum["REQUEST_REJECTED"] = "SUPPLIER_REQUEST_REJECTED";
    SettingsProviderErrorCodeEnum["UNAVAILABLE"] = "SUPPLIER_UNAVAILABLE";
})(SettingsProviderErrorCodeEnum || (exports.SettingsProviderErrorCodeEnum = SettingsProviderErrorCodeEnum = {}));
var SettingsProviderReadinessEnum;
(function (SettingsProviderReadinessEnum) {
    SettingsProviderReadinessEnum["NOT_CONNECTED"] = "NOT_CONNECTED";
    SettingsProviderReadinessEnum["EXPIRED"] = "EXPIRED";
    SettingsProviderReadinessEnum["READY"] = "READY";
})(SettingsProviderReadinessEnum || (exports.SettingsProviderReadinessEnum = SettingsProviderReadinessEnum = {}));
//# sourceMappingURL=provider.enum.js.map