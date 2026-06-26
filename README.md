# GetBooking - Plataforma de Tickets para Museos 🎫

Una plataforma moderna y responsiva para la reserva de entradas a museos y experiencias culturales en todo el mundo.

## ✨ Características

### 🔍 Búsqueda y Filtros Avanzados
- Búsqueda por destino (ciudad o país)
- Filtrado por categoría (Arte, Historia, Ciencia, Naturaleza)
- Filtrado por rango de precios
- Filtrado por valoración de usuarios
- Múltiples opciones de ordenamiento

### 🛒 Carrito de Compras
- Añadir/remover entradas
- Almacenamiento local (localStorage)
- Cálculo automático de totales
- Contador de artículos en tiempo real

### 📱 Diseño Responsivo
- Adaptable a dispositivos móviles
- Menú hamburguesa para pantallas pequeñas
- Grid adaptable para experiencias
- Navegación fluida

### 💾 Persistencia de Datos
- El carrito se guarda en localStorage
- Los datos se mantienen entre sesiones

## 📋 Contenido

### Archivos Incluidos
```
getbooking/
├── index.html      # Estructura HTML principal
├── styles.css      # Estilos y diseño responsivo
├── script.js       # Lógica de JavaScript
└── README.md       # Este archivo
```

## 🚀 Cómo Usar

1. **Clonar o descargar el repositorio**
```bash
git clone https://github.com/cristobalstu492076/getbooking.git
cd getbooking
```

2. **Abrir en el navegador**
- Abre el archivo `index.html` en tu navegador web
- O usa un servidor local (recomendado):
```bash
# Con Python 3
python -m http.server 8000

# Con Node.js (si tienes http-server instalado)
http-server
```

3. **Navegar por la plataforma**
- Ingresa un destino para buscar museos
- Usa los filtros para refinar tu búsqueda
- Añade entradas al carrito
- Visualiza el carrito con el icono de compra

## 🎨 Tecnologías Utilizadas

- **HTML5** - Estructura semántica
- **CSS3** - Estilos modernos y responsive
- **JavaScript Vanilla** - Interactividad sin frameworks
- **Font Awesome** - Iconos

## 📊 Datos de Ejemplo

La plataforma incluye 10 museos ficticios con:
- Nombres y ubicaciones reales
- Categorías diversas
- Precios variables
- Valoraciones de usuarios
- Imágenes placeholder

### Museos Incluidos
1. Museo del Prado (Madrid)
2. Louvre (París)
3. Museo Nacional de Antropología (Ciudad de México)
4. British Museum (Londres)
5. Museu Picasso (Barcelona)
6. American Museum of Natural History (Nueva York)
7. Museo Galileo (Florencia)
8. Museo de Ciencias Naturales (Madrid)
9. Musée d'Orsay (París)
10. Metropolitan Museum (Nueva York)

## 🎯 Funcionalidades Principales

### Búsqueda
- Busca por nombre de ciudad o país
- Los resultados se actualizan en tiempo real

### Filtros
- **Categoría**: Filtra por tipo de museo
- **Precio**: Rangos predefinidos o cualquier precio
- **Valoración**: Museos con 4.5+, 4.8+ o cualquier rating
- **Ordenamiento**: Popular, precio ascendente/descendente, mejor valorados

### Carrito
- Añade múltiples entradas
- Aumenta cantidades
- Elimina items individuales
- Procede al checkout (demostración)

## 🎨 Paleta de Colores

```css
--primary-color: #1a73e8      (Azul)
--secondary-color: #34a853    (Verde)
--accent-color: #fbbc04       (Amarillo)
--danger-color: #ea4335       (Rojo)
--light-bg: #f8f9fa           (Gris claro)
--dark-text: #202124          (Gris oscuro)
```

## 📱 Responsive Breakpoints

- **Desktop**: 1200px+ (grid de 3-4 columnas)
- **Tablet**: 768px - 1199px (grid de 2 columnas)
- **Mobile**: < 768px (grid de 1 columna)

## 🔧 Desarrollo Futuro

Posibles mejoras:
- [ ] Backend con base de datos
- [ ] Sistema de autenticación de usuarios
- [ ] Integración de pagos reales
- [ ] Calendario de disponibilidad
- [ ] Reseñas y comentarios de usuarios
- [ ] Múltiples idiomas
- [ ] Mapas interactivos
- [ ] Notificaciones por email

## 📝 Notas

- Este es un proyecto de demostración
- Los datos de museos son ficticios
- Las imágenes son placeholders
- El checkout es solo una simulación

## 👨‍💻 Autor

**Cristóbal de la Torre Muñoz**
- GitHub: [@cristobalstu492076](https://github.com/cristobalstu492076)

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Para cambios importantes, abre primero un issue para discutir los cambios propuestos.

---

**¿Preguntas o sugerencias?** Abre un issue en GitHub o contáctame directamente.

¡Disfruta explorando el mundo de los museos con GetBooking! 🌍✨
