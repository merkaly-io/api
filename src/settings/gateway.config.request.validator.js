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
exports.UpdateSettingsGatewayConfigRequestValidator = exports.UpdateSettingsGatewayMethodsRequestValidator = void 0;
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const abstract_validator_1 = require("../abstract.validator");
const gateway_enum_1 = require("./gateway.enum");
const gateway_charge_1 = require("./gateway.charge");
class UpdateSettingsGatewayMethodsRequestValidator extends abstract_validator_1.AbstractRequestValidator {
    gateway;
    methods;
}
exports.UpdateSettingsGatewayMethodsRequestValidator = UpdateSettingsGatewayMethodsRequestValidator;
__decorate([
    (0, class_validator_1.IsEnum)(gateway_enum_1.SettingsGatewayEnum),
    __metadata("design:type", String)
], UpdateSettingsGatewayMethodsRequestValidator.prototype, "gateway", void 0);
__decorate([
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayUnique)(),
    (0, class_validator_1.IsIn)(gateway_charge_1.SETTINGS_GATEWAY_STORE_METHODS, { each: true }),
    __metadata("design:type", Array)
], UpdateSettingsGatewayMethodsRequestValidator.prototype, "methods", void 0);
class UpdateSettingsGatewayConfigRequestValidator extends abstract_validator_1.AbstractRequestValidator {
    primary;
    fallback;
    methods;
}
exports.UpdateSettingsGatewayConfigRequestValidator = UpdateSettingsGatewayConfigRequestValidator;
__decorate([
    (0, class_validator_1.IsEnum)(gateway_enum_1.SettingsGatewayEnum),
    __metadata("design:type", String)
], UpdateSettingsGatewayConfigRequestValidator.prototype, "primary", void 0);
__decorate([
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayUnique)(),
    (0, class_validator_1.IsEnum)(gateway_enum_1.SettingsGatewayEnum, { each: true }),
    __metadata("design:type", Array)
], UpdateSettingsGatewayConfigRequestValidator.prototype, "fallback", void 0);
__decorate([
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => UpdateSettingsGatewayMethodsRequestValidator),
    __metadata("design:type", Array)
], UpdateSettingsGatewayConfigRequestValidator.prototype, "methods", void 0);
//# sourceMappingURL=gateway.config.request.validator.js.map