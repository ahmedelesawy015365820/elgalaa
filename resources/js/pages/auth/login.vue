<template>
  <div class="container">
    <div class="row justify-content-center align-items-center authentication authentication-basic h-100">
      <div class="col-xxl-4 col-xl-5 col-lg-5 col-md-6 col-sm-8 col-12">
        <div class="my-5 d-flex justify-content-center">
          <a href="#">
            <img src="/assets/images/brand-logos/desktop-logo.png" alt="logo" class="desktop-logo">
            <img src="/assets/images/brand-logos/desktop-dark.png" alt="logo" class="desktop-dark">
          </a>
        </div>
        <div class="card custom-card">
          <div class="card-body p-5">
            <p class="h5 fw-semibold mb-2 text-center">{{$t('global.sign_in') }}</p>
            <p class="mb-4 text-muted op-7 fw-normal text-center">{{ $t('global.WelcomeBack') }}</p>
            <form>
              <div class="row gy-3">
                <div class="col-xl-12 mt-0">
                  <label for="signin-email" class="form-label text-default">{{$t('label.email')}}</label>
                  <div class="input-group">
                    <input
                        v-model="v$.email.$model"
                        type="text"
                        class="form-control form-control-lg"
                        :class="[
                            { 'is-invalid': v$.email.$error || errors[`email`],
                            'is-valid': !v$.email.$invalid  && !errors[`email`]}
                        ]"
                        id="signin-email"
                        :placeholder="$t('label.email')"
                    >
                  </div>
                  <template v-if="errors['email']">
                    <error-message v-for="(errorMessage, index) in errors['email']" :key="index">
                      {{ errorMessage }}
                    </error-message>
                  </template>
                </div>
                <div class="col-xl-12 mb-2">
                  <label for="signin-password" class="form-label text-default d-block">{{ $t('global.password') }}</label>
                  <div class="input-group">
                    <input
                        type="password"
                        v-model="v$.password.$model"
                        :class="['form-control form-control-lg', { 'is-invalid': v$.password.$error || errors[`password`], 'is-valid': !v$.password.$invalid&& !errors[`password`] }]"
                        id="signin-password" placeholder="*********"
                    >
                    <button class="btn btn-light" type="button" onclick="createpassword('signin-password',this)" id="button-addon2"><i class="ri-eye-off-line align-middle"></i></button>
                  </div>
                  <div class="mt-2">
                    <div class="form-check">
                      <input class="form-check-input" type="checkbox" v-model="v$.remember.$model" id="defaultCheck1">
                      <label class="form-check-label text-muted fw-normal" for="defaultCheck1">
                        {{ $t('global.rememberPassword') }}
                      </label>
                    </div>
                  </div>
                </div>
                <div class="col-xl-12 d-grid mt-2">
                  <button type="submit" v-if="!is_loading" @click.prevent="AddSubmit" :disabled="is_disabled" class="btn btn-lg btn-primary">{{ $t('global.sign_in') }}</button>
                  <button v-else type="button" class="btn btn-lg btn-primary">
                    <div class="spinner-border spinner-border-sm me-4 text-light">
                      <span class="visually-hidden">Loading...</span>
                    </div>
                  </button>
                </div>
              </div>
            </form>
            <div class="text-center">
<!--              <p class="fs-12 text-muted mt-3">Dont have an account? <a href="/register" class="text-primary">Sign Up</a></p>-->
            </div>
            <div class="text-center my-3 authentication-barrier">
<!--              <span>OR</span>-->
            </div>
            <div class="btn-list text-center">
<!--              <button class="btn btn-icon btn-light">-->
<!--                <i class="ri-facebook-line fw-bold text-dark op-7"></i>-->
<!--              </button>-->
<!--              <button class="btn btn-icon btn-light">-->
<!--                <i class="ri-google-line fw-bold text-dark op-7"></i>-->
<!--              </button>-->
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>

  import { useI18n } from "vue-i18n";
  import { computed, reactive, ref } from "vue";
  import { maxLength, required } from "@vuelidate/validators";
  import useVuelidate from "@vuelidate/core";
  import webApi from "../../api/adminAxios";
  import { useRouter } from "vue-router";
  import { useStore } from "vuex";
  import Cookies from "js-cookie";

  defineOptions({ name: 'login' });

  const errors = ref({});
  let is_loading = ref(false);
  let is_disabled = ref(false);
  const { t } = useI18n({});
  const router = useRouter();
  const store = useStore();

  let submitData = reactive({
    data: {
      email: '',
      password: '',
      remember: false,
    }
  });

  const rules = computed(() => {
    return {
      remember: {
        required,
      },
      password: {
        required ,
      },
      email: {
        required,
        maxlength: maxLength(150)
      },
    }
  });

  const v$ = useVuelidate(rules, submitData.data);

  const AddSubmit = () => {

    v$.value.$validate();
    errors.value = {};

    if (!v$.value.$error) {
      is_loading.value = true;
      errors.value = {};
      let formData = new FormData();
      formData.append('email', submitData.data.email);
      formData.append('password', submitData.data.password);
      formData.append('remember', submitData.data.remember ? 1 : 0);
      webApi.post(`auth/login`, formData)
          .then((res) => {
            is_disabled.value = true;
            let l = res.data.data;
            Cookies.set("token",l.access_token);
            store.commit('authAdmin/editPermission',l.permission || []);
            store.commit('authAdmin/editUser',l.user);
            return router.push({name:`dashboard`});
          })
          .catch((err) => {
            if (err) {
              if (err.response) {
                if (err.response.data) {
                  errors.value['email'] = [err.response.data.message];
                  setTimeout(() => {
                    errors.value = {};
                  },3000);
                }
              }
            }
          })
          .finally(() => {
            is_loading.value = false;
          });

    }

  }

</script>

<style scoped>

</style>