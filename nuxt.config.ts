import { resolve } from "path";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  runtimeConfig: {
    public: {
      apiBaseUrl: process.env.NUXT_PUBLIC_API_BASE_URL || 'https://example.com/api',
    },
  },
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: [
     '@pinia/nuxt',
    '@nuxt/test-utils/module',
    '@nuxt/eslint',
    '@nuxt/icon',
    '@vueuse/nuxt',
    '@nuxt/fonts',
    '@nuxt/image',
    '@nuxt/scripts'
  ],
  imports: {
    autoImport: true,
    dirs: ["types/*.ts", "store/*.ts"]
  },
  routeRules: {
    "/": { prerender: true },
    "/products/**": { swr: 3600 },
    "/checkout": { ssr: false }
  },
  app: {
    head: {
      htmlAttrs: {
        lang: "ru"
      },
      charset: "utf-8",
      viewport: "width=device-width, initial-scale=1",
      title: "Доставка еды",
      meta: [
        {
          "http-equiv": "x-ua-compatible",
          content: "IE=edge"
        },
        {
          name: "description",
          content:
              "Быстрая доставка самой вкусной еды"
        }
      ],
      link: [
        {
          rel: "icon",
          href: "/favicon.ico",
          type: "image/x-icon"
        }
      ]
    }
  },
  components: [
    {
      path: "~/components",
      pathPrefix: false
    }
  ],
  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: '@use "@/styles/index.scss" as *;'
        }
      }
    }
  },
  icon: {
    mode: 'svg',
    customCollections: [
      {
        prefix: 'icons',
        dir: './app/assets/icons',
        normalizeIconName: false
      }
    ]
  },
  fonts: {
    families: [
      {
        name: 'Montserrat',
        provider: 'google',
        weights: [400, 500, 600, 700, 800],
        preload: true
      }
    ]
  },
})