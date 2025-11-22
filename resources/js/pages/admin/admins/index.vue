<template>
    <div class="container-fluid">
        <!-- Page Header -->
        <div class="d-md-flex d-block align-items-center justify-content-between my-4 page-header-breadcrumb">
            <h1 class="page-title fw-semibold fs-18 mb-0">{{ $t('global.employees') }}</h1>
            <div class="ms-md-1 ms-0">
                <nav>
                    <ol class="breadcrumb mb-0">
                        <li class="breadcrumb-item"><router-link :to="{ name: 'dashboard' }">{{ $t('global.home')
                                }}</router-link></li>
                        <li class="breadcrumb-item active" aria-current="page">{{ $t('global.employees') }}</li>
                    </ol>
                </nav>
            </div>
        </div>
        <!-- Page Header Close -->
        <!-- Start:: data table -->
        <div class="row">
            <div class="col-xl-12">
                <loader v-if="loading" />
                <div class="card custom-card">
                    <div class="card-header justify-content-between">
                        <search-and-filters @search="(val) => search.searchKey = val" />

                        <div class="prism-toggle">
                            <button v-if="permission.includes('admin create')" @click="showModelCreate"
                                class="btn btn-sm btn-primary-light" data-bs-toggle="modal"
                                data-bs-target="#admin-modal">
                                <i class="ri-add-line me-1 fw-semibold align-middle"></i>{{ $t('global.add') }}
                            </button>
                        </div>
                    </div>
                    <div class="card-body">
                        <div class="table-responsive mb-2">
                            <table class="table text-nowrap table-striped">
                                <thead>
                                    <tr>
                                        <th scope="col">#</th>
                                        <th class="text-center" scope="col">{{ $t('global.image') }}</th>
                                        <th class="text-center" scope="col">{{ $t('global.name') }}</th>
                                        <th class="text-center" scope="col">{{ $t('global.phone') }}</th>
                                        <th class="text-center" scope="col">{{ $t('global.email') }}</th>
                                        <th class="text-center" scope="col">{{ $t('global.role_name') }}</th>
                                        <th class="text-center" scope="col">{{ $t('global.status') }}</th>
                                        <th class="text-center" scope="col">{{ $t('global.action') }}</th>
                                    </tr>
                                </thead>
                                <tbody v-if="data && data.length">
                                    <tr v-for="(item, index) in data" :key="item.id">
                                        <td scope="row">{{ index + 1 }}</td>
                                        <td class="text-center" >
                                            <div class="d-flex justify-content-center align-items-center">
                                                <div class="me-3">
                                                    <span class="avatar avatar-xxl bg-light" v-if="item.media">
                                                        <img :src="item.media.url" alt="" style="width: 100%; height: 100%">
                                                    </span>
                                                </div>
                                            </div>
                                        </td>
                                        <td class="text-center" >{{ item.name }}</td>
                                        <td class="text-center" >{{ item.phone }}</td>
                                        <td class="text-center" >{{ item.email }}</td>
                                        <td class="text-center">
                                          <span class="badge rounded-pill bg-info-transparent">{{ item.role_name }}</span>
                                        </td>
                                        <td class="text-center" >
                                            <span class="badge rounded-pill bg-success-transparent"
                                                v-if="item.status">{{ $t('global.activated') }}</span>
                                            <span class="badge rounded-pill bg-danger-transparent" v-else>{{
                                                $t('global.Inactive') }}</span>
                                        </td>
                                        <td>
                                            <div class="hstack gap-2 fs-15 row justify-content-center">
                                                <button v-if="permission.includes('admin edit')"
                                                    @click.prevent="showEditMode(item)" data-bs-toggle="modal"
                                                    data-bs-target="#admin-modal"
                                                    class="btn btn-icon btn-sm btn-primary-transparent rounded-pill"
                                                    :title="$t('global.update')">
                                                    <i class="ri-edit-line"></i>
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                </tbody>
                                <tbody v-else>
                                    <tr>
                                        <th class="text-center" colspan="8">{{ $t('global.NoDataFound') }}</th>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                        <Pagination :limit="2" :data="dataPaginate" @pagination-change-page="getData">
                            <template #prev-nav>
                                <span>&lt; {{ $t('global.Previous') }}</span>
                            </template>
                            <template #next-nav>
                                <span>{{ $t('global.Next') }} &gt;</span>
                            </template>
                        </Pagination>
                    </div>
                </div>
            </div>
        </div>
        <!-- End:: data table -->
        <ModalCreateAndUpdate v-model="modalShow" :type="type" :dataRow="dataRow" @created="getData(pagePaginate)" :changeRole="changeRole" />
        <Role :type="'create'"  @created="() => changeRole += 1" />
    </div>
</template>

<script setup>

  import {onBeforeMount, inject, ref, defineComponent} from "vue";
  import crud from "../../../composable/crud_structure";
  import ModalCreateAndUpdate from "./ModalCreateAndUpdate.vue";
  import Role from "../role/ModalCreateAndUpdate.vue";

  defineOptions({ name: 'admin'});
  defineComponent({ ModalCreateAndUpdate, Role });

  const selectedUser = ref({});

  const changeRole = ref(0);

  const { getData, loading, data, dataPaginate, permission, uri, showModelCreate, showEditMode, showModelReason, deleteData, search, type, dataRow, modalShow, reasonShow ,pagePaginate} = crud();

  search.value = {
    searchKey: '',
    searchInTranslations: false,
    columns: ['id', 'name', 'phone', 'email'],
    searchInRelations: [
      {
        relation: 'roles',
        columns: ['name'],
        searchInRelationTranslations: false
      }
    ]
  }

  onBeforeMount(() => {
    uri.value = 'dashboard/admins';
    getData();
  });

</script>
