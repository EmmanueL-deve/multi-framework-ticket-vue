<template>
  <footer class="footer" role="contentinfo" aria-label="Footer">
    <div class="footer-inner">
      <div>© {{ year }} TicketApp — EMIRATE</div>
      <div>Built with ❤️ • Accessible • Responsive</div>
    </div>
  </footer>
</template>

<script setup>
const year = new Date().getFullYear()
</script>
