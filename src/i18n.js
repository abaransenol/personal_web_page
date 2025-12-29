import { createI18n } from "vue-i18n";
import en from "@/locales/en.json"
import tr from "@/locales/tr.json"

const messages = { en, tr }

const i18n = createI18n({
    legacy: false,
    locale: typeof localStorage !== 'undefined' ? localStorage.getItem('lang') || 'en' : 'en',
    fallbackLocale: 'en',
    messages
})

export default i18n