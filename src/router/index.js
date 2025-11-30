import { createRouter, createWebHistory } from 'vue-router'
import Home from '@/views/Home.vue'
import  AdminDashboard from '@/views/AdminDashboardForm.vue'
import Fundraiser from '@/views/Fundraiser/Login.vue'
import TipPage from '@/views/TipPage.vue'
import WorkerDashboard from '@/views/WorkerDashboard.vue'
import Login from '@/views/Login.vue'
import SignUp from '@/views/SignUp.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      name:'home',
      path:'/',
      component:Home
    },
    {
      name:'admin-dashboard',
      path:'/admin/dashboard',
      component:AdminDashboard
    },
    {
      name:'fundraiser',
      path:'/fundraiser',
      component:Fundraiser
    },
    {
      name:'login',
      path:'/login',
      component:Login
    },
    {
      name:'tip-page',
      path:'/tip/id',
      component:TipPage
    },
    {
      name:'worker-dashboard',
      path:'/worker/dashboard',
      component:WorkerDashboard
    },
    {
      name:'signUp',
      path:'/signUP',
      component:SignUp
    },
    

  ],
})

export default router
