export declare enum OrderSaleStatusEnum {
    AWAITING_PAYMENT = "AWAITING_PAYMENT",
    TO_ORDER = "TO_ORDER",
    TO_PAY = "TO_PAY",
    ORDERED = "ORDERED",
    PROVIDER_CANCELLED = "PROVIDER_CANCELLED",
    SHIPPED = "SHIPPED",
    DELIVERED = "DELIVERED",
    COMPLETED = "COMPLETED",
    CANCELLED = "CANCELLED"
}
export declare const SALE_OPEN_STATUSES: readonly OrderSaleStatusEnum[];
export declare const SALE_PAID_STATUSES: readonly OrderSaleStatusEnum[];
export declare const SALE_DELIVERED_STATUSES: readonly OrderSaleStatusEnum[];
export declare const SALE_CANCELLABLE_STATUSES: readonly OrderSaleStatusEnum[];
export declare enum OrderSaleCancelByEnum {
    BUYER = "BUYER",
    MERCHANT = "MERCHANT",
    PROVIDER = "PROVIDER",
    EXPIRY = "EXPIRY"
}
export declare const SALE_REFUND_DAYS = 7;
export declare const SALE_REFUND_MS: number;
export declare const WITHDRAWAL_HOLD_DAYS = 7;
export declare const WITHDRAWAL_HOLD_MS: number;
export declare enum OrderSaleSourceEnum {
    CHECKOUT = "CHECKOUT",
    ADMIN = "ADMIN",
    IMPORT = "IMPORT"
}
export declare enum OrderSaleShippingSpeedEnum {
    ECONOMY = "economy",
    STANDARD = "standard",
    EXPRESS = "express"
}
export declare enum OrderCheckoutErrorCodeEnum {
    TOTAL_CHANGED = "CHECKOUT_TOTAL_CHANGED",
    SHIPPING_OPTION_UNAVAILABLE = "CHECKOUT_SHIPPING_OPTION_UNAVAILABLE",
    ITEMS_UNAVAILABLE = "ORDER_ITEMS_UNAVAILABLE"
}
export declare const ORDER_SALE_NUMBER_PREFIX = "SLS";
