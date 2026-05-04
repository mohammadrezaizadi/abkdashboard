    export default defineAppConfig({
    ui: {
        primary: 'indigo',
        colors: ["primary", "gry", "secondary"],
        button: {
            rounded: 'rounded-lg',
            default: {
                loadingIcon: 'mynaui:spinner-one'
            }
        },
        card: {
            background: 'dark:bg-gry-800',
            rounded: 'rounded-3xl'
        },
        modal: {
            rounded: 'rounded-3xl'
        },
        select: {
            rounded: 'rounded-lg'
        },
        input: {
            rounded: 'rounded-lg'
        },
        icons: {
            dynamic: true
        }
    },
});