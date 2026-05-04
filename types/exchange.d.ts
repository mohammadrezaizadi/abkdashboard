import type {ExchangeData} from "~/types/exchange_data";

export type Exchange = {
    usd?: ExchangeData;
    btc?: ExchangeData;
    geram18?: ExchangeData;
    sekee_emami?: ExchangeData;
    stock_index?: ExchangeData;
    created_at?: string
};