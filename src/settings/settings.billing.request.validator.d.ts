import { AbstractRequestValidator } from "../abstract.validator";
import { SettingsBillingPlanEnum } from "./billing.enum";
export declare class AdminUpdateBillingPlanRequestValidator extends AbstractRequestValidator {
    plan: SettingsBillingPlanEnum;
}
