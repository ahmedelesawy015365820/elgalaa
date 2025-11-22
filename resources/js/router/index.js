import { createRouter, createWebHistory } from 'vue-router';
import middlewarePipeline from "./middlewarePipeline";

import AuthLayout from "../layouts/Auth.vue";
import guest from "../middleware/guest.js";
import auth from "../middleware/auth.js";
import store from "../store/index.js";
import Dashboard from "../pages/admin/Dashboard.vue";
import Page404 from "../pages/admin/errors/Page404.vue";
import Login from "../pages/auth/login.vue";
import general from "./adminRoute/general.js";

const routes = [
    {
        path: '/',
        component: () => import('../layouts/Dashboard.vue'),
        meta: {middleware: [auth]},
        children:[
            {
                path: '',
                name: 'dashboard',
                component: Dashboard,
            },
            ...general
        ]
    },
    {
        path: '/login',
        component: AuthLayout,
        children:[
            {
                path: '',
                name: 'login',
                component: Login,
                meta: {middleware: [guest]}
            },
        ]
    },
    // {
    //     path: 'forget-password',
    //     name: 'forgetPassword',
    //     component: forgetPassword,
    //     meta: {
    //         middleware: [guest]
    //     }
    // },
    // {
    //     path: 'reset-password',
    //     name: 'resetPassword',
    //     component: resetPassword,
    //     meta: {
    //         middleware: [guest]
    //     }
    // },
    {
        path: '/:pathMatch(.*)*',
        name: 'Page404',
        component: Page404
    },
];

const router = createRouter({
    history: createWebHistory(),
    linkExactActiveClass: 'active',
    routes
});


router.beforeEach((to, from, next) => {

    if (!to.meta.middleware) return next();
    const middleware = to.meta.middleware;
    const context = {
        to,
        from,
        next,
        store
    };
    return middleware[0]({
        ...context,
        next: middlewarePipeline(context, middleware, 1)
    });
});

export default router;
