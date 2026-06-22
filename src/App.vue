<script setup>
import HotelInquiryWidget from './components/HotelInquiryWidget.vue';
</script>

<template>
  <main class="demo-page">
    <div class="demo-intro">
      <h1>Alnoor Escapes</h1>
      <p>Embeddable property inquiry widget — live preview</p>
    </div>
    <HotelInquiryWidget />
  </main>
</template>

<style scoped>
.demo-page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 32px;
  padding: 40px 20px;
}

.demo-intro {
  text-align: center;
}

.demo-intro h1 {
  font-family: 'Playfair Display', Georgia, serif;
  font-size: 2.4rem;
  color: #c9a84c;
  margin: 0 0 8px;
}

.demo-intro p {
  color: #a8a39a;
  font-size: 0.95rem;
  margin: 0;
}
</style>
