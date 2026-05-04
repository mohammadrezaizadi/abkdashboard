import {Databases, Query} from "appwrite";
import type {AppSettings} from "~/types/app_settings";


export const appSettingsRepository = (databases:Databases) => ({


    async get(): Promise<AppSettings|null> {

        try {


            const response = await databases.listDocuments(
                "main",
                "app_settings",


            )

            console.log(`app settings: ${response.total}`)

           return {
               id: response.documents[0].$id,
               build_number: response.documents[0].build_number,
               cafebazaar_download_url: response.documents[0].cafebazaar_download_url,
               direct_download_url: response.documents[0].direct_download_url,
               myket_download_url: response.documents[0].myket_download_url,
               update_description: response.documents[0].update_description,
               contact_us: response.documents[0].contact_us,
               contract_price_without_tracking_code: response.documents[0].contract_price_without_tracking_code,
               contract_price_with_tracking_code: response.documents[0].contract_price_with_tracking_code,
               contract_without_tc_active: response.documents[0].contract_without_tc_active,
               contract_with_tc_active: response.documents[0].contract_with_tc_active,
               abk_channel_bio: response.documents[0].abk_channel_bio,
               abk_channel_telegram_link: response.documents[0].abk_channel_telegram_link,
               abk_channel_avatar: response.documents[0].abk_channel_avatar,
               abk_member_count: response.documents[0].abk_member_count,
               inquiry_conditions_amount: response.documents[0].inquiry_conditions_amount,
               inquiry_insurance_amount: response.documents[0].inquiry_insurance_amount,
               inquiry_civil_amount: response.documents[0].inquiry_civil_amount,
               inquiry_infractions_amount: response.documents[0].inquiry_infractions_amount
           };

        }catch (e) {
            console.log(e)
            return null;
        }
    },



    async update(formData:any, id:string): Promise<boolean> {

        try {

            const execute = await databases.updateDocument(
                "main",
                "app_settings",
                id,
                JSON.stringify(formData)
            )

            return true;


        }catch (e) {
            console.log(e)
            return false;
        }
    },
})