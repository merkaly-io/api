import { AbstractRequestValidator } from "../abstract.validator";
import { SettingsBillingPlanEnum } from "./tenant.enum";
export declare class AdminUpdateBillingPlanRequestValidator extends AbstractRequestValidator {
    plan: SettingsBillingPlanEnum;
}
