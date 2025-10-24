import { ref } from 'vue'
const SESSION_KEY = 'ticketapp_session'
export function useAuth(){
  const session = ref(JSON.parse(localStorage.getItem(SESSION_KEY) || 'null'))
  function loginMock(email, password){
    if(!email || !password) throw new Error('Invalid credentials')
    const token = 'mock-token-' + Math.random().toString(36).slice(2)
    const s = { token, user: { email, name: 'EMIRATE' }, createdAt: Date.now() }
    localStorage.setItem(SESSION_KEY, JSON.stringify(s))
    session.value = s
  }
  function signupMock(email, password){
    return loginMock(email, password)
  }
  function logout(){
    localStorage.removeItem(SESSION_KEY); session.value = null
  }
  function isAuthenticated(){ return !!session.value }
  return { session, loginMock, signupMock, logout, isAuthenticated }
}
