const producto = {
    nombreProducto: "Monitor 20 pulgadas",
    precio: 300,
    disponible: true,
    categoria: "Monitoes",
};
//Forma anterior
const precioProducto = producto.precio;
console.log(precioProducto);

//forma nueva - destructuring
const {nombreProducto, precio, disponible, categoria} = producto;
//Debe tener el mismo nombre que la propiuedad 
console.log(nombreProducto);