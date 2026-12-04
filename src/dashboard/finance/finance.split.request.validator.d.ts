import { SettingsOrganizationModeEnum } from "../../settings/organization.enum";
import { AbstractRequestValidator } from "../../abstract.validator";
export declare class DashboardFinanceSplitRequestValidator extends AbstractRequestValidator {
    month?: string;
    mode?: SettingsOrganizationModeEnum;
}
