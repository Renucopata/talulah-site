// Bolivia (+591) — number given by Talulah.
export const WHATSAPP_NUMBER = "59165999740";
export const WHATSAPP_DEFAULT_MESSAGE = "Hola! Tengo una consulta sobre...";

export function buildWaLink(message: string = WHATSAPP_DEFAULT_MESSAGE) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
