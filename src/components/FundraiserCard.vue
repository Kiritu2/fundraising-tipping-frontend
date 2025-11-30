<script setup>
import { ref } from 'vue'

const fundraiser = ref({
  title: 'School Library Fundraiser',
  goal: 1000,
  raised: 420,
  description: 'Help us build a new library for our school! Share this link and contribute.'
})
</script>

<template>
  <v-card class="mb-4" color="cyan-lighten-5">
    <v-card-title>{{ fundraiser.title }}</v-card-title>
    <v-card-text>
      <div>{{ fundraiser.description }}</div>
      <div class="mt-2">Goal: ${{ fundraiser.goal }}</div>
      <div>Raised: ${{ fundraiser.raised }}</div>
      <v-progress-linear :model-value="(fundraiser.raised / fundraiser.goal) * 100" color="teal" height="8" rounded></v-progress-linear>
    </v-card-text>
    <v-card-actions>
      <v-btn color="primary" to="/fundraiser">View Fundraiser</v-btn>
    </v-card-actions>
  </v-card>
</template>

<style scoped>
</style>