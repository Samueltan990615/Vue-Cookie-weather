<script setup>
import { ref } from 'vue'

const selectedCityZh = ref('')
const selectedCityEn = ref('')
const weather = ref(null)
const error = ref('')

const cityMap = {
  台北: 'Taipei',
  新北: 'New Taipei',
  桃園: 'Taoyuan',
  新竹: 'Hsinchu',
  苗栗: 'Miaoli',
  台中: 'Taichung',
  嘉義: 'Chiayi',
  台南: 'Tainan',
  高雄: 'Kaohsiung',
  屏東: 'Pingtung',
  台東: 'Taitung',
  花蓮: 'Hualien',
  宜蘭: 'Yilan'
}

function translateToEnglish() {
  selectedCityEn.value = cityMap[selectedCityZh.value] || ''
}

async function getWeather() {
  error.value = ''
  weather.value = null

  if (!selectedCityEn.value) {
    error.value = '請選擇城市'
    return
  }

  try {
    const apiKey = '3c28e0ffd687653af76b9bcc5521fa36' 
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${selectedCityEn.value}&units=metric&lang=zh_tw&appid=${apiKey}`
    const res = await fetch(url)
    if (!res.ok) throw new Error('查無此城市')
    weather.value = await res.json()
  } catch (err) {
    error.value = err.message
  }
}
</script>

<template>
  <div class="weather">
    <h2>🌤️ 天氣查詢</h2>

    <!-- 中文選單 -->
    <label>選擇城市</label>
    <select v-model="selectedCityZh" @change="translateToEnglish">
      <option disabled value="">請選擇城市</option>
      <option v-for="(en, zh) in cityMap" :key="zh" :value="zh">{{ zh }}</option>
    </select>


    <button @click="getWeather">查詢天氣</button>

    <!-- 顯示天氣結果 -->
    <div v-if="weather" class="result">
      <h3>{{ weather.name }}</h3>
      <p>氣溫：{{ weather.main.temp }} °C</p>
      <p>天氣：{{ weather.weather[0].description }}</p>
      <p>濕度：{{ weather.main.humidity }}%</p>
      <!--<pre>{{ JSON.stringify(weather, null, 2) }}</pre>-->
    </div>

    <div v-if="error" class="error">{{ error }}</div>
  </div>
</template>



<style scoped>
.weather {
  text-align: center;
  padding: 2rem;
  display: flex;
  flex-direction: column;
  height: 80vh; 
  transform: translateY(-60px); 
}

input {
  padding: 8px;
  border-radius: 6px;
  border: 1px solid #888;
  background: #222;
  color: #fff;
  margin-right: 10px;
}

button {
  padding: 8px 12px;
  border: none;
  border-radius: 6px;
  background: #4fc3f7;
  color: black;
  cursor: pointer;
}

.error {
  color: #ff6b6b;
  margin-top: 10px;
}
</style>