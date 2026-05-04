import type {Contract} from "~/types/contract";
import {Functions, Query, Databases} from "appwrite";

export const contractRepository = (functions :Functions, databases:Databases) => ({



    async index(offset:number, limit:number, querySearchText:string|undefined|null): Promise<[Contract[]|null, number]> {

        try {

            let queries = [
                Query.orderDesc("created_at"),
                Query.offset(offset),
                Query.limit(limit),
            ]

            if(querySearchText && querySearchText.length > 0){
                queries.push(Query.or([
                    Query.contains("seller_mobile", querySearchText),
                    Query.contains("buyer_mobile", querySearchText),
                    Query.contains("seller_national_code", querySearchText),
                    Query.contains("buyer_national_code", querySearchText),
                    Query.contains("plaque", querySearchText),
                ]))
            }

            const response = await databases.listDocuments(
                "main",
                "contracts",
                queries
            )

            console.log(`contracts total: ${response.total}`)

            let contracts:Contract[] = [];
            for(const item of response.documents){
                let data:Contract = {
                    id: item.$id,
                    user_id: item.user_id,
                    tracking_code: item.tracking_code,
                    car_inquiry_result: item.car_inquiry_result,
                    buyer_inquiry_result: item.buyer_inquiry_result,
                    seller_inquiry_result: item.seller_inquiry_result,
                    buyer_mobile: item.buyer_mobile,
                    buyer_national_code: item.buyer_national_code,
                    buyer_accepted_contract_at: item.buyer_accepted_contract_at,
                    seller_mobile: item.seller_mobile,
                    seller_national_code: item.seller_national_code,
                    seller_accepted_contract_at: item.seller_accepted_contract_at,
                    car_body_condition: item.car_body_condition,
                    car_motor_condition: item.car_motor_condition,
                    amount: item.amount,
                    payment_type: item.payment_type,
                    payment_description: item.payment_description,
                    attachments: item.attachments,
                    created_at: item.created_at,
                    updated_at: item.updated_at,
                    drafted_at: item.drafted_at,
                    car_owner_national_code: item.car_owner_national_code,
                    payment_status: item.payment_status,
                    car_plaque: item.car_plaque,
                    buyer_inquiry_status: item.buyer_inquiry_status,
                    seller_inquiry_status: item.seller_inquiry_status,
                    car_inquiry_status: item.car_inquiry_status,
                    seller_birth_date: item.seller_birth_date,
                    buyer_birth_date: item.buyer_birth_date,
                    opportunity_edit: item.opportunity_edit,
                    seller_shahkar_matched: item.seller_shahkar_matched,
                    buyer_shahkar_matched: item.buyer_shahkar_matched,
                    seller_otp: item.seller_otp,
                    buyer_otp: item.buyer_otp,
                    buyer_signature: item.buyer_signature,
                    seller_signature: item.seller_signature,
                    seller_sent_accept_sms_at: item.seller_sent_accept_sms_at,
                    buyer_sent_accept_sms_at: item.buyer_sent_accept_sms_at,
                    seller_postal_code: item.seller_postal_code,
                    buyer_postal_code: item.buyer_postal_code,
                    buyer_canceled_contract_at: item.buyer_canceled_contract_at,
                    seller_canceled_contract_at: item.seller_canceled_contract_at,
                    km_range: item.km_range,
                    km_count: item.km_count,
                    front_chassis: item.front_chassis,
                    back_chassis: item.back_chassis,
                    delivery_place: item.delivery_place,
                    seller_postal_code_result: item.seller_postal_code_result,
                    buyer_postal_code_result: item.buyer_postal_code_result,
                    seller_postal_code_inquiry_status: item.seller_postal_code_inquiry_status,
                    buyer_postal_code_inquiry_status: item.buyer_postal_code_inquiry_status,
                };
                contracts.push(data)
            }

            return [contracts, response.total];

        }catch (e) {
            console.log(e)
            return [null, 0];
        }
    },






    async getWithId(id: any): Promise<Contract|null> {

        try {

            const execute = await functions.createExecution(
                "get_contract",
                JSON.stringify({"contract_id": id})
            )

            console.log(execute)
            if(execute.responseStatusCode == 200){
                return JSON.parse(execute.responseBody)["data"];
            }

            return null;


        }catch (e) {
            return null;
        }
    },


    async sendConfirmMessages(formData: any): Promise<boolean|null> {

        try {
            const execute = await functions.createExecution(
                "create_contract_otp",
                JSON.stringify(formData)
            )

            console.log(execute)
            return execute.responseStatusCode == 200;

        }catch (e) {
            console.log(e)
            return false;
        }
    },


    async confirmContract(formData: any): Promise<boolean|null> {

        try {
            const execute = await functions.createExecution(
                "verify_contract_otp",
                JSON.stringify(formData)
            )

            console.log(execute)
            return execute.responseStatusCode == 200;

        }catch (e) {
            console.log(e)
            return false;
        }
    },

})