import { AbstractRequestValidator } from "../../abstract.validator";
import type { AccountUserEntity } from "./user.entity";
export declare class UpdateUserRequestValidator extends AbstractRequestValidator {
    name: string;
    phone?: string;
    locale?: string;
    constructor(user?: AccountUserEntity);
}
