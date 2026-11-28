export interface SupplierQuoteRequest {
    externalProductId: string;
    externalVariantId: string;
    quantity: number;
}
export interface SupplierQuote extends SupplierQuoteRequest {
    available: boolean;
    currency: string;
    issue?: string;
    delisted?: boolean;
    stock?: number;
    unitCost?: number;
    freight?: number;
    freightCode?: string;
    freightService?: string;
    platformShipping?: boolean;
    freeShippingThreshold?: number;
    shipsFrom?: string;
    deliveryDays?: {
        max?: number;
        min?: number;
    };
}
