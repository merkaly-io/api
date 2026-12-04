"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ORDER_SALE_NUMBER_PREFIX = exports.OrderCheckoutErrorCodeEnum = exports.OrderSaleShippingSpeedEnum = exports.OrderSaleSourceEnum = exports.WITHDRAWAL_HOLD_MS = exports.WITHDRAWAL_HOLD_DAYS = exports.SALE_REFUND_MS = exports.SALE_REFUND_DAYS = exports.OrderSaleCancelByEnum = exports.SALE_CANCELLABLE_STATUSES = exports.SALE_DELIVERED_STATUSES = exports.SALE_PAID_STATUSES = exports.SALE_OPEN_STATUSES = exports.OrderSaleStatusEnum = void 0;
var OrderSaleStatusEnum;
(function (OrderSaleStatusEnum) {
    OrderSaleStatusEnum["AWAITING_PAYMENT"] = "AWAITING_PAYMENT";
    OrderSaleStatusEnum["TO_ORDER"] = "TO_ORDER";
    OrderSaleStatusEnum["TO_PAY"] = "TO_PAY";
    OrderSaleStatusEnum["ORDERED"] = "ORDERED";
    OrderSaleStatusEnum["PROVIDER_CANCELLED"] = "PROVIDER_CANCELLED";
    OrderSaleStatusEnum["SHIPPED"] = "SHIPPED";
    OrderSaleStatusEnum["DELIVERED"] = "DELIVERED";
    OrderSaleStatusEnum["COMPLETED"] = "COMPLETED";
    OrderSaleStatusEnum["CANCELLED"] = "CANCELLED";
})(OrderSaleStatusEnum || (exports.OrderSaleStatusEnum = OrderSaleStatusEnum = {}));
exports.SALE_OPEN_STATUSES = [
    OrderSaleStatusEnum.AWAITING_PAYMENT,
    OrderSaleStatusEnum.TO_ORDER,
    OrderSaleStatusEnum.TO_PAY,
    OrderSaleStatusEnum.ORDERED,
    OrderSaleStatusEnum.PROVIDER_CANCELLED,
    OrderSaleStatusEnum.SHIPPED,
];
exports.SALE_PAID_STATUSES = [
    OrderSaleStatusEnum.TO_ORDER,
    OrderSaleStatusEnum.TO_PAY,
    OrderSaleStatusEnum.ORDERED,
    OrderSaleStatusEnum.PROVIDER_CANCELLED,
    OrderSaleStatusEnum.SHIPPED,
    OrderSaleStatusEnum.DELIVERED,
    OrderSaleStatusEnum.COMPLETED,
];
exports.SALE_DELIVERED_STATUSES = [
    OrderSaleStatusEnum.DELIVERED,
    OrderSaleStatusEnum.COMPLETED,
];
exports.SALE_CANCELLABLE_STATUSES = [
    OrderSaleStatusEnum.AWAITING_PAYMENT,
    OrderSaleStatusEnum.TO_ORDER,
    OrderSaleStatusEnum.TO_PAY,
    OrderSaleStatusEnum.ORDERED,
    OrderSaleStatusEnum.PROVIDER_CANCELLED,
];
var OrderSaleCancelByEnum;
(function (OrderSaleCancelByEnum) {
    OrderSaleCancelByEnum["BUYER"] = "BUYER";
    OrderSaleCancelByEnum["MERCHANT"] = "MERCHANT";
    OrderSaleCancelByEnum["PROVIDER"] = "PROVIDER";
    OrderSaleCancelByEnum["EXPIRY"] = "EXPIRY";
})(OrderSaleCancelByEnum || (exports.OrderSaleCancelByEnum = OrderSaleCancelByEnum = {}));
exports.SALE_REFUND_DAYS = 7;
exports.SALE_REFUND_MS = exports.SALE_REFUND_DAYS * 86_400_000;
exports.WITHDRAWAL_HOLD_DAYS = 7;
exports.WITHDRAWAL_HOLD_MS = exports.WITHDRAWAL_HOLD_DAYS * 86_400_000;
var OrderSaleSourceEnum;
(function (OrderSaleSourceEnum) {
    OrderSaleSourceEnum["CHECKOUT"] = "CHECKOUT";
    OrderSaleSourceEnum["ADMIN"] = "ADMIN";
    OrderSaleSourceEnum["IMPORT"] = "IMPORT";
})(OrderSaleSourceEnum || (exports.OrderSaleSourceEnum = OrderSaleSourceEnum = {}));
var OrderSaleShippingSpeedEnum;
(function (OrderSaleShippingSpeedEnum) {
    OrderSaleShippingSpeedEnum["ECONOMY"] = "economy";
    OrderSaleShippingSpeedEnum["STANDARD"] = "standard";
    OrderSaleShippingSpeedEnum["EXPRESS"] = "express";
})(OrderSaleShippingSpeedEnum || (exports.OrderSaleShippingSpeedEnum = OrderSaleShippingSpeedEnum = {}));
var OrderCheckoutErrorCodeEnum;
(function (OrderCheckoutErrorCodeEnum) {
    OrderCheckoutErrorCodeEnum["TOTAL_CHANGED"] = "CHECKOUT_TOTAL_CHANGED";
    OrderCheckoutErrorCodeEnum["SHIPPING_OPTION_UNAVAILABLE"] = "CHECKOUT_SHIPPING_OPTION_UNAVAILABLE";
    OrderCheckoutErrorCodeEnum["ITEMS_UNAVAILABLE"] = "ORDER_ITEMS_UNAVAILABLE";
})(OrderCheckoutErrorCodeEnum || (exports.OrderCheckoutErrorCodeEnum = OrderCheckoutErrorCodeEnum = {}));
exports.ORDER_SALE_NUMBER_PREFIX = 'SLS';
//# sourceMappingURL=sale.enum.js.map