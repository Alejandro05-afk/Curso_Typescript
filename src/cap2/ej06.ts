type Persona = {
    readonly id: number,
    nombre: string,
    email?: string,
    asAdmin: boolean
}
const persona1: Persona = {
    id:1,
    nombre: "Alejandro",
    email: "alejo@gmail.com",
    asAdmin: false
}
const persona2: Persona = {
    id:2,
    nombre: "Xavier",
    asAdmin: true
}
persona2.nombre = "Pepe"

console.table(persona1);
console.table(persona2);