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
exports.AdminCreateGatewayAccountFileRequestValidator = exports.AdminUpdateGatewayAccountRequestValidator = exports.AdminGatewayAccountBankValidator = exports.AdminGatewayAccountCompanyValidator = exports.AdminGatewayAccountRepresentativeValidator = exports.AdminGatewayAccountPersonValidator = exports.AdminGatewayAccountAddressValidator = exports.SETTINGS_GATEWAY_FILE_MAX_SIZE = exports.SETTINGS_GATEWAY_FILE_TYPES = void 0;
const brazilian_utils_1 = require("@brazilian-utils/brazilian-utils");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const abstract_validator_1 = require("../abstract.validator");
const person_validator_1 = require("../person.validator");
const gateway_subaccount_enum_1 = require("./gateway.subaccount.enum");
exports.SETTINGS_GATEWAY_FILE_TYPES = ['image/jpeg', 'image/png', 'application/pdf'];
exports.SETTINGS_GATEWAY_FILE_MAX_SIZE = 10 * 1024 * 1024;
const DIGITS = /^\d+$/;
const PHONE = /^\d{10,11}$/;
const FULL_NAME = /^\s*\S+(\s+\S+)+\s*$/;
function IsCnpj() {
    return (0, class_validator_1.ValidateBy)({
        name: 'isCnpj',
        validator: {
            defaultMessage: () => '$property must be a valid CNPJ',
            validate: (value) => typeof value === 'string' && /^\d{14}$/.test(value) && (0, brazilian_utils_1.isValidCnpj)(value),
        },
    });
}
class AdminGatewayAccountAddressValidator {
    postalCode;
    street;
    number;
    complement;
    district;
    city;
    state;
}
exports.AdminGatewayAccountAddressValidator = AdminGatewayAccountAddressValidator;
__decorate([
    (0, class_validator_1.Matches)(/^\d{8}$/),
    __metadata("design:type", String)
], AdminGatewayAccountAddressValidator.prototype, "postalCode", void 0);
__decorate([
    (0, class_validator_1.MaxLength)(120),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], AdminGatewayAccountAddressValidator.prototype, "street", void 0);
__decorate([
    (0, class_validator_1.MaxLength)(20),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], AdminGatewayAccountAddressValidator.prototype, "number", void 0);
__decorate([
    (0, class_validator_1.MaxLength)(80),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], AdminGatewayAccountAddressValidator.prototype, "complement", void 0);
__decorate([
    (0, class_validator_1.MaxLength)(80),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], AdminGatewayAccountAddressValidator.prototype, "district", void 0);
__decorate([
    (0, class_validator_1.MaxLength)(80),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], AdminGatewayAccountAddressValidator.prototype, "city", void 0);
__decorate([
    (0, class_validator_1.Matches)(/^[A-Z]{2}$/),
    __metadata("design:type", String)
], AdminGatewayAccountAddressValidator.prototype, "state", void 0);
class AdminGatewayAccountPersonValidator {
    name;
    taxId;
    birthDate;
    email;
    phone;
    address;
    politicallyExposed;
}
exports.AdminGatewayAccountPersonValidator = AdminGatewayAccountPersonValidator;
__decorate([
    (0, class_validator_1.Matches)(FULL_NAME),
    (0, class_validator_1.MaxLength)(120),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], AdminGatewayAccountPersonValidator.prototype, "name", void 0);
__decorate([
    (0, person_validator_1.IsCpf)(),
    __metadata("design:type", String)
], AdminGatewayAccountPersonValidator.prototype, "taxId", void 0);
__decorate([
    (0, person_validator_1.IsBirthDate)(),
    __metadata("design:type", String)
], AdminGatewayAccountPersonValidator.prototype, "birthDate", void 0);
__decorate([
    (0, class_validator_1.IsEmail)(),
    __metadata("design:type", String)
], AdminGatewayAccountPersonValidator.prototype, "email", void 0);
__decorate([
    (0, class_validator_1.Matches)(PHONE),
    __metadata("design:type", String)
], AdminGatewayAccountPersonValidator.prototype, "phone", void 0);
__decorate([
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => AdminGatewayAccountAddressValidator),
    __metadata("design:type", AdminGatewayAccountAddressValidator)
], AdminGatewayAccountPersonValidator.prototype, "address", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], AdminGatewayAccountPersonValidator.prototype, "politicallyExposed", void 0);
class AdminGatewayAccountRepresentativeValidator extends AdminGatewayAccountPersonValidator {
    title;
}
exports.AdminGatewayAccountRepresentativeValidator = AdminGatewayAccountRepresentativeValidator;
__decorate([
    (0, class_validator_1.MaxLength)(60),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], AdminGatewayAccountRepresentativeValidator.prototype, "title", void 0);
class AdminGatewayAccountCompanyValidator {
    name;
    taxId;
    phone;
    address;
}
exports.AdminGatewayAccountCompanyValidator = AdminGatewayAccountCompanyValidator;
__decorate([
    (0, class_validator_1.MaxLength)(120),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], AdminGatewayAccountCompanyValidator.prototype, "name", void 0);
__decorate([
    IsCnpj(),
    __metadata("design:type", String)
], AdminGatewayAccountCompanyValidator.prototype, "taxId", void 0);
__decorate([
    (0, class_validator_1.Matches)(PHONE),
    __metadata("design:type", String)
], AdminGatewayAccountCompanyValidator.prototype, "phone", void 0);
__decorate([
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => AdminGatewayAccountAddressValidator),
    __metadata("design:type", AdminGatewayAccountAddressValidator)
], AdminGatewayAccountCompanyValidator.prototype, "address", void 0);
class AdminGatewayAccountBankValidator {
    bankCode;
    branch;
    number;
    holderName;
}
exports.AdminGatewayAccountBankValidator = AdminGatewayAccountBankValidator;
__decorate([
    (0, class_validator_1.Matches)(/^\d{3}$/),
    __metadata("design:type", String)
], AdminGatewayAccountBankValidator.prototype, "bankCode", void 0);
__decorate([
    (0, class_validator_1.Matches)(/^\d{4}$/),
    __metadata("design:type", String)
], AdminGatewayAccountBankValidator.prototype, "branch", void 0);
__decorate([
    (0, class_validator_1.Length)(2, 20),
    (0, class_validator_1.Matches)(DIGITS),
    __metadata("design:type", String)
], AdminGatewayAccountBankValidator.prototype, "number", void 0);
__decorate([
    (0, class_validator_1.MaxLength)(120),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], AdminGatewayAccountBankValidator.prototype, "holderName", void 0);
class AdminUpdateGatewayAccountRequestValidator extends abstract_validator_1.AbstractRequestValidator {
    holderType;
    individual;
    company;
    representative;
    monthlyRevenue;
    bank;
}
exports.AdminUpdateGatewayAccountRequestValidator = AdminUpdateGatewayAccountRequestValidator;
__decorate([
    (0, class_validator_1.IsEnum)(gateway_subaccount_enum_1.SettingsGatewayHolderTypeEnum),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], AdminUpdateGatewayAccountRequestValidator.prototype, "holderType", void 0);
__decorate([
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => AdminGatewayAccountPersonValidator),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", AdminGatewayAccountPersonValidator)
], AdminUpdateGatewayAccountRequestValidator.prototype, "individual", void 0);
__decorate([
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => AdminGatewayAccountCompanyValidator),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", AdminGatewayAccountCompanyValidator)
], AdminUpdateGatewayAccountRequestValidator.prototype, "company", void 0);
__decorate([
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => AdminGatewayAccountRepresentativeValidator),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", AdminGatewayAccountRepresentativeValidator)
], AdminUpdateGatewayAccountRequestValidator.prototype, "representative", void 0);
__decorate([
    (0, class_validator_1.Min)(100),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], AdminUpdateGatewayAccountRequestValidator.prototype, "monthlyRevenue", void 0);
__decorate([
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => AdminGatewayAccountBankValidator),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", AdminGatewayAccountBankValidator)
], AdminUpdateGatewayAccountRequestValidator.prototype, "bank", void 0);
class AdminCreateGatewayAccountFileRequestValidator extends abstract_validator_1.AbstractRequestValidator {
    purpose;
}
exports.AdminCreateGatewayAccountFileRequestValidator = AdminCreateGatewayAccountFileRequestValidator;
__decorate([
    (0, class_validator_1.IsEnum)(gateway_subaccount_enum_1.SettingsGatewayFilePurposeEnum),
    __metadata("design:type", String)
], AdminCreateGatewayAccountFileRequestValidator.prototype, "purpose", void 0);
//# sourceMappingURL=settings.gateway.account.request.validator.js.map