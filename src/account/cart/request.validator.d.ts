import { AbstractRequestValidator } from "../../abstract.validator";
export declare class AccountCartItemRequestValidator extends AbstractRequestValidator {
    product: string;
    variant: string;
    quantity: number;
}
export declare class UpdateAccountCartRequestValidator extends AbstractRequestValidator {
    items: AccountCartItemRequestValidator[];
}
