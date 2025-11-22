<template>
    <div class="page error-bg" id="particles-js">
        <!-- Start::error-page -->
        <div class="error-page">
            <div class="container">
                <div class="text-center p-5 my-auto">
                    <div class="row align-items-center justify-content-center h-100">
                        <div class="col-xl-7">
                            <p class="error-text mb-sm-0 mb-2">404</p>
                            <p class="fs-18 fw-semibold mb-3" v-html="$t('global.The page you are looking')"></p>
                            <div class="row justify-content-center mb-5">
                                <div class="col-xl-6">
                                    <p class="mb-0 op-7">{{ $t('global.WeAreSorryForTheInconvenience') }}</p>
                                </div>
                            </div>
                            <router-link :to="{ name:`dashboard`}" class="btn btn-primary"><i class="ri-arrow-left-line align-middle me-1 d-inline-block"></i>{{ $t('global.back') }}</router-link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';

defineOptions({ name: 'Page404'});

</script>

<style scoped>

</style>
