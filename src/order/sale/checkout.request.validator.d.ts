import { AbstractRequestValidator } from "../../abstract.validator";
import { SaleDeliveryRequestValidator } from './delivery.request.validator';
import type { SettingsGatewayStoreMethod } from "../../settings/gateway.charge";
export declare class CheckoutItemRequestValidator extends AbstractRequestValidator {
    product: string;
    variant: string;
    quantity: number;
}
export declare class CreateCheckoutRequestValidator extends AbstractRequestValidator {
    items: CheckoutItemRequestValidator[];
    delivery: SaleDeliveryRequestValidator;
    notes?: string;
    quotedTotal: number;
    method?: SettingsGatewayStoreMethod;
    shippingOptions?: string[];
}
