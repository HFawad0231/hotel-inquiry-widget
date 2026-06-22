<script setup>
import { ref, computed } from 'vue';
import { PROPERTIES } from '../data/properties.js';
import { buildWhatsappLink } from '../composables/useWhatsappLink.js';

const selectedPropertyId = ref(PROPERTIES[0].id);
const checkIn = ref('');
const checkOut = ref('');
const adults = ref(2);
const children = ref(0);
const specialRequests = ref('');
const submitted = ref(false);

const selectedProperty = computed(
  () => PROPERTIES.find((p) => p.id === selectedPropertyId.value) || PROPERTIES[0]
);

const todayIso = new Date().toISOString().split('T')[0];

const minCheckOut = computed(() => checkIn.value || todayIso);

const isFormValid = computed(() => {
  return Boolean(checkIn.value) && Boolean(checkOut.value) && adults.value >= 1;
});

function incrementAdults() {
  adults.value = Math.min(adults.value + 1, 12);
}

function decrementAdults() {
  adults.value = Math.max(adults.value - 1, 1);
}

function incrementChildren() {
  children.value = Math.min(children.value + 1, 12);
}

function decrementChildren() {
  children.value = Math.max(children.value - 1, 0);
}

function handleCheckInChange() {
  if (checkOut.value && checkOut.value < checkIn.value) {
    checkOut.value = '';
  }
}

function handleSubmit() {
  if (!isFormValid.value) return;

  const link = buildWhatsappLink({
    whatsappNumber: selectedProperty.value.whatsapp,
    propertyName: selectedProperty.value.name,
    checkIn: checkIn.value,
    checkOut: checkOut.value,
    adults: adults.value,
    children: children.value,
    specialRequests: specialRequests.value
  });

  window.open(link, '_blank', 'noopener,noreferrer');
  submitted.value = true;
}
</script>

<template>
  <div class="aiw-card">
    <div class="aiw-header">
      <h2 class="aiw-title">Inquire About Your Stay</h2>
      <p class="aiw-subtitle">Get a fast WhatsApp response from our team</p>
    </div>

    <form class="aiw-form" @submit.prevent="handleSubmit">
      <div class="aiw-field">
        <label for="aiw-property">Property</label>
        <select id="aiw-property" v-model="selectedPropertyId">
          <option v-for="property in PROPERTIES" :key="property.id" :value="property.id">
            {{ property.name }}
          </option>
        </select>
      </div>

      <div class="aiw-field-row">
        <div class="aiw-field">
          <label for="aiw-checkin">Check-in</label>
          <input
            id="aiw-checkin"
            v-model="checkIn"
            type="date"
            :min="todayIso"
            required
            @change="handleCheckInChange"
          />
        </div>
        <div class="aiw-field">
          <label for="aiw-checkout">Check-out</label>
          <input id="aiw-checkout" v-model="checkOut" type="date" :min="minCheckOut" required />
        </div>
      </div>

      <div class="aiw-field-row">
        <div class="aiw-field">
          <label>Adults</label>
          <div class="aiw-spinner">
            <button type="button" class="aiw-spinner-btn" @click="decrementAdults">−</button>
            <span class="aiw-spinner-value">{{ adults }}</span>
            <button type="button" class="aiw-spinner-btn" @click="incrementAdults">+</button>
          </div>
        </div>
        <div class="aiw-field">
          <label>Children</label>
          <div class="aiw-spinner">
            <button type="button" class="aiw-spinner-btn" @click="decrementChildren">−</button>
            <span class="aiw-spinner-value">{{ children }}</span>
            <button type="button" class="aiw-spinner-btn" @click="incrementChildren">+</button>
          </div>
        </div>
      </div>

      <div class="aiw-field">
        <label for="aiw-requests">Special Requests (optional)</label>
        <textarea
          id="aiw-requests"
          v-model="specialRequests"
          rows="3"
          placeholder="e.g. Mountain-view room, early check-in, anniversary stay..."
        ></textarea>
      </div>

      <button type="submit" class="aiw-submit" :disabled="!isFormValid">
        Send Inquiry on WhatsApp
      </button>

      <p v-if="submitted" class="aiw-success">
        Opened WhatsApp with your inquiry for {{ selectedProperty.name }}. If it didn't open,
        check your popup blocker.
      </p>
    </form>
  </div>
</template>

<style scoped>
.aiw-card {
  --aiw-bg: #0a0a0a;
  --aiw-gold: #c9a84c;
  --aiw-gold-soft: rgba(201, 168, 76, 0.35);
  --aiw-text: #f2efe9;
  --aiw-muted: #a8a39a;
  --aiw-border: rgba(201, 168, 76, 0.25);

  font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  background: var(--aiw-bg);
  color: var(--aiw-text);
  border: 1px solid var(--aiw-border);
  border-radius: 16px;
  padding: 32px;
  max-width: 440px;
  width: 100%;
  box-shadow: 0 30px 60px -20px rgba(0, 0, 0, 0.6);
}

.aiw-header {
  margin-bottom: 24px;
}

.aiw-title {
  font-family: 'Playfair Display', Georgia, serif;
  font-size: 1.6rem;
  font-weight: 700;
  color: var(--aiw-gold);
  margin: 0 0 6px;
}

.aiw-subtitle {
  font-size: 0.85rem;
  color: var(--aiw-muted);
  margin: 0;
}

.aiw-form {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.aiw-field-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
}

.aiw-field label {
  display: block;
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.8px;
  color: var(--aiw-muted);
  margin-bottom: 6px;
}

.aiw-field select,
.aiw-field input,
.aiw-field textarea {
  width: 100%;
  background: #141414;
  border: 1px solid var(--aiw-border);
  border-radius: 8px;
  color: var(--aiw-text);
  padding: 10px 12px;
  font-size: 0.9rem;
  font-family: inherit;
}

.aiw-field select:focus,
.aiw-field input:focus,
.aiw-field textarea:focus {
  outline: none;
  border-color: var(--aiw-gold);
  box-shadow: 0 0 0 3px var(--aiw-gold-soft);
}

.aiw-field textarea {
  resize: vertical;
}

.aiw-spinner {
  display: flex;
  align-items: center;
  background: #141414;
  border: 1px solid var(--aiw-border);
  border-radius: 8px;
  overflow: hidden;
}

.aiw-spinner-btn {
  background: transparent;
  border: none;
  color: var(--aiw-gold);
  font-size: 1.1rem;
  width: 38px;
  height: 38px;
  cursor: pointer;
  transition: background 0.15s ease;
}

.aiw-spinner-btn:hover {
  background: rgba(201, 168, 76, 0.12);
}

.aiw-spinner-value {
  flex: 1;
  text-align: center;
  font-size: 0.95rem;
  font-weight: 600;
}

.aiw-submit {
  background: linear-gradient(135deg, #e0bf6e, var(--aiw-gold));
  color: #1a1305;
  font-weight: 700;
  font-size: 0.95rem;
  border: none;
  border-radius: 10px;
  padding: 14px;
  cursor: pointer;
  transition: transform 0.15s ease, box-shadow 0.15s ease, opacity 0.15s ease;
  box-shadow: 0 12px 24px -10px rgba(201, 168, 76, 0.6);
}

.aiw-submit:hover:not(:disabled) {
  transform: translateY(-1px);
}

.aiw-submit:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.aiw-success {
  font-size: 0.82rem;
  color: var(--aiw-gold);
  text-align: center;
  margin: 0;
}

@media (max-width: 420px) {
  .aiw-field-row {
    grid-template-columns: 1fr;
  }
}
</style>
