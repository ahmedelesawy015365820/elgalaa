import Cookies from "js-cookie";

// state
const state = {
    permission: [],
    user: null,
}

// getters
const getters = {
    permission: state => state.permission,
    user: state => state.user
}

// mutations
const mutations = {
    editPermission(state,permission){
        state.permission = permission;
    },
    editUser(state,user){
        state.user = user;
    },
    logoutToken(state){
        state.roles = null;
        state.user = null;
        state.permission = [];
        Cookies.remove('token');
    },
};

// actions
const actions = {

}

export default  {
    namespaced: true,
    state,
    getters,
    mutations,
    actions
}
