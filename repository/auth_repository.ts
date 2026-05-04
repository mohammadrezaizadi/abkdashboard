import type {User} from "~/types/user"
import {Account, Databases, Functions} from "appwrite";


export const authRepository = (account: Account, databases: Databases, functions: Functions) => ({


    async login(form:any): Promise<boolean> {

        try {
            await account.createEmailPasswordSession(form.email, form.password);

            return true;

        }catch (e) {
            console.log(e)
            return false;
        }
    },






    async get(): Promise<User|null> {

        try {

            const res = await account.get();

            const document = await databases.getDocument("main", "users", res.$id)

            console.log("document: ", document)
            return  {
                id: document.id,
                mobile: document.mobile,
                username: document.username,
                first_name: document.first_name,
                last_name: document.last_name,
                avatar: document.avatar,
                label: document.label,
                image_id: document.image_id,
            };

        }catch (e) {
            console.log(e)
            return {};
        }
    },

    async logout(): Promise<void> {
        await account.deleteSessions();
    }
})