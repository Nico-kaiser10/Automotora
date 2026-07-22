const autos = [
  {
    id: 1,
    titulo: "Dodge Challenger R/T",
    descripcion: "Músculo americano puro: capó largo, escape que se anuncia antes que el auto y suficiente presencia para ocupar dos espacios de estacionamiento.",
    precio: 41500,
    imagen: "dist/assets/auto.jpeg",
    destacado: false,
    specs: { motor: "5.7L V8", potencia: "375 hp", aceleracion: "5.1 s" }
  },
  {
    id: 2,
    titulo: "BMW M240i Coupé",
    descripcion: "El BMW M240i Coupé es un deportivo compacto de alto rendimiento con motor de 6 cilindros TwinPower Turbo, capaz de combinar potencia y tecnología avanzada.",
    precio: 48200,
    imagen: "dist/assets/coupe.jpeg",
    destacado: false,
    specs: { motor: "3.0L I6 turbo", potencia: "382 hp", aceleracion: "4.1 s" }
  },
  {
    id: 3,
    titulo: "BMW M8 Competition",
    descripcion: "El tope de gama de la casa. Construido para pista, homologado para la calle. Cada componente está ahí porque suma décimas, no por adorno.",
    precio: 132000,
    imagen: "dist/assets/m8.jpg",
    destacado: true,
    tag: "Más pedido",
    specs: { motor: "4.4L V8 biturbo", potencia: "617 hp", aceleracion: "3.0 s" }
  },
  {
    id: 4,
    titulo: "Nissan Sentra SR",
    descripcion: "La entrada perfecta al mundo RUSH: consumo razonable, garantía de fábrica vigente y un diseño que no pide disculpas por ser el más accesible.",
    precio: 23400,
    imagen: "dist/assets/sentra.jpg",
    destacado: false,
    specs: { motor: "2.0L I4", potencia: "149 hp", aceleracion: "8.4 s" }
  }
];

const contenedorTarjetas = document.getElementById("contenedor-tarjetas");
if (contenedorTarjetas) {
  contenedorTarjetas.innerHTML = autos.map(auto => {
    const badgeTag = auto.destacado ? `<span class="tag">${auto.tag}</span>` : '';
    const cardClass = auto.destacado ? 'card car-card featured h-100' : 'card car-card h-100';

    return `
      <div class="col-md-6">
        <div class="${cardClass}">
          <div class="position-relative">
            <img src="${auto.imagen}" class="card-img-top" alt="${auto.titulo}">
            ${badgeTag}
          </div>
          <div class="card-body">
            <div class="d-flex justify-content-between align-items-baseline flex-wrap gap-2">
              <h3 class="card-title text-light h5 mb-0">${auto.titulo}</h3>
              <span class="text-accent text-light price">Desde US$ ${auto.precio.toLocaleString()}</span>
            </div>
            <p class="card-text text-light opacity-75 mt-2">${auto.descripcion}</p>
            <div class="row spec-row g-2 border-top pt-3 mt-3">
              <div class="col-4"><span class="spec-label text-light">Motor</span><br>${auto.specs.motor}</div>
              <div class="col-4"><span class="spec-label text-light">Potencia</span><br>${auto.specs.potencia}</div>
              <div class="col-4"><span class="spec-label text-light">0–100 km/h</span><br>${auto.specs.aceleracion}</div>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

const productosDestacados = [
  { id: 101, titulo: "Frenos Cerámicos Brembo", descripcion: "Kit completo de alto rendimiento para pista y calle.", precio: 2450, imagen: "dist/assets/auto.jpeg" },
  { id: 102, titulo: "Escape Deportivo Varex", descripcion: "Sistema de escape de acero inoxidable con válvula regulable.", precio: 1800, imagen: "dist/assets/coupe.jpeg" },
  { id: 103, titulo: "Llantas Forjadas 20\"", descripcion: "Diseño ultraligero que reduce la masa no suspendida.", precio: 3100, imagen: "dist/assets/m8.jpg" }
];

const contenedorProductos = document.getElementById("contenedor-productos-destacados");
if (contenedorProductos) {
  contenedorProductos.innerHTML = productosDestacados.map(prod => `
    <div class="col-md-4">
      <div class="card car-card h-100">
        <img src="${prod.imagen}" class="card-img-top" alt="${prod.titulo}">
        <div class="card-body d-flex flex-column">
          <h3 class="card-title h5">${prod.titulo}</h3>
          <p class="card-text text-light-emphasis small">${prod.descripcion}</p>
          <div class="mt-auto d-flex justify-content-between align-items-center pt-3 border-top border-secondary">
            <span class="text-accent fw-bold">US$ ${prod.precio.toLocaleString()}</span>
            <button class="btn btn-sm btn-outline-light">Añadir</button>
          </div>
        </div>
      </div>
    </div>
  `).join('');
}

const todosLosProductos = [ 
  { id: 1, titulo: "Frenos Cerámicos Brembo", categoria: "Rendimiento", precio: 21450, imagen: "dist/assets/mustang.png" },
  { id: 2, titulo: "Escape Deportivo Varex", categoria: "Rendimiento", precio: 31800, imagen: "dist/assets/coupe.jpeg" },
  { id: 3, titulo: "Suspensión Coilover KW", categoria: "Rendimiento", precio: 21500, imagen: "dist/assets/m8.jpg" },
  { id: 4, titulo: "Filtro de Alto Flujo K&N", categoria: "Rendimiento", precio: 25350, imagen: "dist/assets/M5.jpg" },
  { id: 5, titulo: "Intercooler Competición", categoria: "Rendimiento", precio: 21200, imagen: "dist/assets/auto.jpeg" },
  { id: 6, titulo: "Llantas Forjadas 20\"", categoria: "Estética y Exterior", precio: 36100, imagen: "dist/assets/Lamborghini.jpg" },
  { id: 7, titulo: "Alerón de Fibra de Carbono", categoria: "Estética y Exterior", precio: 23950, imagen: "dist/assets/pagani.jpg" },
  { id: 8, titulo: "Kit de Difusor Trasero", categoria: "Estética y Exterior", precio: 32820, imagen: "dist/assets/Bugatti.jpg" },
  { id: 9, titulo: "Capó Ventilado Carbono", categoria: "Estética y Exterior", precio: 22100, imagen: "dist/assets/Veneno.jpg" },
  { id: 10, titulo: "Pintura Cerámica (PPF)", categoria: "Estética y Exterior", precio: 15200, imagen: "dist/assets/Tourbillon.jpg" },
  { id: 11, titulo: "Campera de Cuero RUSH", categoria: "Lifestyle", precio: 23450, imagen: "dist/assets/Huayra.jpeg" },
  { id: 12, titulo: "Guantes de Manejo Sparco", categoria: "Lifestyle", precio: 23120, imagen: "dist/assets/Divo.jpeg" },
  { id: 13, titulo: "Reloj Cronógrafo RUSH", categoria: "Lifestyle", precio: 32890, imagen: "dist/assets/Red Bull.jpg" },
  { id: 14, titulo: "Llavero de Titanio", categoria: "Lifestyle", precio: 45645, imagen: "dist/assets/Ferrari.jpg" },
  { id: 15, titulo: "Gorra Oficial RUSH Team", categoria: "Lifestyle", precio: 50035, imagen: "dist/assets/Maserati.jpeg" }
];

const contenedorModal = document.getElementById("catalogo-categorias");
if (contenedorModal) {
  const categorias = [...new Set(todosLosProductos.map(p => p.categoria))];

  contenedorModal.innerHTML = categorias.map(cat => {
    const prodsDeCat = todosLosProductos.filter(p => p.categoria === cat);

    return `
      <section class="mb-5">
        <h3 class="h4 border-start border-3 border-danger ps-3 mb-4 text-uppercase text-accent">${cat}</h3>
        <div class="row g-3">
          ${prodsDeCat.map(prod => `
            <div class="col-md-6 col-lg-4">
              <div class="card car-card h-100">
                <img src="${prod.imagen}" class="card-img-top" alt="${prod.titulo}">
                <div class="card-body d-flex flex-column">
                  <h4 class="card-title h6">${prod.titulo}</h4>
                  <div class="mt-auto d-flex justify-content-between align-items-center pt-2 border-top border-secondary">
                    <span class="text-accent fw-bold">US$ ${prod.precio.toLocaleString()}</span>
                    <button class="btn btn-sm btn-accent">Comprar</button>
                  </div>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      </section>
    `;
  }).join('');
}