import { AbstractRequestValidator } from "../../abstract.validator";
import type { AccountAddressProfile } from "../../account/auth/auth";
export declare class SaveAccountAddressRequestValidator extends AbstractRequestValidator implements AccountAddressProfile {
    postalCode: string;
    street: string;
    number?: string;
    complement?: string;
    district: string;
    city: string;
    state: string;
}
