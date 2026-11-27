
const sala = document.getElementById("sala");
const contador = document.getElementById("contador");
const total = document.getElementById("total");
const btnConfirmar = document.querySelector("#btnConfirmar");
const compras = document.querySelector("#compras");
const filas = ["A", "B", "C", "D", "E","F","G","H"];
const ocupados = ["A3", "A4", "C5", "C6", "E1"];
const PRECIO = 20;


for (let f = 0; f < filas.length; f++) {
    for (let n = 1; n <= 8; n++) {
        const asiento = document.createElement("button");
        asiento.textContent = filas[f] + n;
        asiento.classList.add("asiento");


    if (ocupados.includes(asiento.textContent)) {
        asiento.classList.add("ocupado");
        asiento.disabled = true;
    }


    asiento.addEventListener("click", function () {
        asiento.classList.toggle("elegido");
        actualizarResumen();
    });

    sala.appendChild(asiento);
    }
}


function actualizarResumen() {
    const elegidos = document.querySelectorAll(".elegido");
    contador.textContent = elegidos.length;
    total.textContent = elegidos.length * PRECIO;
    btnConfirmar.disabled = elegidos.length === 0;
}


btnConfirmar.addEventListener("click", function () {
const elegidos = document.querySelectorAll(".elegido");
let lista = "";
for (let i = 0; i < elegidos.length; i++) {
    lista += elegidos[i].textContent + " ";
    elegidos[i].classList.remove("elegido");
    elegidos[i].classList.add("ocupado");
    elegidos[i].disabled = true;
}
    const li = document.createElement("li");
    li.textContent = "Asientos " + lista +"· S/ " + total.textContent;compras.appendChild(li);
    actualizarResumen();
});


const productos = [
    { nombre: "Canchita", precio: 15 },
    { nombre: "Gaseosa", precio: 9 },
    { nombre: "Combo", precio: 25 }
];

const contProductos = document.getElementById("productos");
const carrito = document.getElementById("carrito");
const totalCarrito = document.getElementById("totalCarrito");
const btnVaciar = document.getElementById("btnVaciar");
let sumaCarrito = 0;

for (let i = 0; i < productos.length; i++) {
    const producto = productos[i];
    const tarjeta = document.createElement("div");
    tarjeta.classList.add("producto");
    if (producto.nombre === "Combo") {
    tarjeta.classList.add("destacado");}

    const nombre = document.createElement("p");
    nombre.textContent = producto.nombre + " · S/ " + producto.precio;

    const btnAgregar = document.createElement("button");
    btnAgregar.textContent = "Agregar";

    btnAgregar.addEventListener("click", function () {
    const li = document.createElement("li");
    const texto = document.createElement("span");
    texto.textContent = producto.nombre + " · S/ " + producto.precio;

    const btnQuitar = document.createElement("button");
    btnQuitar.textContent = "Quitar";
    btnQuitar.addEventListener("click", function () {
        li.remove();
        sumaCarrito -= producto.precio;
        totalCarrito.textContent = sumaCarrito;
    });

    li.appendChild(texto);
    li.appendChild(btnQuitar);
    carrito.appendChild(li);

    sumaCarrito += producto.precio;
    totalCarrito.textContent = sumaCarrito;});

    tarjeta.appendChild(nombre);
    tarjeta.appendChild(btnAgregar);
    contProductos.appendChild(tarjeta);}

btnVaciar.addEventListener("click", function () {
    carrito.innerHTML = "";
    sumaCarrito = 0;
    totalCarrito.textContent = 0;
});