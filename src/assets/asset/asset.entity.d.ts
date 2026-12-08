import { AbstractEntity } from "../../abstract.entity";
import { AssetType } from "./asset.enum";
export declare class AssetEntity extends AbstractEntity {
    name: string;
    url: string;
    alt?: string;
    weak: boolean;
    type: AssetType;
    size: number;
}
