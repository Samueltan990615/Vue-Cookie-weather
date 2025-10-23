<script setup>
//import { useRoute, useRouter } from 'vue-router'
//const router = useRouter()
//const route = useRoute()

//function go(path) {
//  router.push(path)
//}
import {ref} from "vue";
  import HomeComp from './AnotherVue/Home.vue';
  import AboutComp from './AnotherVue/About.vue';
  import StoreComp from './AnotherVue/Store.vue';
  import WeatherComp from './AnotherVue/Weather.vue';
  import ContractComp from './AnotherVue/Contract.vue';
  let page = ref("Home");
  let change = function(clickedPage){
    page.value=clickedPage;
    console.log(clickedPage)
  };
</script>

<template>
  <div id="app">
      <h1>🍪 餅乾互動網站</h1>
      <nav>
        <!--<span :class="{ current: route.path === '/home' }" @click="go('/home')">首頁畫面</span>-->
        <!--<span :class="{ current: route.path === '/about' }" @click="go('/about')">簡介介紹</span>-->
        <!--<span :class="{ current: route.path === '/store' }" @click="go('/store')">商店購物</span>-->
        <!--<span :class="{ current: route.path === '/weather' }" @click="go('/weather')">天氣查詢</span>-->
        <!--<span :class="{ current: route.path === '/contract' }" @click="go('/contract')">維修聯絡</span>-->
        <span :class="page==='Home'?'current':''" @click="change('Home');">首頁畫面</span>
        <span :class="page==='About'?'current':''" @click="change('About');">簡介介紹</span>
        <span :class="page==='Store'?'current':''" @click="change('Store');">商店購物</span>
        <span :class="page==='Weather'?'current':''" @click="change('Weather');">天氣查詢</span>
        <span :class="page==='Contract'?'current':''" @click="change('Contract');">維修聯絡</span>
      </nav>

    <main>
      <!--<router-view></router-view>-->
      <HomeComp v-if="page==='Home'"></HomeComp>
      <AboutComp v-if="page==='About'"></AboutComp>
      <StoreComp v-if="page==='Store'"></StoreComp>
      <WeatherComp v-if="page==='Weather'"></WeatherComp>
      <ContractComp v-if="page==='Contract'"></ContractComp>
    </main>
  </div>
</template>

<style scoped>
#app {
  font-family: "Microsoft JhengHei", sans-serif;
  background: #fafafa;
  min-height: 100vh;
  width:10000px;
}

header {
  background-color: #ffe9b3;
  padding: 15px;
  box-shadow: 0 2px 5px rgba(0,0,0,0.1);
}

h1 {
  margin: 0;
  font-size: 22px;
}

nav {
  margin-top: 10px;
}

nav span {
  margin-right: 15px;
  cursor: pointer;
  font-weight: 500;
}

nav span.current {
  color: #ff6600;
  font-weight: bold;
  text-decoration: underline;
}

main {
  padding: 20px;
}
</style>
