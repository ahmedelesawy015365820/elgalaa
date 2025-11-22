import Admin from "../../../pages/admin/admins/index.vue";
import store from "../../../store/index.js";

export default [
    {
        path: 'admin',
        children:[
            {
                path: '',
                name: 'admin',
                component: Admin,
                beforeEnter: (to, from,next) => {
                    let permission = store.state.authAdmin.permission;

                    if(permission.includes('admin read')){
                        return next();
                    }else{
                        return next({name:'Page404'});
                    }
                }
            },
        ]
    },
];
