import {Functions} from "appwrite";
import type {CivilRegistry} from "~/types/civil_registry";
import type {Shahkar} from "~/types/shahkar";


export const inquiriesRepository = (functions: any) => ({


    async userCivilRegistry(form:any): Promise<CivilRegistry|null> {

        try {

            const res = await functions.createExecution(
                "create_user_civil_registry_inquiry",
                JSON.stringify(form),
            )


            if(res.responseStatusCode == 200){

                let data = JSON.parse(res.responseBody).data;
                data.document_id = res.$id;
                return data;
            }

            return null;

        }catch (e) {
            console.log(e)
            return null;
        }
    },





    async userShahkar(form:any): Promise<Shahkar|null> {

        try {

            const res = await functions.createExecution(
                "create_user_shahkar_inquiry",
                JSON.stringify(form),
            )

            if(res.responseStatusCode == 200){

                let data = JSON.parse(res.responseBody).data;
                data.document_id = res.$id;
                return data;
            }

            return null;

        }catch (e) {
            console.log(e)
            return null;
        }
    },


})