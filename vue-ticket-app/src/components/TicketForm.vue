<template>
  <form @submit.prevent="submit" aria-label="Ticket form">
    <div class="form-group">
      <label for="t-title">Title</label>
      <input id="t-title" v-model="title" :aria-invalid="errors.title?true:false" />
      <small v-if="errors.title" role="alert" style="color:red">{{ errors.title }}</small>
    </div>
    <div class="form-group">
      <label for="t-desc">Description</label>
      <textarea id="t-desc" rows="4" v-model="desc"></textarea>
      <small v-if="errors.description" role="alert" style="color:red">{{ errors.description }}</small>
    </div>
    <div class="form-group">
      <label for="t-status">Status</label>
      <select id="t-status" v-model="status">
        <option value="open">open</option>
        <option value="in_progress">in_progress</option>
        <option value="closed">closed</option>
      </select>
      <small v-if="errors.status" role="alert" style="color:red">{{ errors.status }}</small>
    </div>
    <div class="form-group">
      <label for="t-priority">Priority</label>
      <select id="t-priority" v-model="priority">
        <option value="low">low</option>
        <option value="medium">medium</option>
        <option value="high">high</option>
      </select>
    </div>
    <div style="display:flex; gap:8px;">
      <button type="submit">Save</button>
      <button type="button" class="secondary" @click="$emit('cancel')">Cancel</button>
    </div>
  </form>
</template>

<script setup>
import { ref, watch } from 'vue'
const props = defineProps({ initial: Object })
const emit = defineEmits(['save','cancel'])
const title = ref(props.initial?.title || '')
const desc = ref(props.initial?.description || '')
const status = ref(props.initial?.status || 'open')
const priority = ref(props.initial?.priority || 'medium')
const errors = ref({})

watch([title, status], ()=> errors.value = {})

function validate(){
  const e = {}
  if(!title.value || title.value.trim()==='') e.title = 'Title is required'
  if(!['open','in_progress','closed'].includes(status.value)) e.status = 'Choose a valid status'
  if(desc.value && desc.value.length>1000) e.description = 'Description too long'
  errors.value = e
  return Object.keys(e).length===0
}

function submit(){
  if(!validate()) return
  emit('save', { title: title.value.trim(), description: desc.value.trim(), status: status.value, priority: priority.value })
}
</script>
