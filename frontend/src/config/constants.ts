export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ?? "http://localhost:4000/api";

/** Número de WhatsApp (con código de país, sin "+" ni espacios) al que se envían los pedidos. */
export const WHATSAPP_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER ?? "5491111111111";

export const UPLOADS_BASE_URL = API_BASE_URL.replace(/\/api\/?$/, "");
