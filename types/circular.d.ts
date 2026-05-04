import {CircularStatusEnums} from "~/enums/circular_status_enums";

export type Circular = {
    id?: string;
    title?: string;
    text?: string;
    html?: string;
    summery?: string;
    brand_id?: string;
    images?: string[];
    created_at?: string;
    updated_at?: string;
    status?: CircularStatusEnums;
};