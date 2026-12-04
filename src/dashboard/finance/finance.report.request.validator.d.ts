import { FinancePaymentReportRangeRequestValidator } from "../../finance/payment/report.request.validator";
import { SettingsOrganizationModeEnum } from "../../settings/organization.enum";
export declare class DashboardFinanceReportRequestValidator extends FinancePaymentReportRangeRequestValidator {
    mode?: SettingsOrganizationModeEnum;
}
