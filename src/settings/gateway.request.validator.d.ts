import { AbstractRequestValidator } from "../abstract.validator";
import type { SettingsGatewayStoreMethod } from './gateway.charge';
export declare class UpdateSettingsGatewayRequestValidator extends AbstractRequestValidator {
    methods: SettingsGatewayStoreMethod[];
}
