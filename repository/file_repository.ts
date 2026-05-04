import {Databases, ID, Query} from "appwrite";
import type {FileModel} from "~/types/file_model";


export const fileRepository = (databases : Databases) => ({


    async index(offset:number, limit:number): Promise<[FileModel[]|null, number]> {

        try {

            const response = await databases.listDocuments(
                "main",
                "files",
                [
                    Query.limit(limit),
                    Query.offset(offset),
                    Query.orderDesc("created_at"),
                ]
            )

            console.log(`files total: ${response.total}`)

            let articles:FileModel[] = [];
            for(const item of response.documents){
                let data:FileModel = {
                    id: item.$id,
                    mime: item.mime,
                    size: item.size,
                    name: item.name,
                    file_id: item.file_id,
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




    async get(id:string): Promise<FileModel|null> {

        try {

            const response = await databases.getDocument(
                "main",
                "files",
                id
            )

            console.log(`file get ${id}: ${response}`)

            return  {
                id: response.$id,
                mime: response.mime,
                size: response.size,
                name: response.name,
                file_id: response.file_id,
                created_at: response.created_at,
                updated_at: response.updated_at,
            };

        }catch (e) {
            return null;
        }
    },


    async create(formData:any): Promise<FileModel|null> {

        try {

            const response = await databases.createDocument(
                "main",
                "files",
                ID.unique(),
                JSON.stringify(formData),
            )

            console.log(`create file: ${response}`)

            return   {
                id: response.$id,
                mime: response.mime,
                size: response.size,
                name: response.name,
                file_id: response.file_id,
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
                "files",
                id
            )

            console.log(`delete file ${id}`)

            return true;

        }catch (e) {
            console.log(e)
            return false;
        }
    }




})