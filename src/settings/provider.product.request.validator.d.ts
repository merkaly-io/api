import { AbstractRequestValidator } from "../abstract.validator";
export declare class PreviewSettingsProviderProductRequestValidator extends AbstractRequestValidator {
    url: string;
}
export declare class ImportSettingsProviderProductRequestValidator extends PreviewSettingsProviderProductRequestValidator {
    markup?: number;
}
