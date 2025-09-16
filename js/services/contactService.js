// Capa de servicio: contacto (simulado con localStorage)
// Incluye medidas básicas anti-spam (honeypot) y timestamp
export async function sendContacto({ nombre, email, mensaje, hp }){
  // honeypot: si viene relleno, asumimos bot y aceptamos silenciosamente
  if(hp && hp.trim().length > 0){
    return { ok: true, spam: true };
  }
  const entry = {
    id: Date.now(),
    nombre, email, mensaje,
    recibidoEn: new Date().toISOString()
  };
  const key = 'contactoMensajes';
  const lista = JSON.parse(localStorage.getItem(key) || '[]');
  lista.push(entry);
  localStorage.setItem(key, JSON.stringify(lista));
  // Simula latencia
  await new Promise(r => setTimeout(r, 600));
  return { ok: true, id: entry.id };
}

export function getMensajes(){
  const key = 'contactoMensajes';
  return JSON.parse(localStorage.getItem(key) || '[]');
}
