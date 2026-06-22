/**
 * Builds a pre-filled WhatsApp deep link from an inquiry payload.
 */
export function buildWhatsappLink({
  whatsappNumber,
  propertyName,
  checkIn,
  checkOut,
  adults,
  children,
  specialRequests
}) {
  const lines = [
    `Hi! I'd like to inquire about a stay at ${propertyName}.`,
    '',
    `Check-in: ${checkIn || 'Not specified'}`,
    `Check-out: ${checkOut || 'Not specified'}`,
    `Guests: ${adults} adult(s)${children > 0 ? `, ${children} child(ren)` : ''}`
  ];

  if (specialRequests && specialRequests.trim()) {
    lines.push('', `Special requests: ${specialRequests.trim()}`);
  }

  const message = lines.join('\n');
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}
