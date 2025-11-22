import Role from "../../../pages/admin/role/index.vue";
import store from "../../../store/index.js";

export default [
    {
        path: 'role',
        children:[
            {
                path: '',
                name: 'role',
                component: Role,
                beforeEnter: (to, from,next) => {
                    let permission = store.state.authAdmin.permission;

                    if(permission.includes('role read')){
                        return next();
                    }else{
                        return next({name:'Page404'});
                    }
                }
            },
        ]
    },
];
