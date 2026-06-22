import { createApp } from 'vue';
import HotelInquiryWidget from './components/HotelInquiryWidget.vue';

const MOUNT_SELECTOR = '[data-alnoor-inquiry-widget]';

function mount(target) {
  const el = typeof target === 'string' ? document.querySelector(target) : target;
  if (!el) {
    console.warn('[AlnoorInquiryWidget] Mount target not found.');
    return null;
  }
  const app = createApp(HotelInquiryWidget);
  app.mount(el);
  return app;
}

function autoMount() {
  document.querySelectorAll(MOUNT_SELECTOR).forEach((el) => mount(el));
}

window.AlnoorInquiryWidget = { mount };

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', autoMount);
} else {
  autoMount();
}
