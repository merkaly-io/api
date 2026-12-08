import { AbstractRequestValidator } from "../../abstract.validator";
import { SettingsOrganizationModeEnum } from "../../settings/organization.enum";
import type { DashboardClientPayload } from "./client";
export declare class DashboardSearchClientsRequestValidator extends AbstractRequestValidator {
    page?: number;
    limit?: number;
    q?: string;
}
export declare class DashboardClientParamsRequestValidator extends AbstractRequestValidator {
    client: string;
}
export declare class DashboardUpdateClientRequestValidator extends AbstractRequestValidator implements DashboardClientPayload {
    mode: SettingsOrganizationModeEnum;
}
