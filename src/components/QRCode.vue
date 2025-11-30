<script setup>
import { ref } from 'vue'

const workerId = ref('W12345')
const qrUrl = ref(`https://projectkiritu.com/tip/${workerId.value}`)
</script>

<template>
  <v-card class="mb-4" color="grey-lighten-4">
    <v-card-title>Worker QR Code</v-card-title>
    <v-card-text>
      <div>Scan this QR code to tip this worker:</div>
      <v-img src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data={{qrUrl}}" alt="QR Code" width="150" height="150" class="mt-2" />
      <div class="mt-2">Link: <a :href="qrUrl" target="_blank">{{ qrUrl }}</a></div>
    </v-card-text>
  </v-card>
</template>

<style scoped>
</style>