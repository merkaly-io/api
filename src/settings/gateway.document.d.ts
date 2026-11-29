import { SettingsGatewayEnum } from './gateway.enum';
import type { SettingsGatewayStoreMethod } from './gateway.charge';
import type { SettingsGatewayPix, SettingsGatewayPixStatus, SettingsGatewaySubaccountApproval, SettingsGatewaySubaccountStoredHolder } from './gateway.subaccount';
export interface SettingsGatewayExternal {
    id: string;
    walletId: string;
    pixStatus: SettingsGatewayPixStatus;
    approval: SettingsGatewaySubaccountApproval | null;
    createdAt: Date;
    syncedAt: Date;
}
export interface SettingsGatewayDocument {
    gateway: SettingsGatewayEnum;
    methods: SettingsGatewayStoreMethod[];
    holder: SettingsGatewaySubaccountStoredHolder | null;
    pix: SettingsGatewayPix | null;
    external: SettingsGatewayExternal | null;
    error: string | null;
}
export declare const DEFAULT_SETTINGS_GATEWAY = SettingsGatewayEnum.ASAAS;
export declare const DEFAULT_SETTINGS_GATEWAY_METHODS: SettingsGatewayStoreMethod[];
