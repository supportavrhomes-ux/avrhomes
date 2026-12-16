/**
 * Verified AVR HOMES WhatsApp Business contact details & click-to-chat message builder.
 * Uses the official WhatsApp click-to-chat URL format (https://wa.me/917397287999).
 * Visitors review and send the prefilled message themselves in WhatsApp mobile or WhatsApp Web.
 */
export const AVR_WHATSAPP_CONFIG = {
  /** Digits only with India country code (+91) for wa.me */
  phoneE164Digits: '917397287999',
  displayNumber: '+91 73972 87999',
  baseUrl: 'https://wa.me/917397287999',
  corporateSupportingText: 'Have questions about a property? Connect directly with AVR HOMES.',
} as const;

export type WhatsAppMessageContext = 'standard' | 'floating';

export function buildWhatsAppMessage(
  projectName?: string,
  context: WhatsAppMessageContext = 'standard',
): string {
  const trimmedName = projectName?.trim();
  if (trimmedName) {
    return `Hello AVR HOMES, I am interested in ${trimmedName}. Please share the project details, availability and pricing information.`;
  }

  if (context === 'floating') {
    return 'Hello AVR HOMES, I would like to know more about your projects.';
  }

  return 'Hello AVR HOMES, I visited your website and would like to know more about your residential projects. Please share the details.';
}

export function buildWhatsAppEnquiryUrl(
  projectName?: string,
  context: WhatsAppMessageContext = 'standard',
): string {
  const message = buildWhatsAppMessage(projectName, context);
  return `${AVR_WHATSAPP_CONFIG.baseUrl}?text=${encodeURIComponent(message)}`;
}

export interface BrochureWhatsAppPayload {
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  projectName: string;
}

export function buildBrochureWhatsAppMessage({
  customerName,
  customerPhone,
  customerEmail,
  projectName,
}: BrochureWhatsAppPayload): string {
  const cleanName = customerName.trim();
  const cleanPhone = customerPhone.trim();
  const cleanEmail = customerEmail.trim();
  const cleanProject = projectName.trim();

  return [
    'Hello AVR HOMES,',
    '',
    'I would like to download the project brochure.',
    '',
    `Name: ${cleanName}`,
    `Phone: ${cleanPhone}`,
    `Email: ${cleanEmail}`,
    `Interested Project: ${cleanProject}`,
    '',
    'Please assist me with the brochure.',
    '',
    'Thank you.',
  ].join('\n');
}

export function buildBrochureWhatsAppUrl(payload: BrochureWhatsAppPayload): string {
  const message = buildBrochureWhatsAppMessage(payload);
  return `${AVR_WHATSAPP_CONFIG.baseUrl}?text=${encodeURIComponent(message)}`;
}
