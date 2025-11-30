<script setup>
const isLoggedIn = JSON.parse(localStorage.getItem( "isLoggedin"));

import { ref } from 'vue'

const notifications = ref([
  { message: 'New contribution received!', time: 'Just now' },
  { message: 'Worker tipped $10', time: '2 min ago' },
])
</script>
 
<template>
<v-app-bar color="teal-lighten-1">
    <v-app-bar-title>KKM Dishes</v-app-bar-title>

    <v-btn to="/"> Home</v-btn>
    <v-btn to="/menu">Menu</v-btn>
    <v-btn to="/reservation">Reservation</v-btn>
    <v-btn to="contactus">Contact Us</v-btn>
    <v-btn to="orders" v-if="isLoggedIn">My Orders</v-btn>

    <v-avatar to="userprofile" v-if="isLoggedIn">
        <span class="text-h5 text-white">A</span>
        </v-avatar>

    <v-btn to="/login" v-else>Login</v-btn>
</v-app-bar>

<v-card class="mb-4" color="yellow-lighten-4">
    <v-card-title>Notifications</v-card-title>
    <v-list>
      <v-list-item v-for="(note, i) in notifications" :key="i">
        <v-list-item-content>
          <v-list-item-title>{{ note.message }}</v-list-item-title>
          <v-list-item-subtitle>{{ note.time }}</v-list-item-subtitle>
        </v-list-item-content>
      </v-list-item>
    </v-list>
  </v-card>
</template>

<style scoped>
</style>