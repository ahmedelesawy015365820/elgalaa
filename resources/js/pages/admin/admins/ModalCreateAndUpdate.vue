<template>
    <div>
      <div class="modal fade" id="admin-modal" tabindex="-1" aria-labelledby="adminModalLabel" aria-hidden="true">
        <div class="modal-dialog modal-xl modal-dialog-scrollable">
          <div class="modal-content">
            <div class="modal-header">
              <h6 class="modal-title" id="adminModalLabel">
                {{ type == 'create' ? $t('global.add') : $t('global.update') }}
              </h6>
              <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body">
              <div class="row">

                <div class="col-md-6 mb-2">
                  <label class="form-label">{{ $t('global.name') }}</label>
                  <div class="input-group">
                    <input type="text" class="form-control form-control-lg" v-model="v$.name.$model"
                           :class="{
                                      'is-invalid': v$.name.$error || errors[`name`],
                                      'is-valid': !v$.name.$invalid && !errors[`name`]
                                  }">
                  </div>
                  <div class="invalid-feedback">
                                <span v-if="v$.name.required.$invalid">{{ $t('validation.fieldRequired') }}<br />
                                </span>
                    <span v-if="v$.name.minLength.$invalid">{{ $t('validation.TitleIsMustHaveAtLeast') }} {{
                        v$.name.minLength.$params.min
                      }} {{ $t('validation.Letters') }} <br />
                                </span>
                    <span v-if="v$.name.maxLength.$invalid">{{ $t('validation.TitleIsMustHaveAtMost') }} {{
                        v$.name.maxLength.$params.max
                      }} {{ $t('validation.Letters') }}
                                </span>
                  </div>
                  <template v-if="errors[`name`]">
                    <error-message v-for="(errorMessage, index) in errors[`name`]" :key="index">
                      {{ errorMessage }}
                    </error-message>
                  </template>
                </div>

                <div class="col-md-6 mb-2">
                  <label class="form-label" for="validationCustom02">{{ $t('global.email') }}</label>
                  <div class="input-group">
                    <input type="email" class="form-control form-control-lg" v-model.trim="v$.email.$model"
                           id="validationCustom04"
                           :class="{ 'is-invalid': v$.email.$error || errors[`email`], 'is-valid' : !v$.email.$invalid && !errors[`email`]}"
                    >
                  </div>
                  <div class="invalid-feedback">
                                <span v-if="v$.email.required.$invalid">{{
                                    $t('global.EmailIsRequired') }} <br /></span>
                    <span v-if="v$.email.email.$invalid">{{
                        $t('global.ThisFieldMastBeEmail') }} <br /></span>
                  </div>
                  <template v-if="errors['email']">
                    <error-message v-for="(errorMessage, index) in errors['email']" :key="index">
                      {{ errorMessage }}
                    </error-message>
                  </template>
                </div>

                <div class="col-xl-6 mb-2">
                  <label class="form-label text-default">{{ $t('global.phone')}} <span class="text-danger">*</span></label>
                  <vue-tel-input
                      v-model="v$.phone.$model"
                      @validate="phoneValidation"
                      defaultCountry="EG"
                      :onlyCountries="['EG']"
                      autocomplete="off"
                      :styleClasses="['form-control',{ 'is-invalid': v$.phone.$error || !is_valid || errors[`phone`], 'is-valid': !v$.phone.$invalid  && !errors[`phone`] && is_valid}]"
                  ></vue-tel-input>
                  <template v-if="errors['phone']">
                    <error-message v-for="(errorMessage, index) in errors['phone']" :key="index">
                      {{ errorMessage }}
                    </error-message>
                  </template>
                </div>

                <div class="col-md-6 mb-3">
                  <label class="form-label">{{ $t('global.choose_role') }} <span class="text-danger">*</span></label>
                  <Select v-model="v$.role_name.$model" :filterFields="['id','name']" :options="mainRole" filter
                          :invalid="v$.role_name.$error || errors[`role_name`]"
                          optionLabel="name" optionValue="name"
                          :class="['role-select w-full w-100 py-1', { 'is-invalid': v$.role_name.$error || errors[`role_name`], 'is-valid': !v$.role_name.$invalid && !errors[`role_name`] }]"
                  >
                    <template #footer>
                      <div class="p-3 d-grid">
                        <button @click="showRole" class="btn btn-primary-light">
                          <i class="ri-add-line me-1 fw-semibold align-middle"></i>{{ $t('global.add') }}
                        </button>
                      </div>
                    </template>

                  </Select>

                  <template v-if="errors['role_name']">
                    <error-message v-for="(errorMessage, index) in errors['role_name']" :key="index">
                      {{ errorMessage }}
                    </error-message>
                  </template>
                </div>

                <div class="col-md-6">
                  <label class="form-label" for="validationCustom02">{{ $t('global.password')
                    }}</label>
                  <input type="password" v-model.trim="v$.password.$model" id="validationCustom09"
                         :class="['form-control form-control-lg', { 'is-invalid': v$.password.$error || errors[`password`], 'is-valid': !v$.password.$invalid&& !errors[`password`] }]"
                  >

                  <div class="invalid-feedback">
                                <span v-if="v$.password.alphaNum.$invalid">{{ $t('global.MustBeLettersOrNumbers') }}
                                    <br /></span>
                    <span v-if="v$.password.minLength.$invalid">{{ $t('global.PasswordIsMustHaveAtLeast') }}
                                    {{
                        v$.password.minLength.$params.min
                      }} {{ $t('global.Letters') }} <br /></span>
                    <span v-if="v$.password.maxLength.$invalid">{{ $t('global.PasswordIsMustHaveAtMost') }}
                                    {{
                        v$.password.maxLength.$params.max
                      }} {{ $t('global.Letters') }} </span>
                  </div>
                  <template v-if="errors['password']">
                    <error-message v-for="(errorMessage, index) in errors['password']" :key="index">
                      {{ errorMessage }}
                    </error-message>
                  </template>
                </div>

                <div class="col-md-6">
                  <label class="form-label" for="validationCustom02">{{ $t('global.password_confirmation')
                    }}</label>
                  <input type="password" v-model.trim="v$.confirmation.$model" id="validationCustom10"
                         :class="['form-control form-control-lg', { 'is-invalid': v$.confirmation.$error || errors[`confirmation`], 'is-valid': !v$.confirmation.$invalid && !errors[`confirmation`] }]"
                  >

                  <div class="invalid-feedback">
                                <span v-if="v$.confirmation.sameAs.$invalid">{{
                                    $t('global.ConfirmationMustMatchPassword') }}
                                    <br /></span>
                  </div>
                  <template v-if="errors['confirmation']">
                    <error-message v-for="(errorMessage, index) in errors['confirmation']" :key="index">
                      {{ errorMessage }}
                    </error-message>
                  </template>
                </div>

                <div class="col-md-6 mt-4">
                  <div class="custom-toggle-switch d-flex align-items-center mb-4">
                    <input id="toggleswitchPrimary" v-model="submitData.data.status" type="checkbox">
                    <label for="toggleswitchPrimary" class="label-primary"></label><span class="ms-3">{{
                      $t('global.status')
                    }}</span>
                  </div>
                  <template v-if="errors['status']">
                    <error-message v-for="(errorMessage, index) in errors['status']" :key="index">
                      {{ errorMessage }}
                    </error-message>
                  </template>
                </div>

                <div class="col-md-12 mt-2">
                  <label class="form-label">{{ $t('global.image') }} ({{ $t('global.optional') }})</label>
                  <div class="row img-div-position">
                    <div class="col-12 text-end">
                      <button
                          type="button" class="btn btn-danger btn-sm"
                          @click="imageUpload = ''"
                          v-if="imageUpload"
                      >
                        {{ $t('global.deleteImage') }}
                      </button>
                    </div>
                    <div class="col-md-12 mt-3 d-flex flex-wrap flex-fill h-100">
                      <div class="btn btn-outline-light waves-effect" style="width: 100%; height:90%">

                                  <span v-if="!imageUpload && !submitData.data.image" style="margin-top:35%;">
                                      <br><i class="bi bi-cloud-upload fs-40" style="font-size: 85px;"></i>
                                      <i class="fas fa-cloud-upload-alt ml-3" aria-hidden="true"></i>
                                  </span>

                        <input name="mediaPackageUpload" type="file" @change="preview"
                               id="photoPersonal2" accept="image/*">

                        <div id="container-images33" class="row justify-content-center h-100"></div>

                        <div v-if="imageUpload && !submitData.data.image" class="row justify-content-center h-100">
                          <figure class="col-3" v-if="!imageUpload.mime_type.includes('application/pdf')">
                            <img :src="imageUpload.url" class="img-fluid rounded h-100 w-100 m-1" />
                          </figure>
                          <figure class="col-3" v-else>
                            <img src="/assets/images/pdf.png" class="img-fluid rounded h-100 w-100 m-1" />
                          </figure>
                        </div>

                        <template v-if="errors['property.image']">
                          <error-message v-for="(errorMessage, index) in errors['image']" :key="index">
                            {{ errorMessage }}
                          </error-message>
                        </template>

                      </div>

                    </div>
                  </div>
                </div>

              </div>
            </div>
            <div class="modal-footer">
              <button v-if="type != 'edit'" :disabled="!is_disabled" @click.prevent="resetModal" type="button"
                      class="btn btn-secondary">{{ $t('global.AddNewRecord') }}</button>
              <template v-if="!is_disabled">
                <button type="submit" v-if="!loading" @click.prevent="AddSubmit" class="btn btn-primary">{{
                    $t('global.Submit') }}</button>

                <button class="btn btn-primary btn-loader" v-else>
                  <span class="me-2">{{ $t('global.Loading') }}</span>
                  <span class="loading"><i class="ri-loader-2-fill fs-16"></i></span>
                </button>
              </template>
            </div>
          </div>
        </div>
      </div>
    </div>
</template>

<script setup>
import {computed, onMounted, reactive, ref, toRefs, watch, nextTick, defineComponent} from "vue";
  import { useI18n } from "vue-i18n";
  import { maxLength, minLength, required, email, sameAs, alphaNum, requiredIf } from "@vuelidate/validators";
  import useVuelidate from "@vuelidate/core";
  import adminApi from "../../../api/adminAxios";
  import Button from 'primevue/button';
  import Role from "../role/ModalCreateAndUpdate.vue";

  setTimeout(async () => {
    let myModalEl = document.getElementById('admin-modal')
    myModalEl.addEventListener('show.bs.modal', function (event) {
      resetModal();
    })
    myModalEl.addEventListener('hidden.bs.modal', function (event) {
      resetModalHidden();
    })
  }, 150);

  defineOptions({ name: 'Admin' });

  defineComponent({ Button, Role });

  const emit = defineEmits(['created']);

  const props = defineProps({
    type: { default: 'create' },
    dataRow: { default: '' },
    changeRole: { default: 0 },
  });

  const errors = ref([]);
  let loading = ref(false);
  let is_disabled = ref(false);
  let roleShow = ref(false);
  const { t } = useI18n({});
  const id = ref(null);
  const imageUpload = ref('');
  const is_valid = ref(true);
  let mainRole = ref([]);

  let getMainRoleViews = () => {
    loading.value = true;

    adminApi.get(`/dashboard/all_roles`)
        .then((res) => {
          mainRole.value = res.data.data;
        })
        .catch((err) => {
          console.log(err.response.data);
        })
        .finally(() => {
          loading.value = false;
        })
  }

  function defaultData() {
    submitData.data.status = true;
    submitData.data.name = '';
    submitData.data.phone = '';
    submitData.data.email = '';
    submitData.data.role_name = '';
    submitData.data.password = '';
    submitData.data.confirmation = '';
    submitData.data.image = '';
    imageUpload.value = '';
    is_disabled.value = false;
    errors.value = {};
    let containerImages = document.querySelector("#container-images33");
    if (containerImages) {
      containerImages.innerHTML = "";
    }
  }
  function resetModal() {
    defaultData();
    getMainRoleViews();
    setTimeout(async () => {
      if (props.type != 'edit') {
      } else {
        id.value = props.dataRow.id;
        adminApi.get(`dashboard/admins/${props.dataRow.id}`)
            .then((res) => {
              loading.value = true;
              let l = res.data.data;
              submitData.data.name = l.name;
              submitData.data.phone = l.phone;
              submitData.data.email = l.email;
              submitData.data.role_name = l.role_name;
              submitData.data.status = l.status == 1;
              if(l.media){
                imageUpload.value = l.media ?? '';
              }
            })
            .catch((err) => {
              console.log(err);
            })
            .finally(() => {
              loading.value = false;
            })
      }
    }, 50);
  }
  function resetModalHidden() {
    defaultData();
    nextTick(() => { v$.value.$reset() });
  }

  //start design
  let submitData = reactive({
    data: {
      status: true,
      name: '',
      email: '',
      password: '',
      confirmation: '',
      phone: '',
      role_name: '',
      image: ''
    }
  });


  const mustBeCoolPhone = (value) => value.replace(/ /g,'').match(/01[0-9]{9}/);
  const rules = computed(() => {
    return {
      name: {
        minLength: minLength(1),
        maxLength: maxLength(100),
        required
      },
      email: {
        email,
        required,
        maxLength: maxLength(150),
      },
      password: {
        required : requiredIf(function(model){return props.type =='create';}),
        minLength: minLength(8),
        maxLength: maxLength(16),
        alphaNum
      }
      ,
      confirmation: {
        required : requiredIf(function(model){return props.type =='create';}),
        sameAs: sameAs(submitData.data.password)
      },
      phone: {
        required,
        integer: mustBeCoolPhone
      },
      role_name: {
        required
      },
      image: {},

    }
  });

  const v$ = useVuelidate(rules, submitData.data);

  const phoneValidation = (e) => {
    is_valid.value = e.valid;
    if (e.valid == undefined){
      is_valid.value = true;
    }
  }

  const preview = (e) => {
    let containerImages = document.querySelector("#container-images33");
    containerImages.innerHTML = "";

    if(e) {
      submitData.data.image = {};
      submitData.data.image = e.target.files[0];
      if(submitData.data.image.type.includes('application/')) {
        let figure = document.createElement('figure');
        figure.className = 'col-3';
        let img = document.createElement('img');
        img.className = 'img-fluid rounded h-100 w-100 m-1';
        img.setAttribute('src', '/assets/images/pdf.png');
        figure.appendChild(img);
        containerImages.appendChild(figure);
      }else {
        let reader = new FileReader();
        let figure = document.createElement('figure');
        figure.className = 'col-3';

        reader.onload = () => {
          let img = document.createElement('img');
          img.className = 'img-fluid rounded h-100 w-100 m-1';
          img.setAttribute('src', reader.result);
          figure.appendChild(img);
        }

        containerImages.appendChild(figure);
        reader.readAsDataURL(submitData.data.image);
      }

    }

  };

  const AddSubmit = () =>  {

    v$.value.$validate();
    errors.value = {};

    if (!v$.value.$error && is_valid.value) {
        is_disabled.value = false;
        loading.value = true;

      let formData = new FormData();

      formData.append('status', submitData.data.status ? 1 : 0);
      formData.append('name', submitData.data.name ?? '');
      formData.append('phone', submitData.data.phone.replace(/ /g,'') ?? '');
      formData.append('email', submitData.data.email ?? '');
      formData.append('password', submitData.data.password ?? '');
      formData.append('confirmation', submitData.data.confirmation ?? '');
      formData.append('role_name', submitData.data.role_name ?? '');
      if (submitData.data.image) { formData.append('image', submitData.data.image); }
      if (props.type == 'edit') {formData.append('_method', 'PUT');}

      let url = props.type !== 'edit' ? `dashboard/admins`: `dashboard/admins/${id.value}`;

        adminApi.post(`${url}`, formData)
            .then((res) => {
              if(props.type !== 'edit') {
                Swal.fire({
                  icon: 'success',
                  title: `${t('global.AddedSuccessfully')}`,
                  showConfirmButton: false,
                  timer: 1500
                });
                is_disabled.value = true;
              }else {
                Swal.fire({
                  icon: 'success',
                  title: `${t('global.EditSuccessfully')}`,
                  showConfirmButton: false,
                  timer: 1500
                });
              }
              emit("created");
            })
            .catch((err) => {
              if (err) {
                if (err.response) {
                  if(err.response.status == 400) {
                    Swal.fire({
                      icon: 'error',
                      title: err.response.data.message,
                      timer: 4000
                    });
                  }else {
                    if (err.response.data) {
                      errors.value = err.response.data.errors;
                      setTimeout(() => {
                        errors.value = {};
                      },3000);
                    }
                  }
                }
              }
            })
            .finally(() => {
              loading.value = false;
            });
      }

  }

  const showRole = () => {
    roleShow.value = true;
    $('#role-modal').modal('show');
    document.querySelector('.role-select').click();
  }

  watch(() => props.changeRole, (newV,old) => {
      getMainRoleViews();
  })

</script>

<style scoped>

input[type="file"] {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 100%;
  padding: 0;
  margin: 0;
  cursor: pointer;
  filter: alpha(opacity=0);
  opacity: 0;
}

.waves-effect[data-v-d8970579] {
  background-color: #e9e9e9;
}

</style>
