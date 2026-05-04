import {ArticleStatusEnums} from "~/enums/article_status_enums";

export type Article = {
    id?: string;
    title?: string;
    html?: string;
    summery?: string;
    images?: string[];
    created_at?: string;
    updated_at?: string;
    status?: ArticleStatusEnums;
};