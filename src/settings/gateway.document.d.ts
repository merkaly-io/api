import type { SettingsGatewayStoreMethod } from './gateway.charge';
import type { SettingsGatewaySubaccount, SettingsGatewaySubaccountStoredHolder } from './gateway.subaccount';
export type SettingsGatewayExternal = Pick<SettingsGatewaySubaccount, 'bank' | 'canReceive' | 'canWithdraw' | 'createdAt' | 'holderType' | 'id' | 'requirements' | 'status' | 'syncedAt'>;
export interface SettingsGatewayDocument {
    methods: SettingsGatewayStoreMethod[];
    holder: SettingsGatewaySubaccountStoredHolder | null;
    external: SettingsGatewayExternal | null;
    error: string | null;
}
export declare const DEFAULT_SETTINGS_GATEWAY_METHODS: SettingsGatewayStoreMethod[];
