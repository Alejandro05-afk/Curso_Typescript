enum EstadoPedido{
    Inicial,
    EnProceso,
    Enviado,
    Recibido
}

let estado: EstadoPedido;

estado = EstadoPedido.Enviado;
console.log("Estado del pedido: ",estado);

enum EstadoCompra{
    Inicial = "I",
    Facturado = "F",
    Devuelto = "D"
}

let estadoC: EstadoCompra;

estadoC = EstadoCompra.Devuelto;
console.log("Estado de la compra: ", estadoC)

enum CodigoError{
    ok = 100,
    ErrorRed = 200,
    ErrorBDD = 300
}

let codigoE: CodigoError;

codigoE = CodigoError.ErrorRed;
console.log("Codigo de error: ", codigoE)