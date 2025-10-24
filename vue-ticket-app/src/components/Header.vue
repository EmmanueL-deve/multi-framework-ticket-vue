<template>
  <header class="header" role="banner">
    <div class="header-inner">
      <div><router-link to="/"><strong>TicketApp — EMIRATE</strong></router-link></div>
      <nav aria-label="Main Navigation">
        <div v-if="auth"><router-link to="/dashboard">Dashboard</router-link> <router-link to="/tickets">Tickets</router-link> <button class="secondary" @click="handleLogout">Logout</button></div>
        <div v-else><router-link to="/auth/login">Login</router-link> <router-link to="/auth/signup">Get Started</router-link></div>
      </nav>
    </div>
  </header>
</template>

<script setup>
import { useAuth } from '../composables/useAuth'
const { isAuthenticated, logout } = useAuth()
const auth = isAuthenticated()
function handleLogout(){ logout(); window.location.href = '/auth/login' }
</script>
