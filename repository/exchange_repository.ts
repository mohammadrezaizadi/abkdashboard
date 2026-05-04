import {Databases, Functions, Query} from "appwrite";
import type {Exchange} from "~/types/exchange";


export const exchangeRepository = (functions : Functions, databases:Databases) => ({


    async index(days:number): Promise<Exchange[]|null> {

        try {

            const response = await functions.createExecution(
                "get_exchanges",
                JSON.stringify({days: days})
            )

            const responseBody = JSON.parse(response.responseBody)
            console.log(`get_exchanges total: ${responseBody.data.total}`)
            return responseBody.data.documents;

        }catch (e) {
            return null;
        }
    },




    async first(): Promise<Exchange|null> {

        try {

            const response = await databases.listDocuments(
                "main",
                "exchanges",
                [
                    Query.limit(1),
                    Query.orderDesc("created_at"),
                ]
            );

            console.log(`first exchange: ${response.total}`)
            if(response.total > 0){
                return {
                    usd: JSON.parse(response.documents[0].usd),
                    btc: JSON.parse(response.documents[0].btc),
                    geram18: JSON.parse(response.documents[0].geram18),
                    sekee_emami: JSON.parse(response.documents[0].sekee_emami),
                    stock_index: JSON.parse(response.documents[0].stock_index),
                    created_at: response.documents[0].created_at,
                };
            }
            return null;

        }catch (e) {
            console.log("first error")
            console.log(e)
            return null;
        }
    },




})