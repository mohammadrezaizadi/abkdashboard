import {Databases} from "appwrite";
import type {Totals} from "~/types/totals";


export const totalsRepository = (databases:Databases) => ({


    async get(): Promise<Totals|null> {

        try {


            const response = await databases.listDocuments(
                "main",
                "totals",


            )

            console.log(`totals: ${response.total}`)

           return {
               id: response.documents[0].$id,
               articles: response.documents[0].articles,
               circulars: response.documents[0].circulars,
           };

        }catch (e) {
            console.log(e)
            return null;
        }
    },



    async addCircular(): Promise<boolean> {


        try {

            let totals = await this.get();

            if(totals){
                const execute = await databases.updateDocument(
                    "main",
                    "totals",
                    totals?.id,
                    JSON.stringify({
                        circulars: (totals.circulars ?? 0) + 1,
                        articles: totals.articles
                    })
                )

                return true;
            }

           return false;


        }catch (e) {
            console.log(e)
            return false;
        }
    },






    async addArticle(): Promise<boolean> {


        try {

            let totals = await this.get();

            if(totals){
                const execute = await databases.updateDocument(
                    "main",
                    "totals",
                    totals?.id,
                    JSON.stringify({
                        circulars: totals.circulars,
                        articles: (totals.articles ?? 0) + 1,
                    })
                )

                return true;
            }

            return false;


        }catch (e) {
            console.log(e)
            return false;
        }
    },
})