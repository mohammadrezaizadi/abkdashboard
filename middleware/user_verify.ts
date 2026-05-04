import type {User} from "~/types/user";

export default defineNuxtRouteMiddleware((to, from) => {

    const session = useCookie<User|null>("userSession");

    if (session?.value?.admin_verification === "accept" || session?.value?.admin_verification === "pending") {
        return;
    }


    return navigateTo('/app/verify-profile')
})