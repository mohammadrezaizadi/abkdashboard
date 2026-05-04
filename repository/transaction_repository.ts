import {Databases, Query } from "appwrite";
import type {Transaction} from "~/types/transaction";

export const transactionRepository = (databases : Databases) => ({


    async index(offset:number, limit:number): Promise<[Transaction[]|null, number]> {

        try {

            const response = await databases.listDocuments(
                "main",
                "payments",
                [
                    Query.limit(limit),
                    Query.offset(offset),
                    Query.notEqual('merchant', 'zibal'),
                    Query.orderDesc("created_at"),
                ]
            )

            console.log(`transactions total: ${response.total}`)

            let articles:Transaction[] = [];
            for(const item of response.documents){
                let data:Transaction = {
                    id: item.$id,
                    user_id: item.user_id,
                    plan_id: item.plan_id,
                    amount: item.amount,
                    order_id: item.order_id,
                    mobile: item.mobile,
                    description: item.description,
                    gateway: item.gateway,
                    status_name: item.status_name,
                    status_code: item.status_code,
                    item_type: item.item_type,
                    item_id: item.item_id,
                    created_at: item.created_at,
                    updated_at: item.updated_at,
                };
                articles.push(data)
            }

            return [articles, response.total];

        }catch (e) {
            return [null, 0];
        }
    },




    async get(id:string): Promise<Transaction|null> {

        try {

            const response = await databases.getDocument(
                "main",
                "payments",
                id
            )

            console.log(`transaction get ${id}: ${response}`)

            return  {
                id: response.$id,
                user_id: response.user_id,
                plan_id: response.plan_id,
                amount: response.amount,
                order_id: response.order_id,
                mobile: response.mobile,
                description: response.description,
                gateway: response.gateway,
                status_name: response.status_name,
                status_code: response.status_code,
                item_type: response.item_type,
                item_id: response.item_id,
                created_at: response.created_at,
                updated_at: response.updated_at
            };

        }catch (e) {
            return null;
        }
    },

})