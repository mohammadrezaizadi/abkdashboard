import {Functions, Databases, Query} from "appwrite";
import type {User} from "~/types/user";


export const userRepository = (functions:Functions, databases:Databases) => ({


    async index(offset:number, limit:number, querySearchText:string|undefined|null, querySearchCategory:any): Promise<[User[]|null, number]> {

        try {

            let queries = [
                Query.orderDesc("created_at"),
                Query.offset(offset),
                Query.limit(limit),
            ]

            if(querySearchText && querySearchText.length > 0){
                queries.push(Query.or([
                    Query.contains("mobile", querySearchText),
                    Query.contains("national_code", querySearchText ),
                    Query.contains("first_name", querySearchText),
                    Query.contains("last_name", querySearchText),
                ]))
            }

            if(querySearchCategory != "all"){
                queries.push(Query.contains("admin_verification", querySearchCategory))
            }
            const response = await databases.listDocuments(
                "main",
                "users",
                queries,

            )

            console.log(`users total: ${response.total}`)

            let users:User[] = [];
            for(const item of response.documents){
                let data:User = {
                    id: item.$id,
                    mobile: item.mobile,
                    username: item.username,
                    first_name: item.first_name,
                    last_name: item.last_name,
                    avatar: item.avatar,
                    image_id: item.image_id,
                    national_code: item.national_code,
                    birth_date: item.birth_date,
                    selfie_photo: item.selfie_photo,
                    selfie_video: item.selfie_video,
                    shahkar_inquiry: item.shahkar_inquiry,
                    civil_registry_inquiry: item.civil_registry_inquiry,
                    admin_verification: item.admin_verification,
                    ai_verification: item.ai_verification,
                    father_name: item.father_name,
                    signature: item.signature,
                    change_password_request_status: item.change_password_request_status,
                    shahkar_inquiry_status: item.shahkar_inquiry_status,
                    civil_registry_inquiry_status: item.civil_registry_inquiry_status,
                    created_at: item.created_at,
                    updated_at: item.updated_at,
                    fcm_token: item.fcm_token,
                };
                users.push(data)
            }

            return [users, response.total];

        }catch (e) {
            console.log(e)
            return [null, 0];
        }
    },



    async getWithId(id: any): Promise<User|null> {

        try {

            const execute = await functions.createExecution(
                "get_user",
                JSON.stringify({"user_id": id})
            )

            if(execute.responseStatusCode == 200){
                return (JSON.parse(execute.responseBody)["data"]['documents'][0] || []);
            }

            return null;


        }catch (e) {
            return null;
        }
    },


    async update(data: any): Promise<boolean> {

        try {

            const document = await functions.createExecution(
                "update_user_admin",
                JSON.stringify(data)
                )

            console.log(document.responseBody)

            return document.responseStatusCode == 200;
        }catch (e) {

            console.log(e)
            return false;
        }
    },


    async changeSignaturePassword(data: any): Promise<string> {

        try {

            const res = await functions.createExecution(
                "create_password_otp",
                JSON.stringify(data)
            )

            console.log(res.responseBody)

            if(res.responseStatusCode == 200){
                return "رمز شخصی شما ثبت شد. پس از بررسی کارشناسان پنل مدیریت ابرخودرو نتیجه از طریق پیامک به شما اعلام خواهد شد. لطفا شکیبا باشید.";
            }
            if(res.responseStatusCode == 400){
                return "درخواست قبلی شما در دست بررسی کارشناسان پنل مدیریت ابرخودرو است. نتیجه از طریق پیامک به شما اطلاع داده خواهد شد. لطفا شکیبا باشید.";
            }
            return "خطایی در ثبت اطلاعات رخ داد. لطفا مجددا تلاش کنید";
        }catch (e) {

            console.log(e)
            return "خطایی در ثبت اطلاعات رخ داد. لطفا مجددا تلاش کنید";
        }
    },

    async getChangePasswordRequests(id: any): Promise<User|null> {
        try {

            const execute = await functions.createExecution(
                "get_password_otps_admin",
                JSON.stringify({"user_id": id})
            )

            if (execute.responseStatusCode == 200) {
                return (JSON.parse(execute.responseBody)["data"]['documents'] || []);
            }

            return null;


        } catch (e) {
            return null;
        }
    },

    async  updatePasswordRequest(userId: any, status: any): Promise<User|null> {
        try {

            const execute = await functions.createExecution(
                "verify_password_otp",
                JSON.stringify({"user_id": userId, status: status})
            )

            if (execute.responseStatusCode == 200) {
                console.log((JSON.parse(execute.responseBody)));
                return (JSON.parse(execute.responseBody)["data"]['documents'] || []);
            }

            return null;


        } catch (e) {
            return null;
        }
    }


})