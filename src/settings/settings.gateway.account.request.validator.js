"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminCreateWithdrawalRequestValidator = exports.AdminCreateGatewayAccountDocumentRequestValidator = exports.AdminUpdateGatewayAccountBankRequestValidator = exports.AdminUpdateGatewayAccountRequestValidator = exports.AdminCreateGatewayAccountRequestValidator = exports.AdminGatewayAccountAddressRequestValidator = void 0;
const brazilian_utils_1 = require("@brazilian-utils/brazilian-utils");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const gateway_subaccount_enum_1 = require("./gateway.subaccount.enum");
const gateway_subaccount_1 = require("./gateway.subaccount");
const abstract_validator_1 = require("../abstract.validator");
const person_validator_1 = require("../person.validator");
const transform_validator_1 = require("../transform.validator");
const lower = ({ value }) => typeof value === 'string' ? value.trim().toLowerCase() : value;
const upper = ({ value }) => typeof value === 'string' ? value.trim().toUpperCase() : value;
const isCnpj = (value) => typeof value === 'string' && /^\d{14}$/.test(value) && (0, brazilian_utils_1.isValidCnpj)(value);
const IsCnpj = () => (0, class_validator_1.ValidateBy)({
    name: 'isCnpj',
    validator: { defaultMessage: () => '$property must be a valid CNPJ', validate: isCnpj },
});
const IsTaxId = () => (0, class_validator_1.ValidateBy)({
    name: 'isTaxId',
    validator: {
        defaultMessage: () => '$property must be a valid CPF or CNPJ',
        validate: (value) => (0, person_validator_1.isCpf)(value) || isCnpj(value),
    },
});
const isCompany = (body) => body.accountType === gateway_subaccount_enum_1.SettingsGatewaySubaccountTypeEnum.COMPANY;
class AdminGatewayAccountAddressRequestValidator extends abstract_validator_1.AbstractRequestValidator {
    postalCode;
    street;
    number;
    complement;
    district;
    city;
    state;
}
exports.AdminGatewayAccountAddressRequestValidator = AdminGatewayAccountAddressRequestValidator;
__decorate([
    (0, class_validator_1.Matches)(/^\d{8}$/, { message: '$property must be a CEP with 8 digits' }),
    (0, class_transformer_1.Transform)(transform_validator_1.digits),
    __metadata("design:type", String)
], AdminGatewayAccountAddressRequestValidator.prototype, "postalCode", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(2, 200),
    (0, class_transformer_1.Transform)(transform_validator_1.trim),
    __metadata("design:type", String)
], AdminGatewayAccountAddressRequestValidator.prototype, "street", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(1, 20),
    (0, class_transformer_1.Transform)(transform_validator_1.trim),
    __metadata("design:type", String)
], AdminGatewayAccountAddressRequestValidator.prototype, "number", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(1, 120),
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(transform_validator_1.trim),
    __metadata("design:type", String)
], AdminGatewayAccountAddressRequestValidator.prototype, "complement", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(2, 120),
    (0, class_transformer_1.Transform)(transform_validator_1.trim),
    __metadata("design:type", String)
], AdminGatewayAccountAddressRequestValidator.prototype, "district", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(2, 120),
    (0, class_transformer_1.Transform)(transform_validator_1.trim),
    __metadata("design:type", String)
], AdminGatewayAccountAddressRequestValidator.prototype, "city", void 0);
__decorate([
    (0, class_validator_1.Matches)(/^[A-Z]{2}$/, { message: '$property must be the UF (2 letters)' }),
    (0, class_transformer_1.Transform)(upper),
    __metadata("design:type", String)
], AdminGatewayAccountAddressRequestValidator.prototype, "state", void 0);
class AdminCreateGatewayAccountRequestValidator extends abstract_validator_1.AbstractRequestValidator {
    accountType;
    email;
    phone;
    address;
    name;
    cpfCnpj;
    acceptance;
    constructor() {
        super();
        this.accountType = gateway_subaccount_enum_1.SettingsGatewaySubaccountTypeEnum.INDIVIDUAL;
        this.address = new AdminGatewayAccountAddressRequestValidator();
    }
}
exports.AdminCreateGatewayAccountRequestValidator = AdminCreateGatewayAccountRequestValidator;
__decorate([
    (0, class_validator_1.IsEnum)(gateway_subaccount_enum_1.SettingsGatewaySubaccountTypeEnum),
    __metadata("design:type", String)
], AdminCreateGatewayAccountRequestValidator.prototype, "accountType", void 0);
__decorate([
    (0, class_validator_1.IsEmail)(),
    (0, class_validator_1.Length)(3, 254),
    (0, class_transformer_1.Transform)(lower),
    __metadata("design:type", String)
], AdminCreateGatewayAccountRequestValidator.prototype, "email", void 0);
__decorate([
    (0, class_validator_1.Matches)(/^\d{10,11}$/, { message: '$property must be the DDD and number (10 or 11 digits)' }),
    (0, class_transformer_1.Transform)(transform_validator_1.digits),
    __metadata("design:type", String)
], AdminCreateGatewayAccountRequestValidator.prototype, "phone", void 0);
__decorate([
    (0, class_validator_1.IsDefined)(),
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => AdminGatewayAccountAddressRequestValidator),
    __metadata("design:type", AdminGatewayAccountAddressRequestValidator)
], AdminCreateGatewayAccountRequestValidator.prototype, "address", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(isCompany),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(2, 120),
    (0, class_transformer_1.Transform)(transform_validator_1.trim),
    __metadata("design:type", String)
], AdminCreateGatewayAccountRequestValidator.prototype, "name", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)(isCompany),
    IsCnpj(),
    (0, class_transformer_1.Transform)(transform_validator_1.digits),
    __metadata("design:type", String)
], AdminCreateGatewayAccountRequestValidator.prototype, "cpfCnpj", void 0);
__decorate([
    (0, class_validator_1.Equals)(true, { message: '$property must be true: the holder accepts the payment terms' }),
    __metadata("design:type", Boolean)
], AdminCreateGatewayAccountRequestValidator.prototype, "acceptance", void 0);
class AdminUpdateGatewayAccountRequestValidator extends abstract_validator_1.AbstractRequestValidator {
    email;
    phone;
    address;
}
exports.AdminUpdateGatewayAccountRequestValidator = AdminUpdateGatewayAccountRequestValidator;
__decorate([
    (0, class_validator_1.IsEmail)(),
    (0, class_validator_1.Length)(3, 254),
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(lower),
    __metadata("design:type", String)
], AdminUpdateGatewayAccountRequestValidator.prototype, "email", void 0);
__decorate([
    (0, class_validator_1.Matches)(/^\d{10,11}$/, { message: '$property must be the DDD and number (10 or 11 digits)' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(transform_validator_1.digits),
    __metadata("design:type", String)
], AdminUpdateGatewayAccountRequestValidator.prototype, "phone", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => AdminGatewayAccountAddressRequestValidator),
    __metadata("design:type", AdminGatewayAccountAddressRequestValidator)
], AdminUpdateGatewayAccountRequestValidator.prototype, "address", void 0);
class AdminUpdateGatewayAccountBankRequestValidator extends abstract_validator_1.AbstractRequestValidator {
    code;
    branch;
    number;
    holderName;
    holderTaxId;
}
exports.AdminUpdateGatewayAccountBankRequestValidator = AdminUpdateGatewayAccountBankRequestValidator;
__decorate([
    (0, class_validator_1.Matches)(/^\d{3}$/, { message: '$property must be the bank code (3 digits)' }),
    (0, class_transformer_1.Transform)(transform_validator_1.digits),
    __metadata("design:type", String)
], AdminUpdateGatewayAccountBankRequestValidator.prototype, "code", void 0);
__decorate([
    (0, class_validator_1.Matches)(/^\d{1,5}$/, { message: '$property must be the branch number' }),
    (0, class_transformer_1.Transform)(transform_validator_1.digits),
    __metadata("design:type", String)
], AdminUpdateGatewayAccountBankRequestValidator.prototype, "branch", void 0);
__decorate([
    (0, class_validator_1.Matches)(/^[\dXx-]{2,20}$/, { message: '$property must be the account number with its digit' }),
    (0, class_transformer_1.Transform)(transform_validator_1.trim),
    __metadata("design:type", String)
], AdminUpdateGatewayAccountBankRequestValidator.prototype, "number", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(2, 120),
    (0, class_transformer_1.Transform)(transform_validator_1.trim),
    __metadata("design:type", String)
], AdminUpdateGatewayAccountBankRequestValidator.prototype, "holderName", void 0);
__decorate([
    IsTaxId(),
    (0, class_transformer_1.Transform)(transform_validator_1.digits),
    __metadata("design:type", String)
], AdminUpdateGatewayAccountBankRequestValidator.prototype, "holderTaxId", void 0);
class AdminCreateGatewayAccountDocumentRequestValidator extends abstract_validator_1.AbstractRequestValidator {
    kind;
}
exports.AdminCreateGatewayAccountDocumentRequestValidator = AdminCreateGatewayAccountDocumentRequestValidator;
__decorate([
    (0, class_validator_1.IsIn)(gateway_subaccount_1.SETTINGS_GATEWAY_ACCOUNT_DOCUMENT_KINDS),
    (0, class_transformer_1.Transform)(upper),
    __metadata("design:type", String)
], AdminCreateGatewayAccountDocumentRequestValidator.prototype, "kind", void 0);
class AdminCreateWithdrawalRequestValidator extends abstract_validator_1.AbstractRequestValidator {
    amount;
}
exports.AdminCreateWithdrawalRequestValidator = AdminCreateWithdrawalRequestValidator;
__decorate([
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], AdminCreateWithdrawalRequestValidator.prototype, "amount", void 0);
//# sourceMappingURL=settings.gateway.account.request.validator.js.map