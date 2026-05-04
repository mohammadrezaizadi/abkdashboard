import {Functions} from "appwrite";


export const notificationRepository = (functions:Functions) => ({


    async sendAll(title:string, body:string, imageUrl:string|undefined, metadata: any): Promise<boolean> {

        try {
            const response = await functions.createExecution(
                "create_notification",
                JSON.stringify({
                    title: title,
                    body: body,
                    image: imageUrl,
                    group: "topic",
                    to: "all",
                    metadata: metadata
                }),
            )

           return true;

        }catch (e) {
            console.log(e)
            return false;
        }
    },


    async sendSingle(token:string, title:string, body:string, imageUrl:string|undefined, metadata: any): Promise<boolean> {

        try {
            const response = await functions.createExecution(
                "create_notification",
                JSON.stringify({
                    title: title,
                    body: body,
                    image: imageUrl,
                    group: "token",
                    to: token,
                    metadata: metadata
                }),
            )

            return true;

        }catch (e) {
            console.log(e)
            return false;
        }
    },




})