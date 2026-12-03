import { SettingsBillingPlanEnum } from "./billing.enum";
import { AbstractRequestValidator } from "../abstract.validator";
export declare class AdminUpdateBillingPlanRequestValidator extends AbstractRequestValidator {
    plan: SettingsBillingPlanEnum;
}
