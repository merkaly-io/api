import { AbstractRequestValidator } from "../abstract.validator";
import { SettingsGatewaySubaccountCompanyTypeEnum, SettingsGatewaySubaccountTypeEnum, SettingsGatewayPixKeyTypeEnum } from './gateway.subaccount.enum';
export declare function isCnpj(value: unknown): boolean;
export declare function IsCnpj(): PropertyDecorator;
export declare function isPixKey(type: unknown, key: unknown): boolean;
export declare class SettingsGatewaySubaccountAddressRequestValidator extends AbstractRequestValidator {
    postalCode: string;
    street: string;
    number: string;
    complement?: string;
    district: string;
}
declare abstract class PaymentAccountContactRequestValidator extends AbstractRequestValidator {
    email: string;
    mobilePhone: string;
    incomeValue: number;
    address: SettingsGatewaySubaccountAddressRequestValidator;
}
export declare class CreateSettingsGatewaySubaccountRequestValidator extends PaymentAccountContactRequestValidator {
    accountType: SettingsGatewaySubaccountTypeEnum;
    name?: string;
    cpfCnpj?: string;
    birthDate?: string;
    companyType?: SettingsGatewaySubaccountCompanyTypeEnum;
    constructor();
}
export declare class UpdateSettingsGatewaySubaccountRequestValidator extends AbstractRequestValidator {
    email?: string;
    mobilePhone?: string;
    incomeValue?: number;
    birthDate?: string;
    companyType?: SettingsGatewaySubaccountCompanyTypeEnum;
    address?: SettingsGatewaySubaccountAddressRequestValidator;
}
export declare class UpdateSettingsGatewayWithdrawalRequestValidator extends AbstractRequestValidator {
    pixKeyType: SettingsGatewayPixKeyTypeEnum;
    pixKey: string;
}
export declare class CreateSettingsGatewayWithdrawalRequestValidator extends AbstractRequestValidator {
    amount?: number;
}
export {};
