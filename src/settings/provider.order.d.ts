import type { LogisticsParcelInput } from "../logistics/shipment/shipment";
import type { OrderPurchaseStatusEnum } from "../order/purchase/purchase.enum";
export interface SettingsProviderOrderLine {
    externalProductId: string;
    externalVariantId: string;
    quantity: number;
    logisticsService?: string;
}
export interface SettingsProviderOrderRecipient {
    name: string;
    email: string;
    phone: string;
    document: string;
    birthday?: string;
}
export interface SettingsProviderOrderAddress {
    zipCode: string;
    street: string;
    number: string;
    complement?: string;
    district: string;
    city: string;
    state: string;
    country: string;
}
export interface SettingsProviderOrderRequest {
    reference: string;
    lines: SettingsProviderOrderLine[];
    recipient: SettingsProviderOrderRecipient;
    address: SettingsProviderOrderAddress;
}
export interface SettingsProviderOrderPlacedRequest {
    reference: string;
    skus: string[];
    orderIds: string[];
    account: string | null;
}
export interface SettingsProviderOrderPlacement {
    requests: SettingsProviderOrderPlacedRequest[];
    status: OrderPurchaseStatusEnum;
    warning?: string;
}
export interface SettingsProviderOrderChargedLine {
    externalVariantId: string;
    quantity: number;
    paid: number;
    shipping: number;
    shippingFee?: number;
    shippingDiscount?: number;
    tax: number;
}
export interface SettingsProviderOrderPart {
    externalOrderId: string;
    status?: OrderPurchaseStatusEnum;
    rawStatus: string;
    lines: SettingsProviderOrderChargedLine[];
    charged: boolean;
}
export interface SettingsProviderOrderParcel extends LogisticsParcelInput {
    externalOrderIds: string[];
}
export interface SettingsProviderOrderSnapshot {
    status?: OrderPurchaseStatusEnum;
    rawStatus: string;
    orders: SettingsProviderOrderPart[];
    parcels: SettingsProviderOrderParcel[];
    payExpiryDate?: Date | null;
}
export interface SettingsProviderOrderImportLine {
    externalProductId: string;
    externalVariantId: string;
    name: string;
    quantity: number;
    paid: number;
    shipping: number;
}
export interface SettingsProviderOrderImport extends SettingsProviderOrderSnapshot {
    account: string;
    externalOrderId: string;
    currency: string;
    lines: SettingsProviderOrderImportLine[];
    placedAt: Date;
    store?: string;
    total: number;
}
