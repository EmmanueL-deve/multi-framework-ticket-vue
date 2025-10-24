<template>
  <article class="card" :aria-labelledby="'t-'+ticket.id">
    <h3 :id="'t-'+ticket.id">{{ ticket.title }}</h3>
    <p>{{ ticket.description }}</p>
    <div style="display:flex;gap:8px;align-items:center;margin-top:8px;">
      <span :class="['status-tag', statusClass]">{{ ticket.status.replace('_',' ') }}</span>
      <small>Priority: {{ ticket.priority || 'medium' }}</small>
    </div>
    <div style="margin-top:10px; display:flex; gap:8px;">
      <button @click="$emit('edit', ticket)">Edit</button>
      <button @click="confirmDelete">Delete</button>
    </div>
  </article>
</template>

<script setup>
import { computed } from 'vue'
const props = defineProps({ ticket: Object })
const emit = defineEmits(['edit','delete'])
const statusClass = computed(()=> ticket.status==='open' ? 'status-open' : ticket.status==='in_progress' ? 'status-in_progress' : 'status-closed')
function confirmDelete(){ if(confirm('Delete this ticket?')) emit('delete', ticket.id) }
</script>
