import {TransactionStatusEnums} from "~/enums/transaction_status_enums";
import type {PlanCategoryEnums} from "~/enums/plan_category_enums";

export type Transaction = {
    id?: string;
    user_id?: string;
    plan_id?: string;
    amount?: number;
    order_id?: string;
    mobile?: string;
    description?: string;
    gateway?: string;
    status_name?: TransactionStatusEnums;
    status_code?: string;
    item_type?: PlanCategoryEnums;
    item_id?: string;
    wallet_id?: string;
    created_at?: string;
    updated_at?: string;
};