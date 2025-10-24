import { createRouter, createWebHistory } from 'vue-router'
import Landing from '../views/LandingView.vue'
import Login from '../views/LoginView.vue'
import Signup from '../views/SignupView.vue'
import Dashboard from '../views/DashboardView.vue'
import Tickets from '../views/TicketsView.vue'

const routes = [
  { path: '/', component: Landing },
  { path: '/auth/login', component: Login },
  { path: '/auth/signup', component: Signup },
  { path: '/dashboard', component: Dashboard, meta: { requiresAuth: true } },
  { path: '/tickets', component: Tickets, meta: { requiresAuth: true } },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach((to, from) => {
  const publicPages = ['/', '/auth/login', '/auth/signup']
  const authRequired = !publicPages.includes(to.path)
  const session = JSON.parse(localStorage.getItem('ticketapp_session') || 'null')
  if (authRequired && !session) {
    return { path: '/auth/login' }
  }
})

export default router
