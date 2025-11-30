<script setup>
import { ref } from 'vue'

const email = ref('')
const password = ref('')

function login() {
  // Demo: Save login state
  localStorage.setItem('isLoggedIn', true)
  // To Do: send login data to backend
}
</script>

<template>
  <v-card class="pa-4 mb-4" color="blue-lighten-5">
    <v-card-title>Login</v-card-title>
    <v-card-text>
      <v-text-field v-model="email" label="Email" required></v-text-field>
      <v-text-field v-model="password" label="Password" type="password" required></v-text-field>
    </v-card-text>
    <v-card-actions>
      <v-btn color="primary" @click="login">Login</v-btn>
    </v-card-actions>
    <v-card-text>
      New user? <router-link to="/signUp">Sign Up</router-link>
    </v-card-text>
  </v-card>
</template>

<style scoped>
</style>