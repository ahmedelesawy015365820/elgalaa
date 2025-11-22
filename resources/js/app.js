import "./bootstrap";
import { createApp } from "vue";
import App from "./App.vue";
import i18n from "./translation/web.js";
import jq from "jquery";
$ = window.$ = window.jQuery = jq;

window.axios.defaults.headers.common["lang"] = "XMLHttpRequest";

const app = createApp(App);
import router  from './router/index.js';
import PrimeVue from "primevue/config";
import Aura from "@primevue/themes/aura";
import Loader from './components/global/Loader.vue';
import ErrorMessage from "./components/global/ErrorMessage.vue";
import store from "./store/index.js";
import Select from "primevue/select";
import "vue-tel-input/vue-tel-input.css";
import { Bootstrap5Pagination } from 'laravel-vue-pagination';
import SearchAndFiltersVue from './components/global/SearchAndFilters.vue';
import VueTelInput from 'vue-tel-input';

app.component("Select", Select);
app.component('Pagination', Bootstrap5Pagination);
app.component('search-and-filters', SearchAndFiltersVue)
app.component('loader', Loader);
app.component("error-message", ErrorMessage);

app.use(VueTelInput, { mode: "auto" });

app.use(PrimeVue, {
  theme: {
    preset: Aura,
  },
});

app.use(i18n).use(store).use(router).mount("#app");