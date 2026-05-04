import type {ExchangeData} from "~/types/exchange_data";

export type ExchangeCategory = {
    title?: string;
    exchangeKey?: string;
    chartData?: ExchangeData[],
    created_at?: string
};