<template>
  <section>
    <div class="hero" role="region" aria-label="Hero">
      <div class="decor-circle circle-1" aria-hidden="true"></div>
      <div class="decor-circle circle-2" aria-hidden="true"></div>
      <h1>TicketApp — Manage your tasks with ease</h1>
      <p>Simple, responsive ticket management. Create, track, and resolve issues quickly.</p>
      <div style="margin-top:16px; display:flex; gap:8px;">
        <router-link to="/auth/signup"><button>Get Started</button></router-link>
        <router-link to="/auth/login"><button class="secondary">Login</button></router-link>
      </div>
      <div class="wave" aria-hidden="true"></div>
    </div>

    <div style="height:24px"></div>
    <div class="grid" role="region" aria-label="Features">
      <div class="card"><h3>Fast</h3><p>Built for speed and simplicity.</p></div>
      <div class="card"><h3>Accessible</h3><p>Keyboard friendly, good contrast.</p></div>
      <div class="card"><h3>Consistent</h3><p>Same UI across pages.</p></div>
    </div>
  </section>
</template>
