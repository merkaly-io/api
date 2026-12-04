"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppSchemas = void 0;
class AppSchemas {
    static get platform() {
        return {
            providerAccounts: 'providers.accounts',
            providerOrders: 'providers.orders',
            providerWaiting: 'providers.waiting',
        };
    }
    static get account() {
        return {
            carts: 'account.carts',
            users: 'account.users',
        };
    }
    static get assets() {
        return {
            files: 'assets.files',
        };
    }
    static get contact() {
        return {
            customers: 'contact.customers',
            newsletters: 'contact.newsletters',
            vendors: 'contact.vendors',
        };
    }
    static get content() {
        return {
            pages: 'content.pages',
        };
    }
    static get finance() {
        return {
            chargebacks: 'finance.chargebacks',
            debts: 'finance.debts',
            payments: 'finance.payments',
            refunds: 'finance.refunds',
            releases: 'finance.releases',
            subscriptions: 'finance.subscriptions',
            taxes: 'finance.taxes',
            withdrawals: 'finance.withdrawals',
        };
    }
    static get catalog() {
        return {
            categories: 'catalog.categories',
            products: 'catalog.products',
            variants: 'catalog.variants',
        };
    }
    static get logistics() {
        return {
            shipments: 'logistics.shipments',
        };
    }
    static get order() {
        return {
            purchaseItems: 'order.purchase.items',
            purchases: 'order.purchases',
            saleItems: 'order.sale.items',
            sales: 'order.sales',
        };
    }
    static get settings() {
        return {
            billing: 'settings.billing',
            billingInvoices: 'settings.billing.invoices',
            billingUsage: 'settings.billing.usage',
            gateways: 'settings.gateways',
            organization: 'settings.organizations',
            providers: 'settings.providers',
        };
    }
}
exports.AppSchemas = AppSchemas;
//# sourceMappingURL=app.schemas.js.map