export interface SettingsProviderQuoteRequest {
    externalProductId: string;
    externalVariantId: string;
    quantity: number;
}
export interface SettingsProviderFreightOption {
    code: string;
    freight: number;
    service?: string;
    platformShipping?: boolean;
    freeShippingThreshold?: number;
    shipsFrom?: string;
    deliveryDays?: {
        max?: number;
        min?: number;
    };
}
export interface SettingsProviderQuote extends SettingsProviderQuoteRequest {
    available: boolean;
    currency: string;
    issue?: string;
    delisted?: boolean;
    stock?: number;
    unitCost?: number;
    freightOptions?: SettingsProviderFreightOption[];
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
