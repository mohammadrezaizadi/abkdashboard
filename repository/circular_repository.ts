import {ID, Query} from "appwrite";
import type {Circular} from "~/types/circular";
import {totalsRepository} from "~/repository/totals_repository";
import {CircularStatusEnums} from "~/enums/circular_status_enums";


export const circularRepository = (databases : any) => ({


    async index(offset:number, limit:number, searchText: string|null): Promise<[Circular[]|null, number]> {

        try {

            const response = await databases.listDocuments(
                "main",
                "circulars",
                [
                    Query.limit(limit),
                    Query.offset(offset),
                    Query.orderDesc("created_at"),
                    Query.contains("title", searchText ?? "")
                ]
            )

            console.log(`circulars total: ${response.total}`)

            let circulars:Circular[] = [];
            for(const item of response.documents){
                let data:Circular = {
                    id: item.$id,
                    title: item.title,
                    text: item.text,
                    html: item.html,
                    summery: item.summery,
                    brand_id: item.brand_id,
                    images: item.images,
                    status: item.status,
                    created_at: item.created_at,
                    updated_at: item.updated_at,
                };
                circulars.push(data)
            }

            return [circulars, response.total];

        }catch (e) {
            return [null, 0];
        }
    },




    async get(id:string): Promise<Circular|null> {

        try {

            const response = await databases.getDocument(
                "main",
                "circulars",
                id
            )

            console.log(`circular get ${id}: ${response}`)

            return  {
                id: response.$id,
                title: response.title,
                text: response.text,
                html: response.html,
                summery: response.summery,
                brand_id: response.brand_id,
                images: response.images,
                status: response.status,
                created_at: response.created_at,
                updated_at: response.updated_at,
            };

        }catch (e) {
            return null;
        }
    },

    async create(formData:any): Promise<Circular|null> {

        try {

            const response = await databases.createDocument(
                "main",
                "circulars",
                ID.unique(),
                JSON.stringify(formData),
            )

            if(formData.status === CircularStatusEnums.published){
                const totalsRepo = totalsRepository(databases)
                await totalsRepo.addCircular();
            }


            console.log(`create circular: ${response}`)

            return   {
                id: response.$id,
                title: response.title,
                html: response.html,
                summery: response.summery,
                images: response.images,
                status: response.status,
                created_at: response.created_at,
                updated_at: response.updated_at,
            };



        }catch (e) {
            return null;
        }
    },

    async update(formData:any, id:any): Promise<Circular|null> {

        try {

            const response = await databases.updateDocument(
                "main",
                "circulars",
                id,
                JSON.stringify(formData),
            )

            if(formData.status === CircularStatusEnums.published){
                const totalsRepo = totalsRepository(databases)
                await totalsRepo.addCircular();
            }

            console.log(`update circular ${id}: ${response.status}`)

            return   {
                id: response.$id,
                title: response.title,
                html: response.html,
                summery: response.summery,
                images: response.images,
                status: response.status,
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
                "circulars",
                id
            )

            console.log(`delete circular ${id}`)

            return true;

        }catch (e) {
            console.log(e)
            return false;
        }
    }


})