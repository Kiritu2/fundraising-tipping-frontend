<script setup>
import { ref, computed } from 'vue'

const contributions = ref(JSON.parse(localStorage.getItem('contributions') || '[]'))
const tips = ref(JSON.parse(localStorage.getItem('tips') || '[]'))

const totalRaised = computed(() => contributions.value.reduce((sum, c) => sum + Number(c.amount), 0))
const totalTips = computed(() => tips.value.reduce((sum, t) => sum + Number(t.amount), 0))
</script>

<template>
  <v-card class="mb-4" color="green-lighten-5">
    <v-card-title>Live Dashboard Status</v-card-title>
    <v-card-text>
      <div><strong>Total Raised:</strong> ${{ totalRaised }}</div>
      <div><strong>Total Tips:</strong> ${{ totalTips }}</div>
      <div class="mt-2">Contributions: {{ contributions.value.length }}</div>
      <div>Tips: {{ tips.value.length }}</div>
    </v-card-text>
  </v-card>
</template>

<style scoped>
</style>