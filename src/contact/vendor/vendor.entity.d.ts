import { ContactEntity } from "../../contact.entity";
import type { SettingsProviderEntity } from "../../settings/provider.entity";
export declare class ContactVendorEntity extends ContactEntity {
    supplier: SettingsProviderEntity;
    externalId: string;
}
