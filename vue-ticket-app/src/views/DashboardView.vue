<template>
  <section>
    <h2>Dashboard</h2>
    <div class="grid" style="grid-template-columns:repeat(3,1fr)">
      <div class="card"><h3>Total Tickets</h3><p style="font-size:18px">{{ total }}</p></div>
      <div class="card"><h3>Open</h3><p style="font-size:18px">{{ open }}</p></div>
      <div class="card"><h3>Resolved</h3><p style="font-size:18px">{{ resolved }}</p></div>
    </div>
    <div style="margin-top:16px"><router-link to="/tickets"><button>Go to Tickets</button></router-link></div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { loadTickets } from '../composables/useTickets'
const tickets = ref(loadTickets())
const total = tickets.value.length
const open = tickets.value.filter(t=>t.status==='open').length
const resolved = tickets.value.filter(t=>t.status==='closed').length
</script>
