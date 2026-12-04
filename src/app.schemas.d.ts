export declare abstract class AppSchemas {
    static get platform(): {
        providerAccounts: string;
        providerOrders: string;
        providerWaiting: string;
    };
    static get account(): {
        carts: string;
        users: string;
    };
    static get assets(): {
        files: string;
    };
    static get contact(): {
        customers: string;
        newsletters: string;
        vendors: string;
    };
    static get content(): {
        pages: string;
    };
    static get finance(): {
        chargebacks: string;
        debts: string;
        payments: string;
        refunds: string;
        releases: string;
        subscriptions: string;
        taxes: string;
        withdrawals: string;
    };
    static get catalog(): {
        categories: string;
        products: string;
        variants: string;
    };
    static get logistics(): {
        shipments: string;
    };
    static get order(): {
        purchaseItems: string;
        purchases: string;
        saleItems: string;
        sales: string;
    };
    static get settings(): {
        billing: string;
        billingInvoices: string;
        billingUsage: string;
        gateways: string;
        organization: string;
        providers: string;
    };
}
