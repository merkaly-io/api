import { AbstractRequestValidator } from "../../abstract.validator";
import { CheckoutItemRequestValidator } from './checkout.request.validator';
import type { SettingsGatewayStoreMethod } from '../../settings/gateway.charge';
export declare class CheckoutQuoteDestinationRequestValidator extends AbstractRequestValidator {
    zipCode: string;
    country: string;
}
export declare class CheckoutQuoteRequestValidator extends AbstractRequestValidator {
    items: CheckoutItemRequestValidator[];
    destination: CheckoutQuoteDestinationRequestValidator;
    shippingOptions?: string[];
    method?: SettingsGatewayStoreMethod;
}
