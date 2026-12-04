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
exports.OrderPurchaseEntity = exports.OrderPurchaseProviderOrderSchema = exports.OrderPurchaseProviderOrderEntity = exports.OrderPurchaseProviderOrderRequestSchema = exports.OrderPurchaseProviderOrderRequestEntity = exports.OrderPurchaseLogisticsSchema = exports.OrderPurchaseLogisticsEntity = exports.OrderPurchaseProviderOrderPartSchema = exports.OrderPurchaseProviderOrderPartEntity = exports.OrderPurchaseProviderOrderItemSchema = exports.OrderPurchaseProviderOrderItemEntity = exports.OrderPurchaseProviderErrorSchema = exports.OrderPurchaseProviderErrorEntity = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const app_schemas_1 = require("../../app.schemas");
const vendor_entity_1 = require("../../contact/vendor/vendor.entity");
const purchase_item_schema_1 = require("../schemas/purchase.item.schema");
const provider_enum_1 = require("../../settings/provider.enum");
const abstract_entity_1 = require("../../abstract.entity");
const transaction_entity_1 = require("../../transaction.entity");
const purchase_enum_1 = require("./purchase.enum");
const isCentsOrNull = (value) => value == null || Number.isInteger(value);
let OrderPurchaseProviderErrorEntity = class OrderPurchaseProviderErrorEntity {
    code;
    message;
};
exports.OrderPurchaseProviderErrorEntity = OrderPurchaseProviderErrorEntity;
__decorate([
    (0, mongoose_1.Prop)({ default: null, enum: provider_enum_1.SettingsProviderErrorCodeEnum, type: String }),
    __metadata("design:type", String)
], OrderPurchaseProviderErrorEntity.prototype, "code", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, type: String }),
    __metadata("design:type", String)
], OrderPurchaseProviderErrorEntity.prototype, "message", void 0);
exports.OrderPurchaseProviderErrorEntity = OrderPurchaseProviderErrorEntity = __decorate([
    (0, mongoose_1.Schema)({ _id: false, timestamps: false, versionKey: false })
], OrderPurchaseProviderErrorEntity);
exports.OrderPurchaseProviderErrorSchema = mongoose_1.SchemaFactory.createForClass(OrderPurchaseProviderErrorEntity);
let OrderPurchaseProviderOrderItemEntity = class OrderPurchaseProviderOrderItemEntity {
    item;
    quantity;
};
exports.OrderPurchaseProviderOrderItemEntity = OrderPurchaseProviderOrderItemEntity;
__decorate([
    (0, mongoose_1.Prop)({ required: true, type: mongoose_2.Schema.Types.ObjectId }),
    __metadata("design:type", String)
], OrderPurchaseProviderOrderItemEntity.prototype, "item", void 0);
__decorate([
    (0, mongoose_1.Prop)({ min: 1, required: true, type: Number }),
    __metadata("design:type", Number)
], OrderPurchaseProviderOrderItemEntity.prototype, "quantity", void 0);
exports.OrderPurchaseProviderOrderItemEntity = OrderPurchaseProviderOrderItemEntity = __decorate([
    (0, mongoose_1.Schema)({ _id: false, timestamps: false, versionKey: false })
], OrderPurchaseProviderOrderItemEntity);
exports.OrderPurchaseProviderOrderItemSchema = mongoose_1.SchemaFactory.createForClass(OrderPurchaseProviderOrderItemEntity);
let OrderPurchaseProviderOrderPartEntity = class OrderPurchaseProviderOrderPartEntity {
    id;
    status;
    rawStatus;
    items = [];
    productCost;
    shippingCost;
    taxCost;
    cancelledAt;
};
exports.OrderPurchaseProviderOrderPartEntity = OrderPurchaseProviderOrderPartEntity;
__decorate([
    (0, mongoose_1.Prop)({ required: true, type: String }),
    __metadata("design:type", String)
], OrderPurchaseProviderOrderPartEntity.prototype, "id", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: null, enum: [...Object.values(purchase_enum_1.OrderPurchaseStatusEnum), null], type: String }),
    __metadata("design:type", String)
], OrderPurchaseProviderOrderPartEntity.prototype, "status", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: null, type: String }),
    __metadata("design:type", String)
], OrderPurchaseProviderOrderPartEntity.prototype, "rawStatus", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: () => [], type: [exports.OrderPurchaseProviderOrderItemSchema] }),
    __metadata("design:type", Array)
], OrderPurchaseProviderOrderPartEntity.prototype, "items", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: null, min: 0, type: Number, validate: { validator: isCentsOrNull } }),
    __metadata("design:type", Number)
], OrderPurchaseProviderOrderPartEntity.prototype, "productCost", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: null, min: 0, type: Number, validate: { validator: isCentsOrNull } }),
    __metadata("design:type", Number)
], OrderPurchaseProviderOrderPartEntity.prototype, "shippingCost", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: null, min: 0, type: Number, validate: { validator: isCentsOrNull } }),
    __metadata("design:type", Number)
], OrderPurchaseProviderOrderPartEntity.prototype, "taxCost", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: null, type: Date }),
    __metadata("design:type", Date)
], OrderPurchaseProviderOrderPartEntity.prototype, "cancelledAt", void 0);
exports.OrderPurchaseProviderOrderPartEntity = OrderPurchaseProviderOrderPartEntity = __decorate([
    (0, mongoose_1.Schema)({ _id: false, timestamps: false, versionKey: false })
], OrderPurchaseProviderOrderPartEntity);
exports.OrderPurchaseProviderOrderPartSchema = mongoose_1.SchemaFactory.createForClass(OrderPurchaseProviderOrderPartEntity);
let OrderPurchaseLogisticsEntity = class OrderPurchaseLogisticsEntity {
    sku;
    service;
    shipsFrom;
    platformShipping;
};
exports.OrderPurchaseLogisticsEntity = OrderPurchaseLogisticsEntity;
__decorate([
    (0, mongoose_1.Prop)({ required: true, type: String }),
    __metadata("design:type", String)
], OrderPurchaseLogisticsEntity.prototype, "sku", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, type: String }),
    __metadata("design:type", String)
], OrderPurchaseLogisticsEntity.prototype, "service", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: null, type: String }),
    __metadata("design:type", String)
], OrderPurchaseLogisticsEntity.prototype, "shipsFrom", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: false, type: Boolean }),
    __metadata("design:type", Boolean)
], OrderPurchaseLogisticsEntity.prototype, "platformShipping", void 0);
exports.OrderPurchaseLogisticsEntity = OrderPurchaseLogisticsEntity = __decorate([
    (0, mongoose_1.Schema)({ _id: false, timestamps: false, versionKey: false })
], OrderPurchaseLogisticsEntity);
exports.OrderPurchaseLogisticsSchema = mongoose_1.SchemaFactory.createForClass(OrderPurchaseLogisticsEntity);
let OrderPurchaseProviderOrderRequestEntity = class OrderPurchaseProviderOrderRequestEntity {
    reference;
    skus = [];
    orderIds = [];
    account;
};
exports.OrderPurchaseProviderOrderRequestEntity = OrderPurchaseProviderOrderRequestEntity;
__decorate([
    (0, mongoose_1.Prop)({ required: true, type: String }),
    __metadata("design:type", String)
], OrderPurchaseProviderOrderRequestEntity.prototype, "reference", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: () => [], type: [String] }),
    __metadata("design:type", Array)
], OrderPurchaseProviderOrderRequestEntity.prototype, "skus", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: () => [], type: [String] }),
    __metadata("design:type", Array)
], OrderPurchaseProviderOrderRequestEntity.prototype, "orderIds", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: null, type: String }),
    __metadata("design:type", String)
], OrderPurchaseProviderOrderRequestEntity.prototype, "account", void 0);
exports.OrderPurchaseProviderOrderRequestEntity = OrderPurchaseProviderOrderRequestEntity = __decorate([
    (0, mongoose_1.Schema)({ _id: false, timestamps: false, versionKey: false })
], OrderPurchaseProviderOrderRequestEntity);
exports.OrderPurchaseProviderOrderRequestSchema = mongoose_1.SchemaFactory.createForClass(OrderPurchaseProviderOrderRequestEntity);
let OrderPurchaseProviderOrderEntity = class OrderPurchaseProviderOrderEntity {
    provider;
    orderIds = [];
    requests = [];
    orders = [];
    account;
    reference;
    rawStatus;
    placedAt;
    syncedAt;
    payExpiryDate;
    error;
    paidAfterCancelAt;
};
exports.OrderPurchaseProviderOrderEntity = OrderPurchaseProviderOrderEntity;
__decorate([
    (0, mongoose_1.Prop)({ enum: provider_enum_1.SettingsProviderEnum, required: true, type: String }),
    __metadata("design:type", String)
], OrderPurchaseProviderOrderEntity.prototype, "provider", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: () => [], type: [String] }),
    __metadata("design:type", Array)
], OrderPurchaseProviderOrderEntity.prototype, "orderIds", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: () => [], type: [exports.OrderPurchaseProviderOrderRequestSchema] }),
    __metadata("design:type", Array)
], OrderPurchaseProviderOrderEntity.prototype, "requests", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: () => [], type: [exports.OrderPurchaseProviderOrderPartSchema] }),
    __metadata("design:type", Array)
], OrderPurchaseProviderOrderEntity.prototype, "orders", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: null, type: String }),
    __metadata("design:type", String)
], OrderPurchaseProviderOrderEntity.prototype, "account", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: null, type: String }),
    __metadata("design:type", String)
], OrderPurchaseProviderOrderEntity.prototype, "reference", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: null, type: String }),
    __metadata("design:type", String)
], OrderPurchaseProviderOrderEntity.prototype, "rawStatus", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, type: Date }),
    __metadata("design:type", Date)
], OrderPurchaseProviderOrderEntity.prototype, "placedAt", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: null, type: Date }),
    __metadata("design:type", Date)
], OrderPurchaseProviderOrderEntity.prototype, "syncedAt", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: null, type: Date }),
    __metadata("design:type", Date)
], OrderPurchaseProviderOrderEntity.prototype, "payExpiryDate", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: null, type: exports.OrderPurchaseProviderErrorSchema }),
    __metadata("design:type", OrderPurchaseProviderErrorEntity)
], OrderPurchaseProviderOrderEntity.prototype, "error", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: null, type: Date }),
    __metadata("design:type", Date)
], OrderPurchaseProviderOrderEntity.prototype, "paidAfterCancelAt", void 0);
exports.OrderPurchaseProviderOrderEntity = OrderPurchaseProviderOrderEntity = __decorate([
    (0, mongoose_1.Schema)({ _id: false, timestamps: false, versionKey: false })
], OrderPurchaseProviderOrderEntity);
exports.OrderPurchaseProviderOrderSchema = mongoose_1.SchemaFactory.createForClass(OrderPurchaseProviderOrderEntity);
let OrderPurchaseEntity = class OrderPurchaseEntity extends transaction_entity_1.TransactionEntity {
    vendor;
    sale;
    items = [];
    shippingCost;
    taxCost;
    chargedAt;
    logistics = [];
    providerOrder;
};
exports.OrderPurchaseEntity = OrderPurchaseEntity;
__decorate([
    (0, mongoose_1.Prop)({ default: null, ref: app_schemas_1.AppSchemas.contact.vendors, type: mongoose_2.Schema.Types.ObjectId }),
    __metadata("design:type", vendor_entity_1.ContactVendorEntity)
], OrderPurchaseEntity.prototype, "vendor", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: null, ref: app_schemas_1.AppSchemas.order.sales, type: mongoose_2.Schema.Types.ObjectId }),
    __metadata("design:type", Function)
], OrderPurchaseEntity.prototype, "sale", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        default: () => [],
        type: [purchase_item_schema_1.OrderPurchaseItemSchema.schema],
        validate: {
            message: 'Purchase items cannot be empty',
            validator: (items = []) => items.length > 0,
        },
    }),
    __metadata("design:type", Array)
], OrderPurchaseEntity.prototype, "items", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        default: null,
        min: 0,
        type: Number,
        validate: { validator: (value) => value == null || Number.isInteger(value) },
    }),
    __metadata("design:type", Number)
], OrderPurchaseEntity.prototype, "shippingCost", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        default: null,
        min: 0,
        type: Number,
        validate: { validator: (value) => value == null || Number.isInteger(value) },
    }),
    __metadata("design:type", Number)
], OrderPurchaseEntity.prototype, "taxCost", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: null, type: Date }),
    __metadata("design:type", Date)
], OrderPurchaseEntity.prototype, "chargedAt", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: () => [], type: [exports.OrderPurchaseLogisticsSchema] }),
    __metadata("design:type", Array)
], OrderPurchaseEntity.prototype, "logistics", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: null, type: exports.OrderPurchaseProviderOrderSchema }),
    __metadata("design:type", OrderPurchaseProviderOrderEntity)
], OrderPurchaseEntity.prototype, "providerOrder", void 0);
exports.OrderPurchaseEntity = OrderPurchaseEntity = __decorate([
    (0, mongoose_1.Schema)(abstract_entity_1.$collection)
], OrderPurchaseEntity);
//# sourceMappingURL=purchase.entity.js.map