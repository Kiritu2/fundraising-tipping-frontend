<template>
  <v-app-bar color="white" flat app>
    <v-row class="w-100" align="center" justify="space-between">
      <v-col cols="2" class="d-flex align-center">
        <v-toolbar-title class="font-weight-bold text-teal-darken-2 text-h5">Kiritu</v-toolbar-title>
      </v-col>
      <v-col cols="6" class="d-flex justify-center">
        <v-btn text to="/">Home</v-btn>
        <v-btn text to="/fundraiser">Fundraising</v-btn>
        <v-btn text to="/tip/id">Tipping</v-btn>
      </v-col>
      <v-col cols="2" class="d-flex justify-end">
        <v-btn color="red" class="font-weight-bold" to="/signUp">Sign Up</v-btn>
      </v-col>
    </v-row>
  </v-app-bar>
</template>

<script setup>
</script>

<style scoped>
.v-app-bar {
  box-shadow: 0 2px 8px rgba(0,0,0,0.04);
}
.v-btn {
  text-transform: none;
  font-size: 1rem;
}
</style>