import { AbstractRequestValidator } from "../abstract.validator";
import { SettingsGatewayEnum } from './gateway.enum';
import type { SettingsGatewayStoreMethod } from './gateway.charge';
import type { SettingsGatewayConfig, SettingsGatewayMethods } from './gateway.config';
export declare class UpdateSettingsGatewayMethodsRequestValidator extends AbstractRequestValidator implements SettingsGatewayMethods {
    gateway: SettingsGatewayEnum;
    methods: SettingsGatewayStoreMethod[];
}
export declare class UpdateSettingsGatewayConfigRequestValidator extends AbstractRequestValidator implements SettingsGatewayConfig {
    primary: SettingsGatewayEnum;
    fallback: SettingsGatewayEnum[];
    methods: UpdateSettingsGatewayMethodsRequestValidator[];
}
