import type {User} from "~/types/user";

export default defineNuxtRouteMiddleware((to, from) => {

    const session = useCookie<User|null>("userSession");

    if (session?.value?.admin_verification === "reject" || session?.value?.admin_verification === null) {
        return;
    }


    return navigateTo(from.path)
})