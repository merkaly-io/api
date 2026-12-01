import type { SettingsProviderEnum } from "../../settings/provider.enum";
import type { SettingsProviderQuote } from "../../settings/provider.quote";
export interface ProcurementLine {
    item: string;
    product: {
        id: string;
        name: string;
    };
    variant: string;
    vendor: {
        id: string;
        name: string;
    };
    quantity: number;
    retailUnit: number;
    storedUnitCost: number;
    quotedUnitCost?: number;
    shippingCost?: number;
    taxCost?: number;
    quote?: SettingsProviderQuote;
    shippingChanged?: boolean;
}
export interface ProcurementGroup {
    provider: {
        id: string;
        provider: SettingsProviderEnum;
    };
    vendors: {
        id: string;
        name: string;
    }[];
    items: ProcurementLine[];
    totals: {
        retail: number;
        shippingPrice: number;
        taxPrice: number;
        cost: number;
        shippingCost: number;
        taxCost: number;
        margin: number;
    };
    available: boolean;
    marginOk: boolean;
}
export interface ProcurementQuote {
    sale: string;
    currency: string;
    destination: {
        country: string;
        source: 'order' | 'market';
        state?: string;
    };
    groups: ProcurementGroup[];
}
export interface ProcurementQuoteOptions {
    rejectedLogistics?: ProcurementLogistics[];
}
export interface ProcurementLogistics {
    sku: string;
    service: string;
    shipsFrom?: string | null;
    platformShipping?: boolean;
}
export interface ProcurementRequotedSkus {
    refused: string[];
    skus: string[];
}
export interface ProcurementRequotedShipping {
    logistics: ProcurementLogistics[];
    notes: string;
    shippingCost: number;
    taxCost: number;
}
