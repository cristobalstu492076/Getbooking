// DATOS DE EJEMPLO - MUSEOS
const museos = [
    {
        id: 1,
        nombre: "Museo del Prado",
        ciudad: "Madrid",
        pais: "España",
        categoria: "arte",
        precio: 15,
        imagen: "https://via.placeholder.com/300x200?text=Museo+del+Prado",
        rating: 4.8,
        reviews: 2543,
        duracion: "3-4 horas"
    },
    {
        id: 2,
        nombre: "Louvre",
        ciudad: "París",
        pais: "Francia",
        categoria: "arte",
        precio: 18,
        imagen: "https://via.placeholder.com/300x200?text=Louvre",
        rating: 4.7,
        reviews: 5234,
        duracion: "4-5 horas"
    },
    {
        id: 3,
        nombre: "Museo Nacional de Antropología",
        ciudad: "Ciudad de México",
        pais: "México",
        categoria: "historia",
        precio: 12,
        imagen: "https://via.placeholder.com/300x200?text=Antropologia",
        rating: 4.9,
        reviews: 1823,
        duracion: "3 horas"
    },
    {
        id: 4,
        nombre: "British Museum",
        ciudad: "Londres",
        pais: "Reino Unido",
        categoria: "historia",
        precio: 0,
        imagen: "https://via.placeholder.com/300x200?text=British+Museum",
        rating: 4.6,
        reviews: 4521,
        duracion: "4 horas"
    },
    {
        id: 5,
        nombre: "Museu Picasso",
        ciudad: "Barcelona",
        pais: "España",
        categoria: "arte",
        precio: 14,
        imagen: "https://via.placeholder.com/300x200?text=Picasso",
        rating: 4.5,
        reviews: 1245,
        duracion: "2-3 horas"
    },
    {
        id: 6,
        nombre: "American Museum of Natural History",
        ciudad: "Nueva York",
        pais: "USA",
        categoria: "ciencia",
        precio: 25,
        imagen: "https://via.placeholder.com/300x200?text=Natural+History",
        rating: 4.7,
        reviews: 3876,
        duracion: "4-5 horas"
    },
    {
        id: 7,
        nombre: "Museo Galileo",
        ciudad: "Florencia",
        pais: "Italia",
        categoria: "ciencia",
        precio: 13,
        imagen: "https://via.placeholder.com/300x200?text=Galileo",
        rating: 4.4,
        reviews: 876,
        duracion: "2-3 horas"
    },
    {
        id: 8,
        nombre: "Museo de Ciencias Naturales",
        ciudad: "Madrid",
        pais: "España",
        categoria: "naturaleza",
        precio: 10,
        imagen: "https://via.placeholder.com/300x200?text=Naturales",
        rating: 4.3,
        reviews: 654,
        duracion: "2 horas"
    },
    {
        id: 9,
        nombre: "Musée d'Orsay",
        ciudad: "París",
        pais: "Francia",
        categoria: "arte",
        precio: 16,
        imagen: "https://via.placeholder.com/300x200?text=Orsay",
        rating: 4.8,
        reviews: 2987,
        duracion: "3 horas"
    },
    {
        id: 10,
        nombre: "Metropolitan Museum",
        ciudad: "Nueva York",
        pais: "USA",
        categoria: "arte",
        precio: 30,
        imagen: "https://via.placeholder.com/300x200?text=Metropolitan",
        rating: 4.9,
        reviews: 4234,
        duracion: "4-6 horas"
    }
];

// ESTADO GLOBAL
let carrito = [];
let museosFiltrados = [...museos];

// ELEMENTOS DEL DOM
const experiencesGrid = document.getElementById("experiencesGrid");
const btnBuscar = document.getElementById("btnBuscar");
const btnLimpiar = document.getElementById("btnLimpiar");
const destino = document.getElementById("destino");
const fecha = document.getElementById("fecha");
const categoria = document.getElementById("categoria");
const ordenar = document.getElementById("ordenar");
const cartModal = document.getElementById("cartModal");
const closeCart = document.getElementById("closeCart");
const carritoBtn = document.querySelector(".carrito-btn");
const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("navMenu");

// INICIALIZAR
document.addEventListener("DOMContentLoaded", () => {
    renderMuseos(museos);
    cargarCarritoLocal();
});

// RENDERIZAR MUSEOS
function renderMuseos(lista) {
    if (lista.length === 0) {
        experiencesGrid.innerHTML = '<p class="no-results">0 experiencias encontradas</p>';
        return;
    }

    experiencesGrid.innerHTML = lista.map(museo => `
        <div class="experience-card" data-id="${museo.id}">
            <img src="${museo.imagen}" alt="${museo.nombre}" class="experience-image">
            <div class="experience-content">
                <span class="experience-category">${museo.categoria.toUpperCase()}</span>
                <h3 class="experience-title">${museo.nombre}</h3>
                <p class="experience-location">
                    <i class="fas fa-map-marker-alt"></i> ${museo.ciudad}, ${museo.pais}
                </p>
                <div class="experience-rating">
                    <span class="stars">
                        ${'★'.repeat(Math.floor(museo.rating))}${museo.rating % 1 !== 0 ? '☆' : ''}
                    </span>
                    <span>${museo.rating} (${museo.reviews})</span>
                </div>
                <div class="experience-footer">
                    <div>
                        <div class="experience-price">
                            €${museo.precio.toFixed(2)}
                            <small>/persona</small>
                        </div>
                    </div>
                    <button class="btn-add-cart" onclick="agregarAlCarrito(${museo.id})">
                        <i class="fas fa-plus"></i> Añadir
                    </button>
                </div>
            </div>
        </div>
    `).join("");
}

// BUSCAR Y FILTRAR
function aplicarFiltros() {
    let resultado = [...museos];

    // Filtrar por destino
    if (destino.value.trim()) {
        resultado = resultado.filter(m => 
            m.ciudad.toLowerCase().includes(destino.value.toLowerCase()) ||
            m.pais.toLowerCase().includes(destino.value.toLowerCase())
        );
    }

    // Filtrar por categoría
    if (categoria.value) {
        resultado = resultado.filter(m => m.categoria === categoria.value);
    }

    // Filtrar por precio
    const precioSeleccionado = document.querySelector('input[name="precio"]:checked').value;
    if (precioSeleccionado) {
        resultado = resultado.filter(m => {
            if (precioSeleccionado === "0-30") return m.precio <= 30;
            if (precioSeleccionado === "30-60") return m.precio > 30 && m.precio <= 60;
            if (precioSeleccionado === "60-100") return m.precio > 60 && m.precio <= 100;
            if (precioSeleccionado === "100+") return m.precio > 100;
            return true;
        });
    }

    // Filtrar por valoración
    const valoracionSeleccionada = document.querySelector('input[name="valoracion"]:checked').value;
    if (valoracionSeleccionada) {
        resultado = resultado.filter(m => m.rating >= parseFloat(valoracionSeleccionada));
    }

    // Ordenar
    switch (ordenar.value) {
        case "precioAsc":
            resultado.sort((a, b) => a.precio - b.precio);
            break;
        case "precioDesc":
            resultado.sort((a, b) => b.precio - a.precio);
            break;
        case "valoracion":
            resultado.sort((a, b) => b.rating - a.rating);
            break;
        case "popular":
            resultado.sort((a, b) => b.reviews - a.reviews);
            break;
    }

    museosFiltrados = resultado;
    renderMuseos(resultado);
}

// EVENT LISTENERS
btnBuscar.addEventListener("click", aplicarFiltros);
btnLimpiar.addEventListener("click", () => {
    destino.value = "";
    fecha.value = "";
    categoria.value = "";
    document.querySelector('input[name="precio"]:first-of-type').checked = true;
    document.querySelector('input[name="valoracion"]:first-of-type').checked = true;
    ordenar.value = "popular";
    renderMuseos(museos);
});

// CARRITO
function agregarAlCarrito(id) {
    const museo = museos.find(m => m.id === id);
    const itemExistente = carrito.find(item => item.id === id);

    if (itemExistente) {
        itemExistente.cantidad++;
    } else {
        carrito.push({
            ...museo,
            cantidad: 1
        });
    }

    guardarCarritoLocal();
    actualizarContadorCarrito();
    mostrarNotificacion(`${museo.nombre} añadido al carrito`);
}

function actualizarContadorCarrito() {
    const count = carrito.reduce((sum, item) => sum + item.cantidad, 0);
    document.getElementById("cartCount").textContent = count;
}

function guardarCarritoLocal() {
    localStorage.setItem("carrito", JSON.stringify(carrito));
}

function cargarCarritoLocal() {
    const carritoGuardado = localStorage.getItem("carrito");
    if (carritoGuardado) {
        carrito = JSON.parse(carritoGuardado);
        actualizarContadorCarrito();
    }
}

// MODAL DEL CARRITO
carritoBtn.addEventListener("click", () => {
    cartModal.style.display = "block";
    renderCarrito();
});

closeCart.addEventListener("click", () => {
    cartModal.style.display = "none";
});

window.addEventListener("click", (e) => {
    if (e.target === cartModal) {
        cartModal.style.display = "none";
    }
});

function renderCarrito() {
    const cartItems = document.getElementById("cartItems");

    if (carrito.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Tu carrito está vacío</p>';
        document.getElementById("btnCheckout").disabled = true;
        return;
    }

    cartItems.innerHTML = carrito.map(item => `
        <div class="cart-item">
            <div class="cart-item-info">
                <h4>${item.nombre}</h4>
                <p>${item.ciudad}, ${item.pais} • Cantidad: ${item.cantidad}</p>
            </div>
            <div style="text-align: right;">
                <div class="cart-item-price">€${(item.precio * item.cantidad).toFixed(2)}</div>
                <button class="btn-remove" onclick="removerDelCarrito(${item.id})">
                    <i class="fas fa-trash"></i> Eliminar
                </button>
            </div>
        </div>
    `).join("");

    const total = carrito.reduce((sum, item) => sum + (item.precio * item.cantidad), 0);
    document.getElementById("totalPrice").textContent = total.toFixed(2);
    document.getElementById("btnCheckout").disabled = false;
}

function removerDelCarrito(id) {
    carrito = carrito.filter(item => item.id !== id);
    guardarCarritoLocal();
    actualizarContadorCarrito();
    renderCarrito();
}

// CHECKOUT
document.getElementById("btnCheckout").addEventListener("click", () => {
    const total = carrito.reduce((sum, item) => sum + (item.precio * item.cantidad), 0);
    alert(`Proceeding to checkout. Total: €${total.toFixed(2)}\n\nEsta es una demostración.`);
    carrito = [];
    guardarCarritoLocal();
    actualizarContadorCarrito();
    cartModal.style.display = "none";
});

// HAMBURGER MENU
hamburger.addEventListener("click", () => {
    navMenu.classList.toggle("active");
});

// Cerrar menú al hacer click en un enlace
document.querySelectorAll(".nav-menu a").forEach(link => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("active");
    });
});

// NOTIFICACIÓN
function mostrarNotificacion(mensaje) {
    const notif = document.createElement("div");
    notif.textContent = mensaje;
    notif.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: var(--secondary-color);
        color: white;
        padding: 15px 20px;
        border-radius: 6px;
        z-index: 1001;
        animation: slideIn 0.3s ease;
    `;
    document.body.appendChild(notif);
    setTimeout(() => notif.remove(), 2000);
}

// CSS para animación
const style = document.createElement("style");
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
`;
document.head.appendChild(style);
