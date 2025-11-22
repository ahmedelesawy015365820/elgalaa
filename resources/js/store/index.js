import { createStore } from 'vuex';
import authAdmin from "./admin/authAdmin";

let lang = ['ar','en'].includes(localStorage.getItem('lang')) ? localStorage.getItem('lang') : 'ar';

const store = createStore({
    state () {
        return {
            lang
        }
    },
    getters:{
    },
    mutations: {
        changeLang(state,lang) {
            state.lang = lang;
        }
    },
    actions:{

    },
    modules: {
        authAdmin
    }
});

export default store;
