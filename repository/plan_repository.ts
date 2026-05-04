import {Databases, ID, Query } from "appwrite";
import type {Plan} from "~/types/plan";


export const planRepository = (databases : Databases) => ({


    async index(offset:number, limit:number, searchText: string|null): Promise<[Plan[]|null, number]> {

        try {

            const response = await databases.listDocuments(
                "main",
                "plans",
                [
                    Query.limit(limit),
                    Query.offset(offset),
                    Query.orderDesc("created_at"),
                    Query.contains("fa_name", searchText ?? "")
                ]
            )

            console.log(`plans total: ${response.total}`)

            let articles:Plan[] = [];
            for(const item of response.documents){
                let data:Plan = {
                    id: item.$id,
                    fa_name: item.fa_name,
                    en_name: item.en_name,
                    days: item.days,
                    price: item.price,
                    limit: item.limit,
                    describation: item.describation,
                    category: item.category,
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




    async get(id:string): Promise<Plan|null> {

        try {

            const response = await databases.getDocument(
                "main",
                "plans",
                id
            )

            console.log(`plan get ${id}: ${response}`)

            return  {
                id: response.$id,
                fa_name: response.fa_name,
                en_name: response.en_name,
                days: response.days,
                price: response.price,
                limit: response.limit,
                describation: response.describation,
                category: response.category,
                created_at: response.created_at,
                updated_at: response.updated_at,
            };

        }catch (e) {
            return null;
        }
    },


    async create(formData:any): Promise<Plan|null> {

        try {

            const response = await databases.createDocument(
                "main",
                "plans",
                ID.unique(),
                JSON.stringify(formData),
            )

            console.log(`create plan: ${response}`)

            return   {
                id: response.$id,
                fa_name: response.fa_name,
                en_name: response.en_name,
                days: response.days,
                price: response.price,
                limit: response.limit,
                describation: response.describation,
                category: response.category,
                created_at: response.created_at,
                updated_at: response.updated_at,
            };

        }catch (e) {
            return null;
        }
    },

    async update(formData:any, id:any): Promise<Plan|null> {

        try {

            const response = await databases.updateDocument(
                "main",
                "plans",
                id,
                JSON.stringify(formData),
            )

            console.log(`update plan ${id}: ${response.status}`)

            return   {
                id: response.$id,
                fa_name: response.fa_name,
                en_name: response.en_name,
                days: response.days,
                price: response.price,
                limit: response.limit,
                describation: response.describation,
                category: response.category,
                created_at: response.created_at,
                updated_at: response.updated_at,
            };

        }catch (e) {
            console.log(e)
            return null;
        }
    },



    async delete(id:any): Promise<boolean> {

        try {

            await databases.deleteDocument(
                "main",
                "plans",
                id
            )

            console.log(`delete plan ${id}`)

            return true;

        }catch (e) {
            console.log(e)
            return false;
        }
    }




})