<template>
    <div class="page">

      <!-- Header admin -->
      <Header />
      <!-- /Header admin -->

      <!-- Header admin -->
      <Sidebar />
      <!-- /Sidebar admin -->

      <!-- Start::app-content -->
      <div class="main-content app-content">
          <router-view v-slot="{ Component }">
              <transition name="scale" mode="out-in">
                  <component :is="Component" />
              </transition>
          </router-view>
      </div>
      <!-- End::app-content -->

      <!-- Header admin -->
      <Footer />
      <!-- /Footer admin -->

    </div>
</template>

<script setup>

    import { defineComponent, onMounted } from "vue";
    import Header from "../components/layout/Header.vue";
    import Sidebar from "../components/layout/Sidebar.vue";
    import Footer from "../components/layout/Footer.vue";
    import {useRoute} from "vue-router";

   defineComponent({
     Header, Sidebar, Footer
   });

   onMounted(() => {
     window.addEventListener('scroll', stickyFn);
     var navbar = document.getElementById("sidebar");
     var sticky = navbar.offsetTop;
     function stickyFn() {
       if (window.scrollY >= 75) {
         navbar.classList.add("sticky-pin")
       } else {
         navbar.classList.remove("sticky-pin");
       }
     }
     window.addEventListener('scroll', stickyFn);
     window.addEventListener('DOMContentLoaded', stickyFn);
 });

  const route = useRoute();

  import('../helper/defaultmenu.min.js');
  import('../helper/custom.js');
  import('../helper/custom-switcher.min.js');

</script>

<style scoped>

</style>
