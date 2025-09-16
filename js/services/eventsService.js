// Capa de servicio: eventos/noticias
import { http } from './apiClient.js';

// Si tu profe pide API externa estricta, cambia esta URL por un endpoint público
const JSON_URL = './data/eventos.json';

export async function getEventos(){
  try{
    const data = await http.get(JSON_URL);
    // Ordena por fecha ascendente
    return data.sort((a,b)=> new Date(a.fecha) - new Date(b.fecha));
  }catch(e){
    console.warn('Fallo getEventos, usando fallback localStorage', e);
    const fallback = JSON.parse(localStorage.getItem('eventosFallback') || '[]');
    return fallback;
  }
}
