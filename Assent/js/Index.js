const contenedorElementos = document.getElementById('contenedor');

mostrarTarjetas(data.events, contenedorElementos);

function mostrarTarjetas(arrayDatos, contenedor){
  let tarjetas = '';
  
  for (let evento of arrayDatos) {
    tarjetas += `
    <div class="col">
        <div class="card h-100">
            <img src="${evento.image}" class="card-img-top" alt="${evento.name}">
            <div class="card-body text-center">
                <h5 class="fw-bold">${evento.category}</h5>
                <p class="text-muted small">${evento.name}</p>
                <p class="text-primary fw-bold">$${evento.price}</p>
                
                <a href="detalles.html?id=${evento._id}" class="btn btn-detalle">Ver Detalles</a>
                
            </div>
        </div>
    </div>`;
  }

  contenedor.innerHTML = tarjetas;
}
    
