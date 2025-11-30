<script setup>
import { ref } from 'vue'

const amount = ref(null)
const name = ref('')
const email = ref('')

function contribute() {
  // Demo: Save contribution locally
  const contribution = {
    name: name.value,
    email: email.value,
    amount: amount.value,
    date: new Date().toLocaleString()
  }
  let contributions = JSON.parse(localStorage.getItem('contributions') || '[]')
  contributions.push(contribution)
  localStorage.setItem('contributions', JSON.stringify(contributions))
  // To Do: Integrate Paystack and backend
}
</script>

<template>
  <v-card class="pa-4 mb-4" color="teal-lighten-5">
    <v-card-title>Contribute to Fundraiser</v-card-title>
    <v-card-text>
      <v-text-field v-model="name" label="Name" required></v-text-field>
      <v-text-field v-model="email" label="Email" required></v-text-field>
      <v-text-field v-model="amount" label="Amount" type="number" required></v-text-field>
    </v-card-text>
    <v-card-actions>
      <v-btn color="primary" @click="contribute">Contribute</v-btn>
    </v-card-actions>
  </v-card>
</template>

<style scoped>
</style>