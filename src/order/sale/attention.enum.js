"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SALE_SHIPMENT_DELAY_DAYS = exports.SALE_ACTIONABLE_ATTENTIONS = exports.OrderSaleAttentionEnum = void 0;
var OrderSaleAttentionEnum;
(function (OrderSaleAttentionEnum) {
    OrderSaleAttentionEnum["PAYMENT_AMOUNT_MISMATCH"] = "PAYMENT_AMOUNT_MISMATCH";
    OrderSaleAttentionEnum["PAYMENT_DISPUTED"] = "PAYMENT_DISPUTED";
    OrderSaleAttentionEnum["REFUND_DENIED"] = "REFUND_DENIED";
    OrderSaleAttentionEnum["REFUND_PENDING"] = "REFUND_PENDING";
    OrderSaleAttentionEnum["CHARGED_BACK_WITH_PROVIDER_ORDER"] = "CHARGED_BACK_WITH_PROVIDER_ORDER";
    OrderSaleAttentionEnum["REFUNDED_OUTSIDE_WITH_PROVIDER_ORDER"] = "REFUNDED_OUTSIDE_WITH_PROVIDER_ORDER";
    OrderSaleAttentionEnum["PROVIDER_PAID_AFTER_CANCEL"] = "PROVIDER_PAID_AFTER_CANCEL";
    OrderSaleAttentionEnum["SHIPPING_OPTION_UNAVAILABLE"] = "SHIPPING_OPTION_UNAVAILABLE";
    OrderSaleAttentionEnum["PROVIDER_ORDER_FAILED"] = "PROVIDER_ORDER_FAILED";
    OrderSaleAttentionEnum["PROVIDER_PAYMENT_PENDING"] = "PROVIDER_PAYMENT_PENDING";
    OrderSaleAttentionEnum["SHIPMENT_EXCEPTION"] = "SHIPMENT_EXCEPTION";
    OrderSaleAttentionEnum["PROVIDER_CANCELLED"] = "PROVIDER_CANCELLED";
    OrderSaleAttentionEnum["AUTO_PROCUREMENT_FAILED"] = "AUTO_PROCUREMENT_FAILED";
    OrderSaleAttentionEnum["TO_ORDER"] = "TO_ORDER";
    OrderSaleAttentionEnum["SHIPMENT_DELAYED"] = "SHIPMENT_DELAYED";
    OrderSaleAttentionEnum["PARTIAL_REFUND_OUTSIDE"] = "PARTIAL_REFUND_OUTSIDE";
    OrderSaleAttentionEnum["PAID_AFTER_CANCEL_REFUNDED"] = "PAID_AFTER_CANCEL_REFUNDED";
})(OrderSaleAttentionEnum || (exports.OrderSaleAttentionEnum = OrderSaleAttentionEnum = {}));
exports.SALE_ACTIONABLE_ATTENTIONS = [
    OrderSaleAttentionEnum.PAYMENT_AMOUNT_MISMATCH,
    OrderSaleAttentionEnum.PAYMENT_DISPUTED,
    OrderSaleAttentionEnum.REFUND_DENIED,
    OrderSaleAttentionEnum.REFUND_PENDING,
    OrderSaleAttentionEnum.CHARGED_BACK_WITH_PROVIDER_ORDER,
    OrderSaleAttentionEnum.REFUNDED_OUTSIDE_WITH_PROVIDER_ORDER,
    OrderSaleAttentionEnum.PROVIDER_PAID_AFTER_CANCEL,
    OrderSaleAttentionEnum.SHIPPING_OPTION_UNAVAILABLE,
    OrderSaleAttentionEnum.PROVIDER_ORDER_FAILED,
    OrderSaleAttentionEnum.SHIPMENT_EXCEPTION,
    OrderSaleAttentionEnum.PROVIDER_CANCELLED,
    OrderSaleAttentionEnum.AUTO_PROCUREMENT_FAILED,
    OrderSaleAttentionEnum.TO_ORDER,
];
exports.SALE_SHIPMENT_DELAY_DAYS = 7;
//# sourceMappingURL=attention.enum.js.map