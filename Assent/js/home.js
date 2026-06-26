// 1. Obtener los datos del array global (proveniente de data.js)
const eventosHome = data.events;

// 2. Capturar los elementos del DOM (Asegurate de haber puesto estos IDs en tu HTML)
const contenedorTarjetas = document.getElementById('contenedor-tarjetas'); 
const contenedorCheckboxes = document.getElementById('contenedor-checkboxes'); 
const inputBusqueda = document.getElementById('input-busqueda'); 

// 3. Ejecución inicial al cargar la página
renderizarCheckboxes(eventosHome);
renderizarTarjetas(eventosHome);

// 4. Escuchadores de eventos para los filtros cruzados (simultáneos)
inputBusqueda.addEventListener('input', () => filtrarCruzado(eventosHome));
contenedorCheckboxes.addEventListener('change', () => filtrarCruzado(eventosHome));

// 5. FUNCIÓN: Renderizar Tarjetas Dinámicas
function renderizarTarjetas(listaEventos) {
    contenedorTarjetas.innerHTML = ""; // Limpiamos el contenedor
    
    listaEventos.forEach(evento => {
        contenedorTarjetas.innerHTML += `
            <div class="col">
                <div class="card card-evento h-100 shadow-sm">
                    <img src="${evento.image}" class="card-img-top" alt="${evento.name}">
                    <div class="card-body text-center p-4">
                        <span class="badge rounded-pill mb-2" style="background-color: var(--secondary-soft); color: #6a11cb;">
                            ${evento.category}
                        </span>
                        <h5 class="fw-bold mb-3">${evento.name}</h5>
                        <p class="text-muted small">${evento.description}</p>
                        <p class="text-primary fw-bold fs-5">$${evento.price.toLocaleString('es-AR')}</p>
                        <a href="./detalles.html?id=${evento._id}" class="btn btn-enviar-delicado w-100">Ver Detalles</a>
                    </div>
                </div>
            </div>
        `;
    });
}

// 6. FUNCIÓN: Crear Checkboxes Dinámicos (Directo desde las categorías del array)
function renderizarCheckboxes(listaEventos) {
    // Obtenemos categorías únicas usando Set y limitamos a las 6 principales
    const categoriasUnicas = [...new Set(listaEventos.map(ev => ev.category))].slice(0, 6);
    
    contenedorCheckboxes.innerHTML = ""; // Limpiamos los radios manuales antiguos
    
    categoriasUnicas.forEach(categoria => {
        contenedorCheckboxes.innerHTML += `
            <div class="form-check">
                <input class="form-check-input" type="checkbox" value="${categoria}" id="${categoria}">
                <label class="form-check-label small fw-bold text-muted" for="${categoria}">
                    ${categoria}
                </label>
            </div>
        `;
    });
}

// 7. FUNCIÓN CENTRAL: Filtros Cruzados (Buscador + Checkboxes)
function filtrarCruzado(listaEventos) {
    const texto = inputBusqueda.value.toLowerCase().trim();
    const checksSeleccionados = Array.from(document.querySelectorAll('input[type="checkbox"]:checked'))
                                     .map(check => check.value);

    // Filtro por texto (busca en nombre y descripción)
    let eventosFiltrados = listaEventos.filter(ev => 
        ev.name.toLowerCase().includes(texto) || 
        ev.description.toLowerCase().includes(texto)
    );

    // Filtro por categorías (si hay alguna seleccionada)
    if (checksSeleccionados.length > 0) {
        eventosFiltrados = eventosFiltrados.filter(ev => checksSeleccionados.includes(ev.category));
    }

    // Renderizado final o mensaje amigable de error si el DOM queda limpio
    if (eventosFiltrados.length === 0) {
        contenedorTarjetas.innerHTML = `
            <div class="col-12 text-center mt-5">
                <h3 class="text-muted fw-bold">No se encontraron resultados para tu búsqueda.</h3>
                <p class="text-secondary">Prueba combinando otros filtros o palabras clave.</p>
            </div>
        `;
    } else {
        renderizarTarjetas(eventosFiltrados);
    }
}
