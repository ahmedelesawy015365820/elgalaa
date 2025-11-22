import { createI18n } from 'vue-i18n';
import ar from "./ar.json";
import en from "./en.json";
import store from "../store/index.js";

const i18n = createI18n({
    locale: store.state.lang || 'ar', // set locale
    fallbackLocale: store.state.lang || 'ar', // set fallback locale
    legacy:false,
    messages: {
        ar,en
    }
});


export default i18n;
