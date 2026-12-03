import type { OrderSaleShippingSpeedEnum } from './sale.enum';
import type { SettingsGatewayCharge, SettingsGatewayStoreMethod } from '../../settings/gateway.charge';
export interface CheckoutQuoteDays {
    max?: number;
    min?: number;
}
export type CheckoutQuoteShippingSpeed = OrderSaleShippingSpeedEnum;
export interface CheckoutQuoteShipping {
    available: boolean;
    amount: number;
    method?: string;
    option?: string;
    speed?: CheckoutQuoteShippingSpeed;
    deliveryDays?: CheckoutQuoteDays;
    handlingDays?: number;
    transitDays?: CheckoutQuoteDays;
    issue?: string;
}
export interface CheckoutQuoteItem {
    product: string;
    variant: string;
    quantity: number;
    unitPrice: number;
    total: number;
    shipping: CheckoutQuoteShipping;
    taxes: number;
}
export interface CheckoutQuoteShippingOptionItem {
    variant: string;
    shipping: CheckoutQuoteShipping;
    taxes: number;
}
export interface CheckoutQuoteShippingOption {
    id: string;
    amount: number;
    deliveryDays?: CheckoutQuoteDays;
    items: CheckoutQuoteShippingOptionItem[];
    speed: CheckoutQuoteShippingSpeed;
    taxes: number;
}
export interface CheckoutQuoteShippingChoice {
    id: string;
    options: CheckoutQuoteShippingOption[];
    selected: string;
    variants: string[];
}
export interface CheckoutQuoteFeeRate {
    basisPoints: number;
    fixed: number;
}
export interface CheckoutQuotePayment {
    method: SettingsGatewayStoreMethod;
    fee: number;
    feeRate: CheckoutQuoteFeeRate;
    total: number;
}
export interface CheckoutQuote {
    currency: string;
    available: boolean;
    issues: string[];
    items: CheckoutQuoteItem[];
    subtotal: number;
    shipping: number;
    shippingChoices: CheckoutQuoteShippingChoice[];
    taxes: number;
    method: SettingsGatewayStoreMethod | null;
    fee: number;
    total: number;
    payments: CheckoutQuotePayment[];
}
export interface OrderSaleChargeQuote {
    changed: boolean;
    total: number;
    previousTotal: number;
}
export interface OrderSaleCheckoutCharge {
    charge: SettingsGatewayCharge | null;
}
