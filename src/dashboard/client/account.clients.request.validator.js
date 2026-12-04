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
exports.DashboardUpdateClientRequestValidator = exports.DashboardClientParamsRequestValidator = exports.DashboardSearchClientsRequestValidator = void 0;
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const organization_enum_1 = require("../../settings/organization.enum");
const abstract_validator_1 = require("../../abstract.validator");
class DashboardSearchClientsRequestValidator extends abstract_validator_1.AbstractRequestValidator {
    page;
    limit;
    q;
}
exports.DashboardSearchClientsRequestValidator = DashboardSearchClientsRequestValidator;
__decorate([
    (0, class_transformer_1.Transform)(({ value }) => (value ? Number(value) : undefined)),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], DashboardSearchClientsRequestValidator.prototype, "page", void 0);
__decorate([
    (0, class_transformer_1.Transform)(({ value }) => (value ? Number(value) : undefined)),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], DashboardSearchClientsRequestValidator.prototype, "limit", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], DashboardSearchClientsRequestValidator.prototype, "q", void 0);
class DashboardClientParamsRequestValidator extends abstract_validator_1.AbstractRequestValidator {
    client;
}
exports.DashboardClientParamsRequestValidator = DashboardClientParamsRequestValidator;
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], DashboardClientParamsRequestValidator.prototype, "client", void 0);
class DashboardUpdateClientRequestValidator extends abstract_validator_1.AbstractRequestValidator {
    mode;
}
exports.DashboardUpdateClientRequestValidator = DashboardUpdateClientRequestValidator;
__decorate([
    (0, class_validator_1.IsEnum)(organization_enum_1.SettingsOrganizationModeEnum),
    __metadata("design:type", String)
], DashboardUpdateClientRequestValidator.prototype, "mode", void 0);
//# sourceMappingURL=account.clients.request.validator.js.map