// --- DIAGNÓSTICO EN PANTALLA ---
const contenedorElementos = document.getElementById('contenedor');
const contenedorCheckboxes = document.getElementById('checkbox-container');
const inputBusqueda = document.getElementById('search-input');

// Creamos un cartel flotante para ver qué pasa
const aviso = document.createElement('div');
aviso.style.position = 'fixed';
aviso.style.top = '10px';
aviso.style.right = '10px';
aviso.style.padding = '20px';
aviso.style.background = '#000';
aviso.style.color = '#fff';
aviso.style.zIndex = '9999';
aviso.style.borderRadius = '8px';
document.body.appendChild(aviso);

let errores = [];

// 1. Verificamos la data
if (typeof data === 'undefined') {
    errores.push("❌ El archivo 'data.js' no está cargado o está abajo de este script.");
} else if (!data.events) {
    errores.push("❌ 'data' existe, pero no tiene la propiedad 'events'.");
}

// 2. Verificamos el HTML
if (!contenedorElementos) errores.push("❌ Falta el id='contenedor' en tu HTML.");
if (!contenedorCheckboxes) errores.push("❌ Falta el id='checkbox-container' en tu HTML.");
if (!inputBusqueda) errores.push("❌ Falta el id='search-input' en tu HTML.");

if (errores.length > 0) {
    aviso.innerHTML = `<h3>Problemas encontrados:</h3>${errores.join('<br>')}`;
    aviso.style.background = '#dc3545'; // Rojo si hay error
} else {
    aviso.innerHTML = "<h3>¡JS y HTML conectados!</h3>Todo parece estar en orden en la estructura básica.";
    aviso.style.background = '#198754'; // Verde si está ok
    
    // Si todo está OK, ejecutamos el código real abajo:
    arrancarApp();
}

function arrancarApp() {
    const categoriasPedido = ['Feria Gastronómica', 'Museo', 'Fiesta de Disfraces', 'Recital', 'Carrera', 'Cine'];

    function mostrarCheckboxes() {
        let checkboxes = '';
        categoriasPedido.forEach(categoria => {
            checkboxes += `
                <div class="form-check form-check-inline" style="display:inline-block; margin-right:15px;">
                    <input class="form-check-input class-checkbox" type="checkbox" value="${categoria}" id="${categoria}">
                    <label class="form-check-label" for="${categoria}">${categoria}</label>
                </div>`;
        });
        contenedorCheckboxes.innerHTML = checkboxes;
    }

    function mostrarTarjetas(arrayDatos){
        let tarjetas = '';
        if (arrayDatos.length === 0) {
            contenedorElementos.innerHTML = `<div class="alert alert-warning text-center w-100">No se encontraron resultados.</div>`;
            return;
        }
        for (let evento of arrayDatos) {
            tarjetas += `
            <div class="col" style="display:inline-block; width:250px; margin:10px; vertical-align:top;">
                <div class="card h-100">
                    <img src="${evento.image}" class="card-img-top" alt="${evento.name}" style="height:150px; object-fit:cover;">
                    <div class="card-body text-center">
                        <h5 class="fw-bold">${evento.category}</h5>
                        <p class="text-muted small">${evento.name}</p>
                        <p class="text-primary fw-bold">$${evento.price}</p>
                        <a href="detalles.html?id=${evento._id}" class="btn btn-primary">Ver Detalles</a>
                    </div>
                </div>
            </div>`;
        }
        contenedorElementos.innerHTML = tarjetas;
    }

    function filtrarTodo() {
        const textoBuscado = inputBusqueda.value.toLowerCase().trim();
        const checkboxesMarcados = Array.from(document.querySelectorAll('.class-checkbox:checked'))
                                        .map(check => check.value.toLowerCase());

        const eventosFiltrados = data.events.filter(evento => {
            const coincideTexto = evento.name.toLowerCase().includes(textoBuscado) || 
                                  evento.description.toLowerCase().includes(textoBuscado);
            const coincideCheckbox = checkboxesMarcados.length === 0 || 
                                     checkboxesMarcados.includes(evento.category.toLowerCase());
            return coincideTexto && coincideCheckbox;
        });

        mostrarTarjetas(eventosFiltrados);
    }

    mostrarCheckboxes(); 
    mostrarTarjetas(data.events); 

    inputBusqueda.addEventListener('input', filtrarTodo);
    contenedorCheckboxes.addEventListener('change', filtrarTodo);
}