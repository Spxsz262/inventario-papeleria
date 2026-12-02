import { createClient } from
"https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm";

// Datos de conexión de Supabase
const SUPABASE_URL = "sb_secret_hXvUANqr6IHd4dtSbYBC9A_pLjPi2nZ";
const SUPABASE_KEY = "sb_publishable_x9xwi_uzxsWCXcY3qFwJaA_EyqCS4Mw";

const supabase = createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

const formulario = document.getElementById("formulario");
const lista = document.getElementById("listaProductos");

// Consultar y mostrar los productos
async function mostrarProductos() {

    const { data, error } = await supabase
        .from("productos")
        .select("*")
        .order("id", { ascending: true });

    if (error) {
        console.error(error);
        alert("Error al consultar los productos");
        return;
    }

    lista.innerHTML = "";

    data.forEach(producto => {

        const fila = document.createElement("tr");

        const valores = [
            producto.nombre,
            producto.categoria,
            "$" + Number(producto.precio).toFixed(2),
            producto.cantidad
        ];

        valores.forEach(valor => {
            const celda = document.createElement("td");
            celda.textContent = valor;
            fila.appendChild(celda);
        });

        const celdaAccion = document.createElement("td");
        const boton = document.createElement("button");

        boton.textContent = "Eliminar";
        boton.className = "eliminar";

        boton.addEventListener("click", async () => {

            const { error } = await supabase
                .from("productos")
                .delete()
                .eq("id", producto.id);

            if (error) {
                alert("No se pudo eliminar el producto");
                console.error(error);
                return;
            }

            mostrarProductos();
        });

        celdaAccion.appendChild(boton);
        fila.appendChild(celdaAccion);
        lista.appendChild(fila);

    });
}

// Registrar un nuevo producto
formulario.addEventListener("submit", async (evento) => {

    evento.preventDefault();

    const producto = {
        nombre: document.getElementById("nombre").value.trim(),
        categoria: document.getElementById("categoria").value.trim(),
        precio: Number(document.getElementById("precio").value),
        cantidad: Number(document.getElementById("cantidad").value)
    };

    const { error } = await supabase
        .from("productos")
        .insert([producto]);

    if (error) {
        console.error(error);
        alert("Error al guardar el producto");
        return;
    }

    alert("Producto guardado correctamente");

    formulario.reset();
    mostrarProductos();

});

// Mostrar los productos al abrir la aplicación
mostrarProductos();
