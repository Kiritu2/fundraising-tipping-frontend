
<script setup>
import { RouterView } from 'vue-router'
import NavBar from './components/Navbar.vue' // import the NavBar
</script>


<template>
 <v-app>
   <NavBar/> 
   <v-main>
     <RouterView />   
   </v-main>
 </v-app>
</template>
