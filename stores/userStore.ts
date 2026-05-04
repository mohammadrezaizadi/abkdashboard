import {defineStore} from 'pinia';
import type {User} from "~/types/user";
import {authRepository} from "~/repository/auth_repository";

export const useUserStore = defineStore('userStore', {

    state: () => ({
        fetchLoading: false as boolean,
        user: undefined as User|undefined|null
    }),

    getters: {

    },

    actions: {

        async fetchData() {

            if(!this.user){
                const { account, database, functions, client } = useAppwrite()
                const userRepo = authRepository(account, database, functions)

                this.fetchLoading = true
                this.user = await userRepo.get()
                this.fetchLoading = false
            }

        },

        async logout() {

            const { account, database, functions , client} = useAppwrite()
            const userRepo = authRepository(account, database, functions)

            this.fetchLoading = true
            await userRepo.logout()
            this.user = undefined
            this.fetchLoading = false
        },

    }





})