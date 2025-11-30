<script setup>
import { ref } from 'vue'
import { useRouter } from "vue-router"

const router = useRouter()
const showPassword = ref(false)
const showConfirmPassword = ref(false)
const name = ref('')
const email = ref('')
const phone = ref('')
const deliveryAddress = ref('')
const password = ref('')
const confirmPassword = ref('')

function signup() {
  if (password.value !== confirmPassword.value) {
    alert('Passwords do not match!')
    return
  }
  const signUpData = {
    name: name.value,
    email: email.value,
    phone: phone.value,
    deliveryAddress: deliveryAddress.value,
    password: password.value,
  }
  localStorage.setItem('signUpData', JSON.stringify(signUpData))
  // To Do: send data to backend
}

function login() {
  try {
    //get user data
    let user = JSON.parse(localStorage.getItem("signUpData"));
    //check user details
    if (email.value = user.email && password.value == user.password) {
      localStorage.setItem("isLoggedIn", true);
      router.push('/')
    } else {
      console.log("Invalid credentials")
    }
    // To Do: send data to backend
  } catch (err) {
    console.error('Sign up process failed', err)
  }
}
</script>

<template>
  <v-container align="center">
    <v-row>
      <v-col>
        <v-card class="pa-6 mb-4" width="600" color="teal-lighten-1">
          <v-card-title>Sign Up</v-card-title>
          <v-text-field v-model="name" label="Name" :rules="[(v) => !!v || 'Name is required']"></v-text-field>
          <v-text-field v-model="email" label="Email" :rules="[
            (v) => !!v || 'Email is required',
            (v) => /.+@.+\..+/.test(v) || 'Email must be valid',
          ]" required></v-text-field>
          <v-text-field v-model="phone" label="Phone" type="number"></v-text-field>
          <v-text-field v-model="deliveryAddress" label="Delivery address" :rules="[(v) => !!v || 'Delivery Address is required']"></v-text-field>
          <v-text-field v-model="password" label="Password" :append-icon="showPassword ? 'mdi-eye' : 'mdi-eye-off'"
            :type="showPassword ? 'text' : 'password'"
            @click:append="showPassword = !showPassword"
            :rules="[
              (v) => !!v || 'Password is required',
              (v) => v.length >= 8 || 'Password must be at least 8 characters',
            ]"
            required
          ></v-text-field>
          <v-text-field v-model="confirmPassword" label="Confirm Password" :append-icon="showConfirmPassword ? 'mdi-eye' : 'mdi-eye-off'"
            :type="showConfirmPassword ? 'text' : 'password'"
            @click:append="showConfirmPassword = !showConfirmPassword"
            :rules="[
              (v) => !!v || 'Please confirm your password',
              (v) => v === password.value || 'Passwords must match',
            ]"
            required></v-text-field>
          <v-card-text>Already registered?
            <router-link to="/login">Back to Login</router-link>
          </v-card-text>
          <v-card-actions>
            <v-btn color="white" variant="elevated" @click="signup">Sign Up</v-btn>
          </v-card-actions>
        </v-card>
        <v-card class="pa-6" width="600" color="teal-lighten-1">
          <v-card-title>Login</v-card-title>
          <v-text-field v-model="email" label="Email" :rules="[
            (v) => !!v || 'Email is required',
            (v) => /.+@.+\..+/.test(v) || 'Email must be valid',
          ]" required></v-text-field>
          <v-text-field v-model="password" label="Password" :append-icon="showPassword ? 'mdi-eye' : 'mdi-eye-off'"
            :type="showPassword ? 'text' : 'password'"
            @click:append="showPassword = !showPassword"
            :rules="[
              (v) => !!v || 'Password is required',
              (v) => v.length >= 8 || 'Password must be at least 8 characters',
            ]"
            required></v-text-field>
          <v-card-text> Don't have an account?
            <router-link to="/signup"></router-link>
          </v-card-text>
          <v-card-actions>
            <v-btn color="white" variant="elevated" @click="login">login</v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

