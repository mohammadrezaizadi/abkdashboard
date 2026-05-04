
export const useMenuItemState = () => {


    return useState('menuItem', () => ref<any[]>([
        {
            title: "داشبورد",
            icon: "hugeicons:dashboard-square-01",
            path: "/"
        },
        {
            title: "مبایعه‌نامه‌ها",
            icon: "hugeicons:note-03",
            path: "/contracts"
        },
        {
            title: "کاربران",
            icon: "hugeicons:user-square",
            path: "/users"
        },
        {
            title: "بخشنامه‌ها",
            icon: "hugeicons:note-05",
            path: "/circulars"
        },
        {
            title: "اخبار",
            icon: "hugeicons:news",
            path: "/articles"
        },
        {
            title: "برندها",
            icon: "hugeicons:car-01",
            path: "/brands"
        },
        {
            title: "محصولات",
            icon: "hugeicons:product-loading",
            path: "/products"
        },
/*        {
            title: "سیگنال‌ها",
            icon: "hugeicons:presentation-bar-chart-01",
            path: "/exchanges"
        },*/
        {
            title: "تراکنش‌ها",
            icon: "hugeicons:dollar-square",
            path: "/payments"
        },
        {
            title: "پلن‌های اشتراک",
            icon: "hugeicons:coins-dollar",
            path: "/plans"
        },
        {
            title: "تنظیمات",
            icon: "hugeicons:settings-05",
            path: "/settings"
        },

    ]))
}