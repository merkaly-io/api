import { AbstractEntity } from "../abstract.entity";
import { SettingsProviderAccountStatusEnum, SettingsProviderEnum } from './provider.enum';
export declare class SettingsProviderAccountEntity extends AbstractEntity {
    provider: SettingsProviderEnum;
    sellerId: string;
    email?: string;
    label?: string;
    status: SettingsProviderAccountStatusEnum;
    blockedAt?: Date;
    blockedReason?: string;
    accessToken: string;
    refreshToken?: string;
    expiresAt: Date;
    refreshExpiresAt?: Date;
    connectedAt: Date;
}
