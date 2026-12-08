import { SearchValidator } from "../../abstract.validator";
import { OrderBuyerStageEnum } from "./fulfillment.enum";
import type { OrderSaleEntity } from "./sale.entity";
export declare class SearchBuyerOrdersRequestValidator extends SearchValidator<OrderSaleEntity> {
    stage?: OrderBuyerStageEnum;
}
