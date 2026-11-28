import { Schema as MongoSchema } from 'mongoose';
export declare class SettingsProviderAccountEntity {
    email?: string;
    sellerId?: string;
    accessToken: string;
    refreshToken?: string;
    expiresAt: Date;
    refreshExpiresAt?: Date;
    connectedAt: Date;
}
export declare const SettingsProviderAccountSchema: MongoSchema<SettingsProviderAccountEntity, import("mongoose").Model<SettingsProviderAccountEntity, any, any, any, import("mongoose").Document<unknown, any, SettingsProviderAccountEntity, any, {}> & SettingsProviderAccountEntity & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, SettingsProviderAccountEntity, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<SettingsProviderAccountEntity>, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").FlatRecord<SettingsProviderAccountEntity> & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}>;
