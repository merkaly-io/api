import type { SettingsGatewayEnum } from './gateway.enum';
import type { SettingsGatewaySubaccountApprovalEnum, SettingsGatewaySubaccountCompanyTypeEnum, SettingsGatewaySubaccountDocumentStatusEnum, SettingsGatewaySubaccountReadinessEnum, SettingsGatewaySubaccountTypeEnum, SettingsGatewayPixKeyTypeEnum } from './gateway.subaccount.enum';
import type { FinanceBalanceMeta } from "../finance/movement/movement";
export interface SettingsGatewaySubaccountApproval {
    general: SettingsGatewaySubaccountApprovalEnum;
    commercialInfo: SettingsGatewaySubaccountApprovalEnum;
    documentation: SettingsGatewaySubaccountApprovalEnum;
    bankAccountInfo: SettingsGatewaySubaccountApprovalEnum;
}
export type SettingsGatewaySubaccountPixAddressKey = 'ACTIVE' | 'PENDING' | null;
export interface SettingsGatewaySubaccountPixKey {
    type: SettingsGatewayPixKeyTypeEnum;
    value: string;
}
export interface SettingsGatewaySubaccountStoredHolder {
    type: SettingsGatewaySubaccountTypeEnum;
    name: string;
    email: string;
    documentLast4: string;
}
export interface SettingsGatewaySubaccount {
    gateway: SettingsGatewayEnum;
    id: string;
    walletId: string;
    type: SettingsGatewaySubaccountTypeEnum;
    name: string;
    email: string;
    documentLast4: string;
    approval: SettingsGatewaySubaccountApproval | null;
    pixKey: SettingsGatewaySubaccountPixKey | null;
    pixAddressKey: SettingsGatewaySubaccountPixAddressKey;
    createdAt: Date;
    syncedAt: Date;
}
export interface SettingsGatewaySubaccountState {
    account: SettingsGatewaySubaccount | null;
    error: string | null;
}
export interface SettingsGatewaySubaccountSecret {
    credentials: string | null;
    error: string | null;
}
export interface SettingsGatewaySubaccountWithdrawal {
    pixKeyType: SettingsGatewayPixKeyTypeEnum;
    pixKeyMasked: string;
}
export interface SettingsGatewaySubaccountSummary {
    accountId: string;
    walletId: string;
    accountType: SettingsGatewaySubaccountTypeEnum;
    document: string;
    name: string;
    email: string;
    approval: SettingsGatewaySubaccountApproval | null;
    withdrawal: SettingsGatewaySubaccountWithdrawal | null;
    createdAt: Date;
    syncedAt: Date;
}
export interface SettingsGatewaySubaccountStatus {
    configured: boolean;
    connected: boolean;
    provider: SettingsGatewayEnum;
    account: SettingsGatewaySubaccountSummary | null;
    canSell: boolean;
    canWithdraw: boolean;
    kycAction: boolean;
    pixReady: boolean;
    warnings: string[];
    accountError: string | null;
}
export interface SettingsGatewaySubaccountHolder {
    name: string;
    document: string;
    birthDate?: string;
}
export interface SettingsGatewaySubaccountReadiness {
    canSell: boolean;
    payments: SettingsGatewaySubaccountReadinessEnum;
}
export interface SettingsGatewaySubaccountDocument {
    id: string;
    type: string | null;
    title: string | null;
    description: string | null;
    status: SettingsGatewaySubaccountDocumentStatusEnum;
    onboardingUrl: string | null;
    onboardingUrlExpiresAt: Date | null;
}
export interface SettingsGatewaySubaccountOnboarding {
    documents: SettingsGatewaySubaccountDocument[];
    rejectReasons: string | null;
}
export interface SettingsGatewaySubaccountPending {
    amount: number;
    count: number;
    nextCreditDate: string | null;
}
export interface SettingsGatewaySubaccountBalance {
    balance: number;
    pending: SettingsGatewaySubaccountPending | null;
    withdrawable: number;
    withdrawableBeforeDebts: number;
    retained: number;
    debts: number;
    reservedForRefunds: number;
}
export interface SettingsGatewaySubaccountBalanceRead {
    balance: SettingsGatewaySubaccountBalance;
    meta: FinanceBalanceMeta;
}
export interface SettingsGatewayWithdrawableLedger {
    released: number;
    retained: number;
    withdrawn: number;
}
export interface SettingsGatewaySubaccountTransfer {
    id: string;
    amount: number;
    fee: number;
    netAmount: number;
    debtsCollected: number;
    status: string;
    failReason: string | null;
    createdAt: Date | null;
}
export type SettingsGatewayWithdrawalAuthorization = {
    status: 'APPROVED';
} | {
    status: 'REFUSED';
    refuseReason: string;
};
export interface SettingsGatewaySubaccountCommercialInfo {
    accountType: SettingsGatewaySubaccountTypeEnum;
    cpfCnpj: string;
    name: string | null;
    companyName: string | null;
    companyType: SettingsGatewaySubaccountCompanyTypeEnum | null;
    birthDate: string | null;
    email: string | null;
    mobilePhone: string | null;
    incomeValue: number | null;
    address: {
        postalCode: string | null;
        street: string | null;
        number: string | null;
        complement: string | null;
        district: string | null;
        city: string | null;
        state: string | null;
    };
    status: SettingsGatewaySubaccountApprovalEnum | null;
    denialReason: string | null;
}
