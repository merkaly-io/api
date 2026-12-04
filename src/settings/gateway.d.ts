export type SettingsGatewayMethod = 'CARD' | 'BOLETO' | 'PIX';
export type SettingsGatewayMetadata = Record<string, string>;
export type SettingsGatewayMode = 'test' | 'live';
export type SettingsGatewayErrorCode = 'VALIDATION' | 'IDEMPOTENCY_CONFLICT' | 'REFUSED' | 'CHARGE_NOT_FOUND' | 'REFUND_NOT_FOUND' | 'RELEASE_NOT_FOUND' | 'DISPUTE_NOT_FOUND' | 'ACCOUNT_NOT_FOUND' | 'PAYOUT_NOT_FOUND' | 'CUSTOMER_NOT_FOUND' | 'SUBSCRIPTION_NOT_FOUND' | 'INVOICE_NOT_FOUND' | 'METHOD_UNAVAILABLE' | 'PAYER_TAX_ID_INVALID' | 'ACCOUNT_NOT_READY' | 'INSUFFICIENT_BALANCE' | 'MODE_REQUIRED' | 'MODE_NOT_CONFIGURED' | 'NOT_CONFIGURED' | 'RATE_LIMITED' | 'PROVIDER_UNAVAILABLE';
export interface SettingsGatewayAddress {
    postalCode: string;
    street: string;
    number: string;
    complement?: string;
    district: string;
    city: string;
    state: string;
}
export interface SettingsGatewayPayer {
    name: string;
    email: string;
    taxId: string;
    address?: SettingsGatewayAddress;
}
export interface SettingsGatewayChargeCreateRequest {
    metadata: SettingsGatewayMetadata;
    idempotencyKey: string;
    amount: number;
    method: SettingsGatewayMethod;
    description: string;
    payer: SettingsGatewayPayer;
    expiresInDays?: number;
    account?: string;
    customer?: string;
}
export interface SettingsGatewayChargeRequest {
    charge: string;
}
export interface SettingsGatewayChargeAmountUpdate {
    charge: string;
    amount: number;
}
export interface SettingsGatewayChargeSearchRequest {
    metadata: SettingsGatewayMetadata;
}
export type SettingsGatewayChargeStatus = 'PENDING' | 'PAID' | 'FAILED' | 'EXPIRED' | 'CANCELLED' | 'REFUNDED' | 'DISPUTED';
export interface SettingsGatewayChargeConfirmation {
    token: string;
}
export interface SettingsGatewayChargeVoucher {
    url: string;
    code: string;
    expiresAt: Date | string;
}
export interface SettingsGatewayCharge {
    id: string;
    metadata: SettingsGatewayMetadata;
    method: SettingsGatewayMethod;
    amount: number;
    refunded: number;
    status: SettingsGatewayChargeStatus;
    fee: number | null;
    availableAt: Date | string | null;
    confirmation: SettingsGatewayChargeConfirmation | null;
    voucher: SettingsGatewayChargeVoucher | null;
    paidAt: Date | string | null;
}
export interface SettingsGatewayCustomerCreateRequest {
    metadata: SettingsGatewayMetadata;
    idempotencyKey: string;
    email: string;
    name?: string;
    phone?: string;
}
export interface SettingsGatewayCustomerUpdateRequest {
    customer: string;
    email?: string;
    name?: string;
    phone?: string;
}
export interface SettingsGatewayCustomer {
    id: string;
    metadata: SettingsGatewayMetadata;
    email: string | null;
    name: string | null;
    phone: string | null;
}
export interface SettingsGatewayRefundCreateRequest {
    metadata: SettingsGatewayMetadata;
    idempotencyKey: string;
    charge: string;
    amount: number;
}
export interface SettingsGatewayRefundRequest {
    refund: string;
}
export type SettingsGatewayRefundStatus = 'PENDING' | 'SUCCEEDED' | 'FAILED';
export interface SettingsGatewayRefund {
    id: string;
    metadata: SettingsGatewayMetadata;
    charge: string;
    amount: number;
    status: SettingsGatewayRefundStatus;
}
export interface SettingsGatewayReleaseCreateRequest {
    metadata: SettingsGatewayMetadata;
    idempotencyKey: string;
    charge: string;
    account: string;
    amount: number;
    commission?: number;
}
export interface SettingsGatewayReleaseReverseRequest {
    metadata: SettingsGatewayMetadata;
    idempotencyKey: string;
    release: string;
    amount: number;
}
export interface SettingsGatewayReleaseRequest {
    release: string;
}
export interface SettingsGatewayRelease {
    id: string;
    metadata: SettingsGatewayMetadata;
    charge: string;
    account: string;
    amount: number;
    commission: number;
    reversed: number;
    createdAt: Date | string;
}
export interface SettingsGatewayReleaseReversal {
    id: string;
    metadata: SettingsGatewayMetadata;
    release: string;
    amount: number;
}
export interface SettingsGatewayDisputeRequest {
    dispute: string;
}
export interface SettingsGatewayDisputeEvidence {
    text: string;
    files?: SettingsGatewayFile[];
}
export interface SettingsGatewayDisputeEvidenceRequest {
    dispute: string;
    evidence: SettingsGatewayDisputeEvidence;
}
export type SettingsGatewayDisputeStatus = 'OPEN' | 'UNDER_REVIEW' | 'WON' | 'LOST';
export interface SettingsGatewayDispute {
    id: string;
    charge: string;
    amount: number;
    reason: string;
    status: SettingsGatewayDisputeStatus;
    respondBy: Date | string | null;
}
export interface SettingsGatewayAccountCreateRequest {
    metadata: SettingsGatewayMetadata;
    idempotencyKey: string;
    email: string;
    site?: string;
    name?: string;
}
export interface SettingsGatewayAccountRequest {
    account: string;
}
export interface SettingsGatewayFile {
    name: string;
    type: string;
    base64: string;
}
export type SettingsGatewayAccountStatus = 'PENDING' | 'ACTIVE' | 'RESTRICTED' | 'REJECTED';
export type SettingsGatewayRequirementDue = 'NOW' | 'LATER' | 'OVERDUE';
export interface SettingsGatewayRequirement {
    field: string;
    due: SettingsGatewayRequirementDue;
    failed?: true;
}
export interface SettingsGatewayAccountBank {
    last4: string;
    bankName: string;
}
export type SettingsGatewayHolderType = 'INDIVIDUAL' | 'COMPANY';
export interface SettingsGatewayAccount {
    id: string;
    metadata: SettingsGatewayMetadata;
    status: SettingsGatewayAccountStatus;
    holderType: SettingsGatewayHolderType | null;
    canReceive: boolean;
    canWithdraw: boolean;
    requirements: SettingsGatewayRequirement[];
    bank: SettingsGatewayAccountBank | null;
}
export interface SettingsGatewayAccountAddress extends Omit<SettingsGatewayAddress, 'number'> {
    number?: string;
}
export interface SettingsGatewayAccountPerson {
    name: string;
    taxId: string;
    birthDate: string;
    email: string;
    phone: string;
    address: SettingsGatewayAccountAddress;
    politicallyExposed: boolean;
}
export interface SettingsGatewayAccountRepresentative extends SettingsGatewayAccountPerson {
    title: string;
}
export interface SettingsGatewayAccountCompany {
    name: string;
    taxId: string;
    phone: string;
    address: SettingsGatewayAccountAddress;
}
export interface SettingsGatewayAccountBankDetails {
    bankCode: string;
    branch: string;
    number: string;
    holderName: string;
}
export interface SettingsGatewayAccountUpdate {
    holderType?: SettingsGatewayHolderType;
    individual?: SettingsGatewayAccountPerson;
    company?: SettingsGatewayAccountCompany;
    representative?: SettingsGatewayAccountRepresentative;
    monthlyRevenue?: number;
    bank?: SettingsGatewayAccountBankDetails;
    name?: string;
}
export interface SettingsGatewayAccountUpdateRequest {
    account: string;
    update: SettingsGatewayAccountUpdate;
}
export type SettingsGatewayAccountFilePurpose = 'IDENTITY_FRONT' | 'IDENTITY_BACK' | 'ADDRESS_PROOF' | 'COMPANY_REGISTRATION';
export interface SettingsGatewayAccountFileRequest {
    account: string;
    purpose: SettingsGatewayAccountFilePurpose;
    file: SettingsGatewayFile;
}
export interface SettingsGatewayAccountAcceptanceRequest {
    account: string;
    date: Date | string;
    ip: string;
    userAgent?: string;
}
export interface SettingsGatewayAccountVerification {
    token: string;
}
export interface SettingsGatewayPayoutRequest {
    account: string;
    payout: string;
}
export type SettingsGatewayPayoutStatus = 'PENDING' | 'IN_TRANSIT' | 'PAID' | 'FAILED' | 'CANCELLED';
export interface SettingsGatewayPayout {
    id: string;
    metadata: SettingsGatewayMetadata;
    account: string;
    amount: number;
    status: SettingsGatewayPayoutStatus;
    arrivesAt: Date | string | null;
}
export interface SettingsGatewayBalanceRequest {
    account?: string;
    mode?: SettingsGatewayMode;
}
export interface SettingsGatewayBalance {
    available: number;
    pending: number;
}
export interface SettingsGatewayEventMode {
    mode: SettingsGatewayMode;
}
export interface SettingsGatewayChargeEvent extends SettingsGatewayEventMode {
    charge: string;
    metadata: SettingsGatewayMetadata;
    amount: number;
    fee: number | null;
    availableAt: Date | string | null;
}
export interface SettingsGatewayRefundEvent extends SettingsGatewayEventMode {
    refund: string;
    metadata: SettingsGatewayMetadata;
    charge: string;
    amount: number;
}
export interface SettingsGatewayDisputeEvent extends SettingsGatewayEventMode {
    dispute: string;
    charge: string;
    metadata: SettingsGatewayMetadata;
    amount: number;
    status: SettingsGatewayDisputeStatus;
    respondBy: Date | null;
}
export interface SettingsGatewayAccountEvent extends SettingsGatewayEventMode {
    account: string;
    metadata: SettingsGatewayMetadata;
    status: SettingsGatewayAccountStatus;
    canReceive: boolean;
    canWithdraw: boolean;
}
export interface SettingsGatewayAccountRemovedEvent extends SettingsGatewayEventMode {
    account: string;
}
export interface SettingsGatewayPayoutEvent extends SettingsGatewayEventMode {
    payout: string;
    account: string;
    metadata: SettingsGatewayMetadata;
    amount: number;
    status: SettingsGatewayPayoutStatus;
    arrivesAt: Date | string | null;
}
export type SettingsGatewayBillingPlan = 'VARIABLE';
export type SettingsGatewayBillingMetric = 'UNIQUE_PRODUCT_SOLD';
export type SettingsGatewaySubscriptionStatus = 'INCOMPLETE' | 'ACTIVE' | 'PAST_DUE' | 'UNPAID' | 'PAUSED' | 'CANCELLED';
export type SettingsGatewayInvoiceStatus = 'DRAFT' | 'OPEN' | 'PAID' | 'UNCOLLECTIBLE' | 'VOID';
export interface SettingsGatewayCard {
    id: string;
    brand: string;
    last4: string;
    expMonth: number;
    expYear: number;
}
export interface SettingsGatewaySetupIntentCreateRequest {
    metadata: SettingsGatewayMetadata;
    idempotencyKey: string;
    account: string;
}
export interface SettingsGatewaySetupIntent {
    id: string;
    metadata: SettingsGatewayMetadata;
    account: string;
    status: 'PENDING' | 'SUCCEEDED' | 'CANCELLED';
    token: string | null;
}
export interface SettingsGatewayBillingCustomerUpdateRequest {
    account: string;
    card: string;
}
export interface SettingsGatewayBillingCustomer {
    account: string;
    card: SettingsGatewayCard | null;
}
export interface SettingsGatewaySubscriptionCreateRequest {
    metadata: SettingsGatewayMetadata;
    idempotencyKey: string;
    account: string;
    plan: SettingsGatewayBillingPlan;
}
export interface SettingsGatewaySubscriptionRequest {
    subscription: string;
}
export interface SettingsGatewaySubscription {
    id: string;
    metadata: SettingsGatewayMetadata;
    account: string;
    plan: SettingsGatewayBillingPlan | null;
    status: SettingsGatewaySubscriptionStatus;
    currentPeriodStart: Date | string | null;
    currentPeriodEnd: Date | string | null;
    cancelledAt: Date | string | null;
    createdAt: Date | string;
}
export interface SettingsGatewayUsageCreateRequest {
    account: string;
    metric: SettingsGatewayBillingMetric;
    identifier: string;
    value?: number;
    occurredAt?: Date | string;
}
export interface SettingsGatewayUsage {
    identifier: string;
    account: string;
    metric: SettingsGatewayBillingMetric;
    value: number;
    duplicate: boolean;
}
export interface SettingsGatewaySubscriptionUsage {
    subscription: string;
    metric: SettingsGatewayBillingMetric;
    periodStart: Date | string;
    periodEnd: Date | string;
    units: number;
    unitAmount: number;
    amount: number;
}
export interface SettingsGatewayInvoiceSearchRequest {
    account: string;
    limit?: number;
}
export interface SettingsGatewayInvoice {
    id: string;
    metadata: SettingsGatewayMetadata;
    account: string;
    subscription: string | null;
    number: string | null;
    status: SettingsGatewayInvoiceStatus;
    amount: number;
    paid: number;
    periodStart: Date | string | null;
    periodEnd: Date | string | null;
    createdAt: Date | string;
    paidAt: Date | string | null;
    url: string | null;
}
export interface SettingsGatewayCardEvent extends SettingsGatewayEventMode {
    account: string;
    metadata: SettingsGatewayMetadata;
    setupIntent: string;
    card: SettingsGatewayCard;
}
export interface SettingsGatewaySubscriptionEvent extends SettingsGatewayEventMode {
    subscription: string;
    account: string;
    metadata: SettingsGatewayMetadata;
    plan: SettingsGatewayBillingPlan | null;
    status: SettingsGatewaySubscriptionStatus;
    currentPeriodStart: Date | string | null;
    currentPeriodEnd: Date | string | null;
    cancelledAt: Date | string | null;
}
export interface SettingsGatewayInvoiceEvent extends SettingsGatewayEventMode {
    invoice: string;
    account: string;
    subscription: string | null;
    metadata: SettingsGatewayMetadata;
    number: string | null;
    status: SettingsGatewayInvoiceStatus;
    amount: number;
    paid: number;
    periodStart: Date | string | null;
    periodEnd: Date | string | null;
    paidAt: Date | string | null;
    url: string | null;
}
