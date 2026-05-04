import type {PlanCategoryEnums} from "~/enums/plan_category_enums";

export type Plan = {
    id?: string;
    fa_name?: string;
    en_name?: string;
    price?: number;
    days?: number;
    details?: string[];
    limit?: number;
    describation?: string;
    category?: PlanCategoryEnums;
    created_at?: string;
    updated_at?: string;
};