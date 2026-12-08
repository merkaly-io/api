import { AbstractRequestValidator } from "../abstract.validator";
import { SettingsProviderAccountStatusEnum } from "./provider.enum";
export declare class CreateSettingsProviderAccountRequestValidator extends AbstractRequestValidator {
    code: string;
    state: string;
}
export declare class UpdateSettingsProviderAccountRequestValidator extends AbstractRequestValidator {
    status?: SettingsProviderAccountStatusEnum;
    label?: string | null;
}
