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
exports.FinanceReleaseEntity = exports.FinanceReleaseHistorySchema = exports.FinanceReleaseHistoryEntity = exports.FinanceReleaseReversalSchema = exports.FinanceReleaseReversalEntity = exports.FinanceReleaseItemSchema = exports.FinanceReleaseItemEntity = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const app_schemas_1 = require("../../app.schemas");
const abstract_entity_1 = require("../../abstract.entity");
const release_enum_1 = require("./release.enum");
let FinanceReleaseItemEntity = class FinanceReleaseItemEntity {
    item;
    variant;
    quantity;
    profit;
};
exports.FinanceReleaseItemEntity = FinanceReleaseItemEntity;
__decorate([
    (0, mongoose_1.Prop)({ required: true, type: mongoose_2.Schema.Types.ObjectId }),
    __metadata("design:type", String)
], FinanceReleaseItemEntity.prototype, "item", void 0);
__decorate([
    (0, mongoose_1.Prop)({ ref: app_schemas_1.AppSchemas.catalog.variants, required: true, type: mongoose_2.Schema.Types.ObjectId }),
    __metadata("design:type", String)
], FinanceReleaseItemEntity.prototype, "variant", void 0);
__decorate([
    (0, mongoose_1.Prop)({ min: 1, required: true, type: Number }),
    __metadata("design:type", Number)
], FinanceReleaseItemEntity.prototype, "quantity", void 0);
__decorate([
    (0, mongoose_1.Prop)({ min: 0, required: true, type: Number, validate: { validator: Number.isInteger } }),
    __metadata("design:type", Number)
], FinanceReleaseItemEntity.prototype, "profit", void 0);
exports.FinanceReleaseItemEntity = FinanceReleaseItemEntity = __decorate([
    (0, mongoose_1.Schema)({ _id: false, timestamps: false, versionKey: false })
], FinanceReleaseItemEntity);
exports.FinanceReleaseItemSchema = mongoose_1.SchemaFactory.createForClass(FinanceReleaseItemEntity);
let FinanceReleaseReversalEntity = class FinanceReleaseReversalEntity {
    reference;
    reversalId;
    amount;
    date;
};
exports.FinanceReleaseReversalEntity = FinanceReleaseReversalEntity;
__decorate([
    (0, mongoose_1.Prop)({ required: true, trim: true, type: String }),
    __metadata("design:type", String)
], FinanceReleaseReversalEntity.prototype, "reference", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: null, trim: true, type: String }),
    __metadata("design:type", String)
], FinanceReleaseReversalEntity.prototype, "reversalId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ min: 1, required: true, type: Number, validate: { validator: Number.isInteger } }),
    __metadata("design:type", Number)
], FinanceReleaseReversalEntity.prototype, "amount", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, type: mongoose_2.Schema.Types.Date }),
    __metadata("design:type", Date)
], FinanceReleaseReversalEntity.prototype, "date", void 0);
exports.FinanceReleaseReversalEntity = FinanceReleaseReversalEntity = __decorate([
    (0, mongoose_1.Schema)({ _id: false, timestamps: false, versionKey: false })
], FinanceReleaseReversalEntity);
exports.FinanceReleaseReversalSchema = mongoose_1.SchemaFactory.createForClass(FinanceReleaseReversalEntity);
let FinanceReleaseHistoryEntity = class FinanceReleaseHistoryEntity {
    date;
    status;
    error;
};
exports.FinanceReleaseHistoryEntity = FinanceReleaseHistoryEntity;
__decorate([
    (0, mongoose_1.Prop)({ required: true, type: mongoose_2.Schema.Types.Date }),
    __metadata("design:type", Date)
], FinanceReleaseHistoryEntity.prototype, "date", void 0);
__decorate([
    (0, mongoose_1.Prop)({ enum: release_enum_1.FinanceReleaseStatusEnum, required: true, type: String }),
    __metadata("design:type", String)
], FinanceReleaseHistoryEntity.prototype, "status", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: null, trim: true, type: String }),
    __metadata("design:type", String)
], FinanceReleaseHistoryEntity.prototype, "error", void 0);
exports.FinanceReleaseHistoryEntity = FinanceReleaseHistoryEntity = __decorate([
    (0, mongoose_1.Schema)({ _id: false, timestamps: false, versionKey: false })
], FinanceReleaseHistoryEntity);
exports.FinanceReleaseHistorySchema = mongoose_1.SchemaFactory.createForClass(FinanceReleaseHistoryEntity);
let FinanceReleaseEntity = class FinanceReleaseEntity extends abstract_entity_1.AbstractEntity {
    reference;
    sale;
    payment;
    shipment;
    items = [];
    amount;
    commission;
    reversed;
    releaseId;
    chargeId;
    accountId;
    status;
    error;
    releasedAt;
    attemptedAt;
    reversals = [];
    history = [];
};
exports.FinanceReleaseEntity = FinanceReleaseEntity;
__decorate([
    (0, mongoose_1.Prop)({ required: true, trim: true, type: String }),
    __metadata("design:type", String)
], FinanceReleaseEntity.prototype, "reference", void 0);
__decorate([
    (0, mongoose_1.Prop)({ ref: app_schemas_1.AppSchemas.order.sales, required: true, type: mongoose_2.Schema.Types.ObjectId }),
    __metadata("design:type", Object)
], FinanceReleaseEntity.prototype, "sale", void 0);
__decorate([
    (0, mongoose_1.Prop)({ ref: app_schemas_1.AppSchemas.finance.payments, required: true, type: mongoose_2.Schema.Types.ObjectId }),
    __metadata("design:type", Object)
], FinanceReleaseEntity.prototype, "payment", void 0);
__decorate([
    (0, mongoose_1.Prop)({ ref: app_schemas_1.AppSchemas.logistics.shipments, required: true, type: mongoose_2.Schema.Types.ObjectId }),
    __metadata("design:type", Object)
], FinanceReleaseEntity.prototype, "shipment", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: () => [], type: [exports.FinanceReleaseItemSchema] }),
    __metadata("design:type", Array)
], FinanceReleaseEntity.prototype, "items", void 0);
__decorate([
    (0, mongoose_1.Prop)({ min: 1, required: true, type: Number, validate: { validator: Number.isInteger } }),
    __metadata("design:type", Number)
], FinanceReleaseEntity.prototype, "amount", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 0, min: 0, type: Number, validate: { validator: Number.isInteger } }),
    __metadata("design:type", Number)
], FinanceReleaseEntity.prototype, "commission", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 0, min: 0, type: Number, validate: { validator: Number.isInteger } }),
    __metadata("design:type", Number)
], FinanceReleaseEntity.prototype, "reversed", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: null, trim: true, type: String }),
    __metadata("design:type", String)
], FinanceReleaseEntity.prototype, "releaseId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: null, trim: true, type: String }),
    __metadata("design:type", String)
], FinanceReleaseEntity.prototype, "chargeId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: null, trim: true, type: String }),
    __metadata("design:type", String)
], FinanceReleaseEntity.prototype, "accountId", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        default: release_enum_1.FinanceReleaseStatusEnum.PENDING,
        enum: release_enum_1.FinanceReleaseStatusEnum,
        type: String,
    }),
    __metadata("design:type", String)
], FinanceReleaseEntity.prototype, "status", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: null, trim: true, type: String }),
    __metadata("design:type", String)
], FinanceReleaseEntity.prototype, "error", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: null, type: mongoose_2.Schema.Types.Date }),
    __metadata("design:type", Date)
], FinanceReleaseEntity.prototype, "releasedAt", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: null, type: mongoose_2.Schema.Types.Date }),
    __metadata("design:type", Date)
], FinanceReleaseEntity.prototype, "attemptedAt", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: () => [], type: [exports.FinanceReleaseReversalSchema] }),
    __metadata("design:type", Array)
], FinanceReleaseEntity.prototype, "reversals", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: () => [], type: [exports.FinanceReleaseHistorySchema] }),
    __metadata("design:type", Array)
], FinanceReleaseEntity.prototype, "history", void 0);
exports.FinanceReleaseEntity = FinanceReleaseEntity = __decorate([
    (0, mongoose_1.Schema)(abstract_entity_1.$collection)
], FinanceReleaseEntity);
//# sourceMappingURL=release.entity.js.map