<script setup>
import Navbar from '@/components/Navbar.vue'
import DashboardStatus from '@/components/DashboardStatus.vue'
import ContributionForm from '@/components/ContributionForm.vue'
import Notifications from '@/components/Notifications.vue'
</script>

<template>
  <v-app>
    <Navbar />
    <v-main>
      <v-container align="center">
        <v-row>
          <v-col cols="12" md="8">
            <v-card class="pa-6" color="teal-lighten-4">
              <v-card-title class="text-h5">Fundraiser Dashboard Demo</v-card-title>
              <v-card-text>
                Here you can view live fundraising totals, recent contributions, and manage your fundraiser campaigns.
              </v-card-text>
              <v-card-actions>
                <v-btn color="primary" to="/admin/dashboard">Go to Admin Dashboard</v-btn>
              </v-card-actions>
            </v-card>
            <DashboardStatus />
            <ContributionForm />
            <Notifications />
          </v-col>
        </v-row>
      </v-container>
    </v-main>
  </v-app>
</template>

<style scoped>
</style>