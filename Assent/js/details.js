// 1. Capturar el contenedor en detalles.html (Asegurate de que tu HTML tenga un div con este ID)
const contenedorDetalle = document.getElementById('contenedor-detalle'); 

// 2. Leer los parámetros de la URL actual
const urlParams = new URLSearchParams(window.location.search);

// 3. Extraer el parámetro llamado 'id'
const idBuscado = urlParams.get('id');

// 4. Buscar el objeto correspondiente dentro del array de eventos
// Usamos '==' por si el ID en el array viene como número y en la URL como string
const eventoEncontrado = data.events.find(ev => ev._id == idBuscado);

// 5. Renderizar el detalle en el DOM o mostrar un mensaje de error si no existe
if (eventoEncontrado) {
    contenedorDetalle.innerHTML = `
        <div class="card mb-5 shadow-sm m-auto" style="max-width: 850px; border-radius: 15px; overflow: hidden;">
            <div class="row g-0">
                <div class="col-md-6">
                    <img src="${eventoEncontrado.image}" class="img-fluid h-100 w-100" style="object-fit: cover; min-height: 350px;" alt="${eventoEncontrado.name}">
                </div>
                <div class="col-md-6 d-flex align-items-center">
                    <div class="card-body p-4">
                        <span class="badge rounded-pill mb-2" style="background-color: var(--secondary-soft); color: #6a11cb;">
                            ${eventoEncontrado.category}
                        </span>
                        <h2 class="card-title fw-bold mb-3">${eventoEncontrado.name}</h2>
                        <p class="card-text text-muted mb-4">${eventoEncontrado.description}</p>
                        
                        <ul class="list-unstyled mb-4">
                            <li class="mb-2"><strong>Fecha:</strong> ${eventoEncontrado.date}</li>
                            <li class="mb-2"><strong>Lugar:</strong> ${eventoEncontrado.place}</li>
                            <li class="mb-2"><strong>Capacidad:</strong> ${eventoEncontrado.capacity.toLocaleString('es-AR')} personas</li>
                            <li class="mb-2">
                                <strong>${eventoEncontrado.assistance ? 'Asistencia' : 'Estimación de asistencia'}:</strong> 
                                ${(eventoEncontrado.assistance || eventoEncontrado.estimate).toLocaleString('es-AR')}
                            </li>
                        </ul>
                        
                        <div class="d-flex justify-content-between align-items-center pt-3 border-top">
                            <span class="fs-4 fw-bold text-primary">$${eventoEncontrado.price.toLocaleString('es-AR')}</span>
                            <a href="javascript:history.back()" class="btn btn-outline-secondary btn-sm">Volver atrás</a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
} else {
    // Mensaje de error amigable si alguien entra a detalles.html sin un ID válido
    contenedorDetalle.innerHTML = `
        <div class="text-center mt-5 p-5">
            <h2 class="text-danger fw-bold">¡Ups! Evento no encontrado</h2>
            <p class="text-secondary">El evento que estás buscando no existe o la dirección es incorrecta.</p>
            <a href="./index.html" class="btn btn-enviar-delicado mt-3">Volver al Inicio</a>
        </div>
    `;
}