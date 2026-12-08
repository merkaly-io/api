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
exports.TransactionEntity = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const app_schemas_1 = require("./app.schemas");
const abstract_entity_1 = require("./abstract.entity");
const user_entity_1 = require("./account/user/user.entity");
const payment_entity_1 = require("./finance/payment/payment.entity");
const EDITABLE_STATUSES = new Set(['AWAITING_PAYMENT', 'TO_PLACE']);
class TransactionEntity extends abstract_entity_1.AbstractEntity {
    user;
    notes;
    status;
    items = [];
    number;
    pricing;
    payment;
    capabilities;
    history = [];
}
exports.TransactionEntity = TransactionEntity;
__decorate([
    (0, mongoose_1.Prop)({ default: null, ref: app_schemas_1.AppSchemas.account.users, type: String }),
    __metadata("design:type", user_entity_1.AccountUserEntity)
], TransactionEntity.prototype, "user", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, trim: true }),
    __metadata("design:type", String)
], TransactionEntity.prototype, "notes", void 0);
__decorate([
    (0, mongoose_1.Virtual)({
        get: function () {
            const items = this.items;
            const subtotal = items.reduce((sum, item) => sum + item.get('price.total'), 0);
            const units = items.reduce((sum, it) => sum + Number(it.quantity || 0), 0);
            const delivery = this.delivery;
            const shipping = Number(delivery?.shippingPrice) || 0;
            const taxes = Number(delivery?.taxes) || 0;
            const serviceFee = Number(this.serviceFee) || 0;
            const processingFee = Number(this.processingFee) || 0;
            const total = subtotal + shipping + taxes + serviceFee + processingFee;
            return { processingFee, serviceFee, shipping, subtotal, taxes, total, units };
        },
    }),
    __metadata("design:type", Object)
], TransactionEntity.prototype, "pricing", void 0);
__decorate([
    (0, mongoose_1.Virtual)({
        options: {
            foreignField: 'order',
            justOne: true,
            localField: '_id',
            ref: app_schemas_1.AppSchemas.finance.payments,
        },
    }),
    __metadata("design:type", payment_entity_1.FinancePaymentEntity)
], TransactionEntity.prototype, "payment", void 0);
__decorate([
    (0, mongoose_1.Virtual)({
        get: function () {
            const editable = EDITABLE_STATUSES.has(this.status);
            return {
                addItems: editable,
                deleteItems: editable && this.items.length > 1,
                editItems: editable,
            };
        },
    }),
    __metadata("design:type", Object)
], TransactionEntity.prototype, "capabilities", void 0);
//# sourceMappingURL=transaction.entity.js.map