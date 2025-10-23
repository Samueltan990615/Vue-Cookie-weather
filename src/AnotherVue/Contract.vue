<script setup>
import { ref } from "vue";

const name = ref("");
const message = ref("");
const submitted = ref(false);

function submitForm() {
  submitted.value = true;
}
</script>

<template>
  <div class="contract">
    <h2>維修與聯絡</h2>

    <div v-if="!submitted">
      <input v-model="name" placeholder="請輸入姓名" />
      <textarea v-model="message" placeholder="請輸入問題或建議"></textarea>
      <button @click="submitForm">送出</button>
    </div>

    <div v-else>
      <p>感謝您的回覆，{{ name }}！我們將儘快回覆您。</p>
    </div>
  </div>
</template>

<style scoped>
.contract {
  padding: 20px;
  height: 80vh; 
  transform: translateY(-60px); 
}

input, textarea {
  display: block;
  width: 100%;
  margin-bottom: 10px;
  padding: 8px;
}

button {
  padding: 8px 16px;
}

</style>