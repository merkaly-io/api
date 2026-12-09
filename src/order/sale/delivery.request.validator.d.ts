import { AbstractRequestValidator } from "../../abstract.validator";
import type { OrderSaleDeliveryEntity } from './sale.entity';
export declare const BRAZIL_STATES: string[];
export declare const FULL_NAME_MESSAGE = "recipient.name must be the full name as registered in the CPF";
export declare class SaleDeliveryRecipientRequestValidator extends AbstractRequestValidator {
    name: string;
    email: string;
    phone: string;
    document: string;
    birthDate?: string;
}
export declare class SaleDeliveryAddressRequestValidator extends AbstractRequestValidator {
    zipCode: string;
    street: string;
    number: string;
    complement?: string;
    district: string;
    city: string;
    state: string;
    country: string;
}
export declare class SaleDeliveryRequestValidator extends AbstractRequestValidator {
    recipient: SaleDeliveryRecipientRequestValidator;
    address: SaleDeliveryAddressRequestValidator;
    constructor(delivery?: OrderSaleDeliveryEntity);
}
