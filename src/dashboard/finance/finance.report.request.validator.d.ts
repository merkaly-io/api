import { SettingsOrganizationModeEnum } from "../../settings/tenant.enum";
import { FinancePaymentReportRangeRequestValidator } from "../../finance/payment/report.request.validator";
export declare class DashboardFinanceReportRequestValidator extends FinancePaymentReportRangeRequestValidator {
    mode?: SettingsOrganizationModeEnum;
}
