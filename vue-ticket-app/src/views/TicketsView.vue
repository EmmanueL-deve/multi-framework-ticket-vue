<template>
  <section>
    <h2>Tickets</h2>
    <div style="display:flex; gap:8px">
      <button @click="showNew">New Ticket</button>
    </div>
    <div style="margin-top:12px">
      <div v-if="showForm" class="card"><TicketForm @save="createTicket" @cancel="cancelForm" /></div>
      <div v-if="editing" class="card"><h3>Editing</h3><TicketForm :initial="editing" @save="updateTicket" @cancel="cancelEdit" /></div>
    </div>
    <div style="margin-top:12px" class="grid">
      <div v-if="tickets.length===0" class="card">No tickets yet</div>
      <TicketCard v-for="t in tickets" :key="t.id" :ticket="t" @edit="startEdit" @delete="deleteTicket" />
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import TicketCard from '../components/TicketCard.vue'
import TicketForm from '../components/TicketForm.vue'
import { loadTickets, saveTickets } from '../composables/useTickets'

function uid(){ return Math.random().toString(36).slice(2,9) }

const tickets = ref(loadTickets())
const editing = ref(null)
const showForm = ref(false)

function showNew(){ showForm.value = true; editing.value = null }
function createTicket(data){
  const t = { id: uid(), ...data, createdAt: Date.now(), updatedAt: Date.now() }
  tickets.value = [t, ...tickets.value]; saveTickets(tickets.value); showForm.value = false; alert('Ticket created')
}
function startEdit(ticket){ editing.value = ticket; showForm.value = false }
function updateTicket(data){
  tickets.value = tickets.value.map(t=> t.id===editing.value.id ? {...t, ...data, updatedAt: Date.now()} : t)
  saveTickets(tickets.value); editing.value = null; alert('Ticket updated')
}
function deleteTicket(id){ tickets.value = tickets.value.filter(t=> t.id!==id); saveTickets(tickets.value); alert('Ticket deleted') }
function cancelForm(){ showForm.value = false }
function cancelEdit(){ editing.value = null }
</script>
