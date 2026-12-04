"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrderSaleHistoryEventEnum = exports.OrderSaleCostSourceEnum = exports.OrderFulfillmentActionEnum = exports.OrderBuyerCancellationActionEnum = exports.BUYER_STAGE_GROUPS = exports.OrderBuyerStageEnum = void 0;
const sale_enum_1 = require("./sale.enum");
var OrderBuyerStageEnum;
(function (OrderBuyerStageEnum) {
    OrderBuyerStageEnum["AWAITING_PAYMENT"] = "AWAITING_PAYMENT";
    OrderBuyerStageEnum["RECEIVED"] = "RECEIVED";
    OrderBuyerStageEnum["IN_PREPARATION"] = "IN_PREPARATION";
    OrderBuyerStageEnum["SHIPPED"] = "SHIPPED";
    OrderBuyerStageEnum["DELIVERED"] = "DELIVERED";
    OrderBuyerStageEnum["COMPLETED"] = "COMPLETED";
    OrderBuyerStageEnum["CANCELLED"] = "CANCELLED";
})(OrderBuyerStageEnum || (exports.OrderBuyerStageEnum = OrderBuyerStageEnum = {}));
exports.BUYER_STAGE_GROUPS = {
    [OrderBuyerStageEnum.AWAITING_PAYMENT]: [sale_enum_1.OrderSaleStatusEnum.AWAITING_PAYMENT],
    [OrderBuyerStageEnum.RECEIVED]: [sale_enum_1.OrderSaleStatusEnum.TO_ORDER, sale_enum_1.OrderSaleStatusEnum.TO_PAY, sale_enum_1.OrderSaleStatusEnum.PROVIDER_CANCELLED],
    [OrderBuyerStageEnum.IN_PREPARATION]: [sale_enum_1.OrderSaleStatusEnum.ORDERED],
    [OrderBuyerStageEnum.SHIPPED]: [sale_enum_1.OrderSaleStatusEnum.SHIPPED],
    [OrderBuyerStageEnum.DELIVERED]: [sale_enum_1.OrderSaleStatusEnum.DELIVERED],
    [OrderBuyerStageEnum.COMPLETED]: [sale_enum_1.OrderSaleStatusEnum.COMPLETED],
    [OrderBuyerStageEnum.CANCELLED]: [sale_enum_1.OrderSaleStatusEnum.CANCELLED],
};
var OrderBuyerCancellationActionEnum;
(function (OrderBuyerCancellationActionEnum) {
    OrderBuyerCancellationActionEnum["CANCEL"] = "CANCEL";
    OrderBuyerCancellationActionEnum["REFUND"] = "REFUND";
})(OrderBuyerCancellationActionEnum || (exports.OrderBuyerCancellationActionEnum = OrderBuyerCancellationActionEnum = {}));
var OrderFulfillmentActionEnum;
(function (OrderFulfillmentActionEnum) {
    OrderFulfillmentActionEnum["PROCURE"] = "PROCURE";
    OrderFulfillmentActionEnum["PLACE_PROVIDER_ORDER"] = "PLACE_PROVIDER_ORDER";
    OrderFulfillmentActionEnum["PAY_PROVIDER_ORDER"] = "PAY_PROVIDER_ORDER";
    OrderFulfillmentActionEnum["SYNC_PROVIDER_ORDER"] = "SYNC_PROVIDER_ORDER";
    OrderFulfillmentActionEnum["NONE"] = "NONE";
})(OrderFulfillmentActionEnum || (exports.OrderFulfillmentActionEnum = OrderFulfillmentActionEnum = {}));
var OrderSaleCostSourceEnum;
(function (OrderSaleCostSourceEnum) {
    OrderSaleCostSourceEnum["ESTIMATED"] = "ESTIMATED";
    OrderSaleCostSourceEnum["CONFIRMED"] = "CONFIRMED";
})(OrderSaleCostSourceEnum || (exports.OrderSaleCostSourceEnum = OrderSaleCostSourceEnum = {}));
var OrderSaleHistoryEventEnum;
(function (OrderSaleHistoryEventEnum) {
    OrderSaleHistoryEventEnum["CREATED"] = "CREATED";
    OrderSaleHistoryEventEnum["PAYMENT_CONFIRMED"] = "PAYMENT_CONFIRMED";
    OrderSaleHistoryEventEnum["PAYMENT_CANCELLED"] = "PAYMENT_CANCELLED";
    OrderSaleHistoryEventEnum["PAYMENT_REFUND_PROCESSING"] = "PAYMENT_REFUND_PROCESSING";
    OrderSaleHistoryEventEnum["PAYMENT_REFUND_DENIED"] = "PAYMENT_REFUND_DENIED";
    OrderSaleHistoryEventEnum["PAYMENT_REFUNDED"] = "PAYMENT_REFUNDED";
    OrderSaleHistoryEventEnum["PAYMENT_DISPUTED"] = "PAYMENT_DISPUTED";
    OrderSaleHistoryEventEnum["PAYMENT_CHARGED_BACK"] = "PAYMENT_CHARGED_BACK";
    OrderSaleHistoryEventEnum["PURCHASE_CREATED"] = "PURCHASE_CREATED";
    OrderSaleHistoryEventEnum["PURCHASE_CANCELLED"] = "PURCHASE_CANCELLED";
    OrderSaleHistoryEventEnum["PROVIDER_ORDER_PLACED"] = "PROVIDER_ORDER_PLACED";
    OrderSaleHistoryEventEnum["PROVIDER_ORDER_SYNCED"] = "PROVIDER_ORDER_SYNCED";
    OrderSaleHistoryEventEnum["SHIPMENT_SHIPPED"] = "SHIPMENT_SHIPPED";
    OrderSaleHistoryEventEnum["SHIPMENT_DELIVERED"] = "SHIPMENT_DELIVERED";
    OrderSaleHistoryEventEnum["SALE_CANCELLED"] = "SALE_CANCELLED";
})(OrderSaleHistoryEventEnum || (exports.OrderSaleHistoryEventEnum = OrderSaleHistoryEventEnum = {}));
//# sourceMappingURL=fulfillment.enum.js.map