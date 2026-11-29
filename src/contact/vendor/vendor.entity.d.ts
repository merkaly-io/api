import { ContactEntity } from "../../contact.entity";
import type { SettingsProviderEntity } from "../../settings/provider.entity";
export declare class ContactVendorEntity extends ContactEntity {
    provider: SettingsProviderEntity;
    externalId: string;
}
