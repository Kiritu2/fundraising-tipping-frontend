<script setup>
import FundraiserCard from '@/components/FundraiserCard.vue'
import TipForm from '@/components/TipForm.vue'
</script>

<template>
  <v-container fluid class="pa-0">
    <!-- Hero Section -->
    <v-row class="hero-section" align="center" justify="center">
      <v-col cols="12" md="6" class="d-flex flex-column justify-center">
        <h1 class="display-2 font-weight-bold mb-4">
          Connecting people <span class="text-primary">around the world</span>
        </h1>
        <p class="subtitle-1 mb-4">
          Fundraising & Tipping made easy with Kiritu.<br>
          Empower your cause, support your team, and make a difference.
        </p>
        <v-btn color="red" size="large" class="mb-4" to="/signUp">Get Started</v-btn>
        <v-list dense>
          <v-list-item>🛡️ Secure & Private</v-list-item>
          <v-list-item>🔔 Real-time Notifications</v-list-item>
          <v-list-item>💳 Easy QR Tipping</v-list-item>
        </v-list>
      </v-col>
      <v-col cols="12" md="6" class="d-flex justify-center">
        <v-img
          src="https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=800&q=80"
          alt="Hero"
          class="hero-img"
          width="420"
          height="420"
          cover
        ></v-img>
      </v-col>
    </v-row>

    <!-- Services Section -->
    <v-row class="mt-12 mb-8" justify="center" align="center">
      <v-col cols="12" md="4">
        <v-card class="pa-6 service-card" color="white">
          <v-row align="center">
            <v-col cols="3" class="d-flex justify-center">
              <span class="service-emoji">🎯</span>
            </v-col>
            <v-col cols="9">
              <v-card-title class="font-weight-bold">Fundraising</v-card-title>
              <v-card-text>
                Admins create fundraisers, share links, and track live contributions.
              </v-card-text>
            </v-col>
          </v-row>
        </v-card>
      </v-col>
      <v-col cols="12" md="4">
        <v-card class="pa-6 service-card" color="white">
          <v-row align="center">
            <v-col cols="3" class="d-flex justify-center">
              <span class="service-emoji">💸</span>
            </v-col>
            <v-col cols="9">
              <v-card-title class="font-weight-bold">Tipping</v-card-title>
              <v-card-text>
                Workers get unique QR codes for customers to send tips and view totals in real-time.
              </v-card-text>
            </v-col>
          </v-row>
        </v-card>
      </v-col>
      <v-col cols="12" md="4">
        <v-card class="pa-6 service-card" color="white">
          <v-row align="center">
            <v-col cols="3" class="d-flex justify-center">
              <span class="service-emoji">📈</span>
            </v-col>
            <v-col cols="9">
              <v-card-title class="font-weight-bold">Live Dashboard</v-card-title>
              <v-card-text>
                View fundraising and tipping stats in real-time, with instant notifications.
              </v-card-text>
            </v-col>
          </v-row>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<style scoped>
.hero-section {
  min-height: 480px;
  background: #f8fafc;
}
.hero-img {
  border-radius: 24px;
  box-shadow: 0 8px 32px rgba(0,0,0,0.08);
}
.service-card {
  border-radius: 18px;
  box-shadow: 0 4px 16px rgba(0,0,0,0.06);
  min-height: 220px;
}
.service-emoji {
  font-size: 2.5rem;
}
</style>