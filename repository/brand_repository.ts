import {Databases, ID, Query} from "appwrite";
import type {Brand} from "~/types/brand";


export const brandRepository = (databases : Databases) => ({


    async indexParents(offset:number, limit:number, searchText: string|null): Promise<[Brand[]|null, number]> {

        try {

            const response = await databases.listDocuments(
                "main",
                "brands",
                [
                    Query.limit(limit),
                    Query.offset(offset),
                    Query.orderAsc("priority"),
                    Query.isNull("parent_id"),
                    Query.or([
                        Query.contains("fa_name", searchText ?? ""),
                        Query.contains("en_name", searchText ?? ""),
                    ])
                ]
            )

            console.log(`brands total: ${response.total}`)

            let articles:Brand[] = [];
            for(const item of response.documents){
                let data:Brand = {
                    id: item.$id,
                    en_name: item.en_name,
                    fa_name: item.fa_name,
                    logo: item.logo,
                    cover: item.cover,
                    field: item.field,
                    parent_id: item.parent_id,
                    famous: item.famous,
                    active: item.active,
                    priority: item.priority,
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


    async indexChildren(parentId:string, offset:number, limit:number, searchText: string|null): Promise<[Brand[]|null, number]> {

        try {

            const response = await databases.listDocuments(
                "main",
                "brands",
                [
                    Query.limit(limit),
                    Query.offset(offset),
                    Query.orderAsc("priority"),
                    Query.contains("parent_id", parentId),
                    Query.or([
                        Query.contains("fa_name", searchText ?? ""),
                        Query.contains("en_name", searchText ?? ""),
                    ])
                ]
            )

            console.log(`brands total: ${response.total}`)

            let articles:Brand[] = [];
            for(const item of response.documents){
                let data:Brand = {
                    id: item.$id,
                    en_name: item.en_name,
                    fa_name: item.fa_name,
                    logo: item.logo,
                    cover: item.cover,
                    field: item.field,
                    parent_id: item.parent_id,
                    famous: item.famous,
                    active: item.active,
                    priority: item.priority,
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



    async get(id:string): Promise<Brand|null> {

        try {

            const response = await databases.getDocument(
                "main",
                "brands",
                id
            )

            console.log(`brands get ${id}: ${response}`)

            return  {
                id: response.$id,
                en_name: response.en_name,
                fa_name: response.fa_name,
                logo: response.logo,
                cover: response.cover,
                field: response.field,
                parent_id: response.parent_id,
                famous: response.famous,
                active: response.active,
                priority: response.priority,
                created_at: response.created_at,
                updated_at: response.updated_at,
            };

        }catch (e) {
            return null;
        }
    },


    async create(formData:any): Promise<Brand|null> {

        try {

            const response = await databases.createDocument(
                "main",
                "brands",
                ID.unique(),
                JSON.stringify(formData),
            )

            console.log(`create brand: ${response}`)

            return   {
                id: response.$id,
                en_name: response.en_name,
                fa_name: response.fa_name,
                logo: response.logo,
                cover: response.cover,
                field: response.field,
                parent_id: response.parent_id,
                famous: response.famous,
                active: response.active,
                priority: response.priority,
                created_at: response.created_at,
                updated_at: response.updated_at,
            };

        }catch (e) {
            return null;
        }
    },

    async update(formData:any, id:any): Promise<Brand|null> {

        try {

            const response = await databases.updateDocument(
                "main",
                "brands",
                id,
                JSON.stringify(formData),
            )

            console.log(`update brand ${id}: ${response.status}`)

            return   {
                id: response.$id,
                en_name: response.en_name,
                fa_name: response.fa_name,
                logo: response.logo,
                cover: response.cover,
                field: response.field,
                parent_id: response.parent_id,
                famous: response.famous,
                active: response.active,
                priority: response.priority,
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
                "brands",
                id
            )

            console.log(`delete brand ${id}`)

            return true;

        }catch (e) {
            console.log(e)
            return false;
        }
    }




})