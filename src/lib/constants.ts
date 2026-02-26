export const WHATSAPP_NUMBER = '553193683526';

export const buildWhatsAppUrl = (message: string): string =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const LOGO_URL = '/clubvarejo-logo.png';
