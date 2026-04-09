function sumar(a: number,b:number): number {
    return a + b;
}

let resultadoSuma: number = sumar(5,3);
console.log(resultadoSuma);

//funcion que no retorna un valor
function saludar(nombre: string):void{
    console.log(`Hola, ${nombre}`);
}
saludar("Alejandro");


// funcion con parametros opcionales
function saludarConApellido(nombre: string, apellido?:string): string{
    if (apellido){
        return `Hola, ${nombre} ${apellido}`;
    } else {
        return `Hola, ${nombre}`;
    }
}

console.log(saludarConApellido("Alejandro"));
console.log(saludarConApellido("Alejandro", "Guanoluisa"));

// funciones con valores por defecto
function saludarConCiudad(nombre:string,ciudad:string = "Desconocida"): string{
    return `Hola, ${nombre} vives en ${ciudad}`;
}

console.log(saludarConCiudad("Alejandro"));
console.log(saludarConCiudad("Alejandro", "Quito"));