document.addEventListener("DOMContentLoaded", () => {

    const burbujaCarrito = document.querySelector('.carrito-burbuja');
    const contenedorCarrito = document.getElementById('contenedor-carrito');
    const listaCarrito = document.getElementById('lista-carrito');
    const totalCarrito = document.getElementById('total-carrito');
    const contadorCarrito = document.querySelector('.carrito-count');

    let productosCarrito = [];

    /* ABRIR / CERRAR CARRITO */
    burbujaCarrito.addEventListener('click', () => {
        contenedorCarrito.style.display =
            contenedorCarrito.style.display === "block" ? "none" : "block";
    });

    /* BOTONES AGREGAR */
    document.querySelectorAll('.btn').forEach(boton => {

        boton.addEventListener('click', (e) => {
            e.preventDefault();


            boton.classList.add('activo');

            const textoOriginal = boton.textContent;
            boton.textContent = "✔ Agregado";

            setTimeout(() => {
                boton.classList.remove('activo');
                boton.textContent = textoOriginal;
            }, 800);

            /* 🛒 OBTENER PRODUCTO */
            const producto = boton.closest('.Producto');

            const infoProducto = {
                id: producto.querySelector('.agregar-carrito').dataset.id,
                nombre: producto.querySelector('h2').textContent,
                precio: parseInt(producto.querySelector('.precio').textContent),
                imagen: producto.querySelector('img').src,
                cantidad: 1
            };

            const existe = productosCarrito.find(p => p.id === infoProducto.id);

            if (existe) {
                existe.cantidad++;
            } else {
                productosCarrito.push(infoProducto);
            }

            mostrarCarrito();
        });

    });

    /* MOSTRAR CARRITO */
    function mostrarCarrito() {

        listaCarrito.innerHTML = "";
        let total = 0;
        let totalProductos = 0;

        productosCarrito.forEach(producto => {

            total += producto.precio * producto.cantidad;
            totalProductos += producto.cantidad;

            const div = document.createElement('div');
            div.classList.add('item-carrito');

            div.innerHTML = `
                <img src="${producto.imagen}">
                <div class="item-info">
                    <h4>${producto.nombre}</h4>
                    <p>$${producto.precio}</p>
                    <div class="cantidad">
                        <button class="restar">-</button>
                        <span>${producto.cantidad}</span>
                        <button class="sumar">+</button>
                    </div>
                </div>
                <span class="eliminar">🗑️</span>
            `;


            div.querySelector('.sumar').onclick = () => {
                producto.cantidad++;
                mostrarCarrito();
            };

            div.querySelector('.restar').onclick = () => {
                if (producto.cantidad > 1) {
                    producto.cantidad--;
                } else {
                    productosCarrito = productosCarrito.filter(p => p.id !== producto.id);
                }
                mostrarCarrito();
            };


            div.querySelector('.eliminar').onclick = () => {
                productosCarrito = productosCarrito.filter(p => p.id !== producto.id);
                mostrarCarrito();
            };

            listaCarrito.appendChild(div);
        });

        totalCarrito.textContent = `Total: $${total}`;
        contadorCarrito.textContent = totalProductos;
    }

});