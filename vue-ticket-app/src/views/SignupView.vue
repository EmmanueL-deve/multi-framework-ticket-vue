<template>
  <section style="max-width:480px; margin:0 auto">
    <h2>Sign up</h2>
    <form @submit.prevent="submit">
      <div class="form-group">
        <label for="email">Email</label>
        <input id="email" v-model="email" />
      </div>
      <div class="form-group">
        <label for="password">Password</label>
        <input id="password" type="password" v-model="password" />
      </div>
      <div v-if="error" role="alert" style="color:red">{{ error }}</div>
      <div style="display:flex; gap:8px; margin-top:8px;">
        <button type="submit">Create account</button>
      </div>
    </form>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuth } from '../composables/useAuth'

const router = useRouter()
const { signupMock } = useAuth()
const email = ref('')
const password = ref('')
const error = ref('')

function submit(){
  try{
    signupMock(email.value, password.value)
    router.push('/dashboard')
  }catch(e){
    error.value = e.message || 'Signup failed'
  }
}
</script>
