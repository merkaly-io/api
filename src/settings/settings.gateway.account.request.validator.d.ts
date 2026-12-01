import { SettingsGatewayFilePurposeEnum, SettingsGatewayHolderTypeEnum } from "./gateway.subaccount.enum";
import { AbstractRequestValidator } from "../abstract.validator";
export declare const SETTINGS_GATEWAY_FILE_TYPES: string[];
export declare const SETTINGS_GATEWAY_FILE_MAX_SIZE: number;
export declare class AdminGatewayAccountAddressValidator {
    postalCode: string;
    street: string;
    number?: string;
    complement?: string;
    district: string;
    city: string;
    state: string;
}
export declare class AdminGatewayAccountPersonValidator {
    name: string;
    taxId: string;
    birthDate: string;
    email: string;
    phone: string;
    address: AdminGatewayAccountAddressValidator;
    politicallyExposed: boolean;
}
export declare class AdminGatewayAccountRepresentativeValidator extends AdminGatewayAccountPersonValidator {
    title: string;
}
export declare class AdminGatewayAccountCompanyValidator {
    name: string;
    taxId: string;
    phone: string;
    address: AdminGatewayAccountAddressValidator;
}
export declare class AdminGatewayAccountBankValidator {
    bankCode: string;
    branch: string;
    number: string;
    holderName: string;
}
export declare class AdminUpdateGatewayAccountRequestValidator extends AbstractRequestValidator {
    holderType?: SettingsGatewayHolderTypeEnum;
    individual?: AdminGatewayAccountPersonValidator;
    company?: AdminGatewayAccountCompanyValidator;
    representative?: AdminGatewayAccountRepresentativeValidator;
    monthlyRevenue?: number;
    bank?: AdminGatewayAccountBankValidator;
}
export declare class AdminCreateGatewayAccountFileRequestValidator extends AbstractRequestValidator {
    purpose: SettingsGatewayFilePurposeEnum;
}
