const productos = [
    {
        nombre: 'Adidas F50 Blancos',
        descripcion: 'Calzado de Fútbol F50 League Terreno Firme/Multisuperficie',
        precio: 1356,
        imagen: 'adidas 1.jpg'
    },
    {
        nombre: 'Adidas F50',
        descripcion: 'Tacos F50 Elite para terreno firme',
        precio: 7499,
        imagen: 'adidas 2.webp'
    },
    {
        nombre: 'Adidas F50 Lamine Yamal',
        descripcion: 'Y que fue',
        precio: 4129,
        imagen: 'adidas 3.webp'
    },
    {
        nombre: 'Adidas F50 Blancas con Rojo',
        descripcion: 'Calzado de Fútbol F50 Elite Terreno Firme',
        precio: 1488,  // Puedes convertir la moneda aparte si lo deseas
        imagen: 'adidas 4.avif'
    }
];

const catalogo = document.getElementById('catalogo');

function crearTarjetaProducto(producto) {
    const card = document.createElement('div');
    card.className = 'producto-card';

    const imagen = document.createElement('img');
    imagen.src = producto.imagen;
    imagen.alt = producto.nombre;

    const titulo = document.createElement('h2');
    titulo.textContent = producto.nombre;

    const descripcion = document.createElement('p');
    descripcion.textContent = producto.descripcion;

    const precio = document.createElement('span');
    precio.className = 'precio';
    precio.textContent = `$${producto.precio.toFixed(2)}`;

    const boton = document.createElement('button');
    boton.className = 'btn-comprar';
    boton.textContent = 'Comprar';

    card.appendChild(imagen);
    card.appendChild(titulo);
    card.appendChild(descripcion);
    card.appendChild(precio);
    card.appendChild(boton);

    return card;
}

function renderizarCatalogo() {
    productos.forEach(producto => {
        const tarjeta = crearTarjetaProducto(producto);
        catalogo.appendChild(tarjeta);
    });
}

window.onload = renderizarCatalogo;
