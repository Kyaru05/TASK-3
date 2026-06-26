// Filtro inicial por fecha pasada
const eventosPasados = data.events.filter(ev => ev.date < data.currentDate);

const contenedorTarjetas = document.getElementById('contenedor-tarjetas'); 
const contenedorCheckboxes = document.getElementById('contenedor-checkboxes'); 
const inputBusqueda = document.getElementById('input-busqueda'); 

renderizarCheckboxes(eventosPasados);
renderizarTarjetas(eventosPasados);

inputBusqueda.addEventListener('input', () => filtrarCruzado(eventosPasados));
contenedorCheckboxes.addEventListener('change', () => filtrarCruzado(eventosPasados));

// [Mismas funciones renderizarTarjetas, renderizarCheckboxes y filtrarCruzado que en home.js]