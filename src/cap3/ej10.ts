interface Producto{
    nombre:string;
    precio:number;
    stock:boolean;
    color?:string;
}

const miProducto: Producto = {
    nombre: "Computador",
    precio: 1000,
    stock: true,
    color: "Gris"
};