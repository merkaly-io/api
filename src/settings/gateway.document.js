"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DEFAULT_SETTINGS_GATEWAY_METHODS = exports.DEFAULT_SETTINGS_GATEWAY = void 0;
const payment_enum_1 = require("../finance/payment/payment.enum");
const gateway_enum_1 = require("./gateway.enum");
exports.DEFAULT_SETTINGS_GATEWAY = gateway_enum_1.SettingsGatewayEnum.ASAAS;
exports.DEFAULT_SETTINGS_GATEWAY_METHODS = [
    payment_enum_1.FinancePaymentMethodEnum.PIX,
];
//# sourceMappingURL=gateway.document.js.map