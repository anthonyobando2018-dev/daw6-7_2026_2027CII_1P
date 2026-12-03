//Objetos 

const nombreProducto = "Monitor 20 pulgadas";
const precio = 300;
const disponible = true;

//sintaxis de un objeto
const producto = {
    nombreProducto: "Monitor 20 pulgadas",
    precio: 300,
    disponible: true,
    categoria: "Monitoes",
};

console.log(producto);

console.log(producto.precio);//Forma de acceder a propiedad objeto(comun)
console.log(producto['disponible']);//menos comun 
producto.imagen = "imagen.png"//a;adir propiedad al objeto
delete producto.categoria;//elimino la propiedad de un objeto
console.log(producto);

