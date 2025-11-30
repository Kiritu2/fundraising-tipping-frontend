<script setup>
import { ref } from 'vue'

const tipAmount = ref(null)
const workerName = ref('')
const customerName = ref('')

function sendTip() {
  // Demo: Save tip locally
  const tip = {
    worker: workerName.value,
    customer: customerName.value,
    amount: tipAmount.value,
    date: new Date().toLocaleString()
  }
  let tips = JSON.parse(localStorage.getItem('tips') || '[]')
  tips.push(tip)
  localStorage.setItem('tips', JSON.stringify(tips))
  // To Do: Integrate Paystack and backend
}
</script>

<template>
  <v-card class="pa-4 mb-4" color="deep-purple-lighten-5">
    <v-card-title>Send a Tip</v-card-title>
    <v-card-text>
      <v-text-field v-model="workerName" label="Worker Name" required></v-text-field>
      <v-text-field v-model="customerName" label="Your Name" required></v-text-field>
      <v-text-field v-model="tipAmount" label="Tip Amount" type="number" required></v-text-field>
    </v-card-text>
    <v-card-actions>
      <v-btn color="primary" @click="sendTip">Send Tip</v-btn>
    </v-card-actions>
  </v-card>
</template>

<style scoped>
</style>