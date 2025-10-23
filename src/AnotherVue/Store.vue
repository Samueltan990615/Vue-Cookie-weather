<script setup>
import { ref } from "vue";

const cookies = ref([
  { name: "巧克力餅乾", price: 45 },
  { name: "抹茶餅乾", price: 50 },
  { name: "奶油餅乾", price: 40 },
]);
</script>

<template>
  <div class="store">
    <h2>餅乾商店</h2>
    <table>
      <thead>
        <tr>
          <th>餅乾名稱</th>
          <th>價格</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(c, i) in cookies" :key="i">
          <td>{{ c.name }}</td>
          <td>{{ c.price }} 元</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
.store {
  padding: 20px;
  height: 80vh; 
  transform: translateY(-60px); 
}

table {
  width: 100%;
  border-collapse: collapse;
  text-align: left;
}

th, td {
  border: 1px solid #ddd;
  padding: 10px;
}
</style>
