<template>
   <v-app-bar color = "cyan-darken-3">
      <v-app-bar-title>fundraising-tipping-frontend</v-app-bar-title>
      <v-btn to="/"> Home</v-btn>
      <v-btn to="/products"> Products</v-btn>
      <v-btn v-if="isLoggedIn" to="/orders"> My Orders</v-btn>
      <v-btn v-if="isLoggedIn && isAdmin" to="/admin"> Admin</v-btn>
      <v-btn v-if="!isLoggedIn" to="/login"> Login</v-btn>
      <v-btn v-else to="/profile"> Profile</v-btn>
   </v-app-bar>
</template>

<script setup>

const isLoggedIn = localStorage.getItem("isLoggedIn");
const isAdmin = localStorage.getItem("isAdmin");

</script>