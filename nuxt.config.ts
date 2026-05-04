// https://nuxt.com/docs/api/configuration/nuxt-config
// import process from 'node:process'

// const sw = process.env.SW === 'true'

export default defineNuxtConfig({
  compatibilityDate: '2024-04-03',

  devtools: { enabled: true },

  app: {
    head: {
      title: "پنل مدیریت ابرخودرو",
      meta: [
        { name: 'description', content: 'خرید و فروش خودرو در بستری امن و بدون ریسک' },
      ],
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
    },
  },

  build: {
    transpile: ['echarts', 'zrender', 'tslib'],
  },
  plugins: ['~/plugins/auto-animate.client.ts' ],

  modules: [
    'nuxt-appwrite',
    '@nuxtjs/i18n',
    'nuxt-snackbar',
    '@nuxt/ui',
    '@sidebase/nuxt-pdf',
    '@nuxtjs/color-mode',
    '@vite-pwa/nuxt',
    'nuxt-echarts',
    '@nuxtjs/sitemap',
    'nuxt-tiptap-editor',
    '@pinia/nuxt',
    [
      '@vee-validate/nuxt',
      {
        autoImports: true,
        componentNames: {
          Form: 'VeeForm',
          Field: 'VeeField',
          FieldArray: 'VeeFieldArray',
          ErrorMessage: 'VeeErrorMessage',
        },
      },
    ],
    "nuxt-tiptap-editor"
  ],
  appwrite: {
    endpoint: 'https://appwrite.abarkhodro.ir/v1',
    project: 'abarkhodro',
  },
  i18n: {
    locales: ['fa'],
    defaultLocale: 'fa',
    vueI18n: './i18n.config.ts'
  },
  snackbar: {
    bottom: true,
    right: true,
    duration: 5000
  },
  echarts: {
    charts: ['BarChart', 'LineChart'],
    components: ['DatasetComponent', 'GridComponent', 'TooltipComponent'],
  },
  tiptap: {
    prefix: "Tiptap",
  },

})