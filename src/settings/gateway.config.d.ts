import type { SettingsGatewayStoreMethod } from './gateway.charge';
import type { SettingsGatewayEnum } from './gateway.enum';
export interface SettingsGatewayMethods {
    gateway: SettingsGatewayEnum;
    methods: SettingsGatewayStoreMethod[];
}
export interface SettingsGatewayConfig {
    primary: SettingsGatewayEnum;
    fallback: SettingsGatewayEnum[];
    methods: SettingsGatewayMethods[];
}
