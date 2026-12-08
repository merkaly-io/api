import { AbstractRequestValidator } from "../../abstract.validator";
import { SettingsOrganizationModeEnum } from "../../settings/tenant.enum";
export declare class DashboardFinanceSplitRequestValidator extends AbstractRequestValidator {
    month?: string;
    mode?: SettingsOrganizationModeEnum;
}
