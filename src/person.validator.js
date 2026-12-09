"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BIRTH_DATE_MIN_AGE = void 0;
exports.isCpf = isCpf;
exports.IsCpf = IsCpf;
exports.isBirthDate = isBirthDate;
exports.IsBirthDate = IsBirthDate;
exports.isFullName = isFullName;
const brazilian_utils_1 = require("@brazilian-utils/brazilian-utils");
const class_validator_1 = require("class-validator");
function isCpf(value) {
    return typeof value === 'string' && /^\d{11}$/.test(value) && (0, brazilian_utils_1.isValidCpf)(value);
}
function IsCpf() {
    return (0, class_validator_1.ValidateBy)({
        name: 'isCpf',
        validator: {
            defaultMessage: () => '$property must be a valid CPF',
            validate: isCpf,
        },
    });
}
exports.BIRTH_DATE_MIN_AGE = 16;
function isBirthDate(value, today = new Date()) {
    const [, y, m, d] = (typeof value === 'string' && value.match(/^(\d{4})-(\d{2})-(\d{2})$/)) || [];
    if (!y)
        return false;
    const [year, month, day] = [Number(y), Number(m), Number(d)];
    const date = new Date(Date.UTC(year, month - 1, day));
    if (date.getUTCFullYear() !== year ||
        date.getUTCMonth() !== month - 1 ||
        date.getUTCDate() !== day) {
        return false;
    }
    const anniversaryPassed = today.getUTCMonth() > month - 1 ||
        (today.getUTCMonth() === month - 1 && today.getUTCDate() >= day);
    const age = today.getUTCFullYear() - year - (anniversaryPassed ? 0 : 1);
    return age >= exports.BIRTH_DATE_MIN_AGE;
}
function IsBirthDate() {
    return (0, class_validator_1.ValidateBy)({
        name: 'isBirthDate',
        validator: {
            defaultMessage: () => `$property must be a real date (YYYY-MM-DD) of someone aged ${exports.BIRTH_DATE_MIN_AGE} or older`,
            validate: (value) => isBirthDate(value),
        },
    });
}
function isFullName(value) {
    return typeof value === 'string' && value.trim().split(/\s+/).filter(Boolean).length >= 2;
}
//# sourceMappingURL=person.validator.js.map