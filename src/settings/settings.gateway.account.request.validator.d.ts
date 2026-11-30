import { SettingsGatewaySubaccountTypeEnum } from "./gateway.subaccount.enum";
import { SETTINGS_GATEWAY_ACCOUNT_DOCUMENT_KINDS } from "./gateway.subaccount";
import { AbstractRequestValidator } from "../abstract.validator";
type SettingsGatewayAccountDocumentKind = (typeof SETTINGS_GATEWAY_ACCOUNT_DOCUMENT_KINDS)[number];
export declare class AdminGatewayAccountAddressRequestValidator extends AbstractRequestValidator {
    postalCode: string;
    street: string;
    number: string;
    complement?: string;
    district: string;
    city: string;
    state: string;
}
export declare class AdminCreateGatewayAccountRequestValidator extends AbstractRequestValidator {
    accountType: SettingsGatewaySubaccountTypeEnum;
    email: string;
    phone: string;
    address: AdminGatewayAccountAddressRequestValidator;
    name?: string;
    cpfCnpj?: string;
    acceptance: boolean;
    constructor();
}
export declare class AdminUpdateGatewayAccountRequestValidator extends AbstractRequestValidator {
    email?: string;
    phone?: string;
    address?: AdminGatewayAccountAddressRequestValidator;
}
export declare class AdminUpdateGatewayAccountBankRequestValidator extends AbstractRequestValidator {
    code: string;
    branch: string;
    number: string;
    holderName: string;
    holderTaxId: string;
}
export declare class AdminCreateGatewayAccountDocumentRequestValidator extends AbstractRequestValidator {
    kind: SettingsGatewayAccountDocumentKind;
}
export declare class AdminCreateWithdrawalRequestValidator extends AbstractRequestValidator {
    amount?: number;
}
export {};
