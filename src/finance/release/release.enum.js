"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FINANCE_RELEASE_SENT_STATUSES = exports.FinanceReleaseStatusEnum = void 0;
var FinanceReleaseStatusEnum;
(function (FinanceReleaseStatusEnum) {
    FinanceReleaseStatusEnum["PENDING"] = "PENDING";
    FinanceReleaseStatusEnum["RELEASED"] = "RELEASED";
    FinanceReleaseStatusEnum["FAILED"] = "FAILED";
    FinanceReleaseStatusEnum["REVERSED"] = "REVERSED";
})(FinanceReleaseStatusEnum || (exports.FinanceReleaseStatusEnum = FinanceReleaseStatusEnum = {}));
exports.FINANCE_RELEASE_SENT_STATUSES = [
    FinanceReleaseStatusEnum.RELEASED,
    FinanceReleaseStatusEnum.REVERSED,
];
//# sourceMappingURL=release.enum.js.map