import type { SettingsGatewayAccountStatusEnum, SettingsGatewayRequirementDueEnum, SettingsGatewaySubaccountReadinessEnum } from './gateway.subaccount.enum';
import type { FinanceBalanceMeta } from "../finance/movement/movement";
export interface SettingsGatewaySubaccountRequirement {
    field: string;
    due: SettingsGatewayRequirementDueEnum;
}
export interface SettingsGatewaySubaccountBank {
    last4: string;
    bankName: string;
}
export interface SettingsGatewaySubaccountStoredHolder {
    email: string;
}
export interface SettingsGatewaySubaccount {
    id: string;
    email: string;
    status: SettingsGatewayAccountStatusEnum;
    canReceive: boolean;
    canWithdraw: boolean;
    requirements: SettingsGatewaySubaccountRequirement[];
    bank: SettingsGatewaySubaccountBank | null;
    createdAt: Date;
    syncedAt: Date;
}
export interface SettingsGatewaySubaccountState {
    account: SettingsGatewaySubaccount | null;
    error: string | null;
}
export interface SettingsGatewaySubaccountSummary {
    accountId: string;
    email: string;
    status: SettingsGatewayAccountStatusEnum;
    requirements: SettingsGatewaySubaccountRequirement[];
    bank: SettingsGatewaySubaccountBank | null;
    createdAt: Date;
    syncedAt: Date;
}
export interface SettingsGatewaySubaccountStatus {
    configured: boolean;
    connected: boolean;
    account: SettingsGatewaySubaccountSummary | null;
    canSell: boolean;
    canWithdraw: boolean;
    kycAction: boolean;
    warnings: string[];
    accountError: string | null;
}
export interface SettingsGatewaySubaccountSession {
    token: string;
    expiresAt: Date;
}
export interface SettingsGatewaySubaccountReadiness {
    canSell: boolean;
    payments: SettingsGatewaySubaccountReadinessEnum;
}
export interface SettingsGatewaySubaccountBalance {
    balance: number;
    pending: null;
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
export interface SettingsGatewaySubaccountTransfer {
    id: string;
    amount: number;
    fee: number;
    netAmount: number;
    status: string;
    failReason: string | null;
    arrivesAt: Date | null;
    createdAt: Date | null;
}
