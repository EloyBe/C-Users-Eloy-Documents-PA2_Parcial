import { getEventos } from './services/eventsService.js';
import { sendContacto } from './services/contactService.js';

const { createApp, ref, onMounted, computed } = Vue;

createApp({
  setup(){
    // Eventos
    const eventos = ref([]);
    const cargandoEventos = ref(true);
    const consulta = ref('');

    // Contacto
    const contacto = ref({ nombre:'', email:'', mensaje:'', hp:'' });
    const enviando = ref(false);
    const enviado = ref(false);
    const errorEnvio = ref('');

    const eventosFiltrados = computed(()=>{
      const q = consulta.value.trim().toLowerCase();
      if(!q) return eventos.value;
      return eventos.value.filter(e =>
        e.titulo.toLowerCase().includes(q) ||
        e.descripcion.toLowerCase().includes(q)
      );
    });

    async function cargarEventos(){
      try{
        cargandoEventos.value = true;
        eventos.value = await getEventos();
      }catch(e){
        console.error(e);
      }finally{
        cargandoEventos.value = false;
      }
    }

    async function enviarContacto(){
      errorEnvio.value = '';
      if(!contacto.value.nombre || !contacto.value.email || !contacto.value.mensaje){
        errorEnvio.value = 'Por favor, completa todos los campos.';
        return;
      }
      enviando.value = true;
      try{
        const r = await sendContacto(contacto.value);
        if(r.ok){
          try{
            alert(`Gracias por tu mensaje, ${contacto.value.nombre}. Te responderemos pronto.`);
          }catch(_){}
          enviado.value = true;
          contacto.value = { nombre:'', email:'', mensaje:'', hp:'' };
        }else{
          errorEnvio.value = 'No se pudo enviar. Intenta otra vez.';
        }
      }catch(e){
        console.error(e);
        errorEnvio.value = 'Ocurrió un error. Intenta otra vez.';
      }finally{
        enviando.value = false;
      }
    }

    function initBackToTop(){
      const btn = document.getElementById('btnTop');
      if(!btn) return;
      const toggle = () => {
        if(window.scrollY > 200) btn.classList.add('show'); // threshold 200px
        else btn.classList.remove('show');
      };
      window.addEventListener('scroll', toggle, { passive:true });
      toggle();
      btn.addEventListener('click', ()=> window.scrollTo({ top: 0, behavior: 'smooth' }));
    }

    onMounted(()=>{
      cargarEventos();
      initBackToTop();
      // Si AOS ya está cargado, re-inicializa (defensivo)
      if(window.AOS){ window.AOS.refresh(); }
    });

    return {
      // eventos
      eventos, cargandoEventos, consulta, eventosFiltrados,
      // contacto
      contacto, enviarContacto, enviando, enviado, errorEnvio
    };
  }
}).mount('#app');
