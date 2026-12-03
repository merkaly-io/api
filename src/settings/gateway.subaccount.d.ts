import type { SettingsGatewayAccountStatusEnum, SettingsGatewayHolderTypeEnum, SettingsGatewayRequirementDueEnum, SettingsGatewaySubaccountReadinessEnum } from './gateway.subaccount.enum';
import type { FinanceBalanceMeta } from "../finance/movement/movement";
export interface SettingsGatewaySubaccountRequirement {
    field: string;
    due: SettingsGatewayRequirementDueEnum;
    failed?: true;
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
    holderType: SettingsGatewayHolderTypeEnum | null;
    canReceive: boolean;
    canWithdraw: boolean;
    requirements: SettingsGatewaySubaccountRequirement[];
    bank: SettingsGatewaySubaccountBank | null;
    createdAt: Date;
    syncedAt: Date;
}
export interface SettingsGatewaySubaccountDisconnection {
    account: string;
    at: Date;
}
export interface SettingsGatewaySubaccountState {
    account: SettingsGatewaySubaccount | null;
    error: string | null;
    disconnection?: SettingsGatewaySubaccountDisconnection | null;
}
export interface SettingsGatewaySubaccountSummary {
    accountId: string;
    email: string;
    status: SettingsGatewayAccountStatusEnum;
    holderType: SettingsGatewayHolderTypeEnum | null;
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
    disconnection: SettingsGatewaySubaccountDisconnection | null;
}
export interface SettingsGatewaySubaccountSession {
    token: string;
    expiresAt: Date;
}
export interface SettingsGatewaySubaccountVerification {
    token: string;
}
export interface SettingsGatewaySubaccountReadiness {
    canSell: boolean;
    payments: SettingsGatewaySubaccountReadinessEnum;
}
export interface SettingsGatewaySubaccountBalance {
    released: number;
    transferred: number;
    inTransit: number;
    inAccount: number;
    retained: number;
    debts: number;
}
export interface SettingsGatewaySubaccountBalanceRead {
    balance: SettingsGatewaySubaccountBalance;
    meta: FinanceBalanceMeta;
}
