import {UserLabelEnums} from "~/enums/user_label_enums";
import {useUserStore} from "~/stores/userStore";

export default defineNuxtRouteMiddleware( (to, from) => {

    const userStore = useUserStore()
    userStore.fetchData().then((res) => {
        if (userStore.user &&
            (userStore.user.label === UserLabelEnums.admin||
                userStore.user.label === UserLabelEnums.superAdmin ||
                userStore.user.label === UserLabelEnums.writers )) {
            return;
        }else{
            return navigateTo('/auth/login')
        }

    })
        .catch((err) => {
            return navigateTo('/auth/login')
        })


})