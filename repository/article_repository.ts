import {Databases, ID, Query} from "appwrite";
import type {Article} from "~/types/article";
import {totalsRepository} from "~/repository/totals_repository";
import {ArticleStatusEnums} from "~/enums/article_status_enums";


export const articleRepository = (databases : Databases) => ({


    async index(offset:number, limit:number, searchText: string|null): Promise<[Article[]|null, number]> {

        try {

            const response = await databases.listDocuments(
                "main",
                "articles",
                [
                    Query.limit(limit),
                    Query.offset(offset),
                    Query.orderDesc("created_at"),
                    Query.contains("title", searchText ?? "")
                ]
            )

            console.log(`articles total: ${response.total}`)

            let articles:Article[] = [];
            for(const item of response.documents){
                let data:Article = {
                    id: item.$id,
                    title: item.title,
                    html: item.html,
                    summery: item.summery,
                    images: item.images,
                    status: item.status,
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




    async get(id:string): Promise<Article|null> {

        try {

            const response = await databases.getDocument(
                "main",
                "articles",
                id
            )

            console.log(`article get ${id}: ${response}`)

            return  {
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


    async create(formData:any): Promise<Article|null> {

        try {

            const response = await databases.createDocument(
                "main",
                "articles",
                ID.unique(),
                JSON.stringify(formData),
            )

            if(formData.status === ArticleStatusEnums.published){
                const totalsRepo = totalsRepository(databases)
                await totalsRepo.addArticle();
            }

            console.log(`create article: ${response}`)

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

    async update(formData:any, id:any): Promise<Article|null> {

        try {

            const response = await databases.updateDocument(
                "main",
                "articles",
                id,
                JSON.stringify(formData),

            )

            if(formData.status === ArticleStatusEnums.published){
                const totalsRepo = totalsRepository(databases)
                await totalsRepo.addArticle();
            }

            console.log(`update article ${id}: ${response.status}`)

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
                "articles",
                id
            )

            console.log(`delete article ${id}`)

            return true;

        }catch (e) {
            console.log(e)
            return false;
        }
    }




})