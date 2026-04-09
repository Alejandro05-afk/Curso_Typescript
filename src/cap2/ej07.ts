type IDPERSONA = number | string;
let idPersona: IDPERSONA
idPersona = "a001";
idPersona = 100;

imprimirCodigo(idPersona);

function imprimirCodigo(id: IDPERSONA){
    if(typeof id === "string"){
        console.log(id.toUpperCase());
    }
    else{
        console.log(id)
    }
}

//intersecciones

type Producto = {
    id: number,
    nombre: string,
    precio: number,
}

type ConDescuento = {
    descuento: number;

}

type ProductoCOnDescuento = Producto & ConDescuento;

const libroEnOferta: ProductoCOnDescuento = {
    id: 1,
    nombre: "Libro de TypeScript",
    precio: 29.99,
    descuento: 0.15
}