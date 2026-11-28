import { AbstractEntity } from "../abstract.entity";
import { SettingsProviderEnum } from './provider.enum';
import { SettingsProviderAccountEntity } from './provider.account.entity';
export declare class SettingsProviderEntity extends AbstractEntity {
    provider: SettingsProviderEnum;
    account?: SettingsProviderAccountEntity;
}
