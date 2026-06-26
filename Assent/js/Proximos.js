// Filtro inicial por fecha futura
const eventosProximos = data.events.filter(ev => ev.date > data.currentDate);

const contenedorTarjetas = document.getElementById('contenedor-tarjetas'); 
const contenedorCheckboxes = document.getElementById('contenedor-checkboxes'); 
const inputBusqueda = document.getElementById('input-busqueda'); 

renderizarCheckboxes(eventosProximos);
renderizarTarjetas(eventosProximos);

inputBusqueda.addEventListener('input', () => filtrarCruzado(eventosProximos));
contenedorCheckboxes.addEventListener('change', () => filtrarCruzado(eventosProximos));

// [Mismas funciones renderizarTarjetas, renderizarCheckboxes y filtrarCruzado que en home.js]