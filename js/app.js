const formulario = document.getElementById("movimiento");
formulario.addEventListener("submit", function (procesoRegistrar) {
    procesoRegistrar.preventDefault();
    const tipo = document.getElementById("tipo").value;
    const categoria = document.getElementById("categoria").value;
    const cantidad = document.getElementById("cantidad").value;
    const fecha = document.getElementById("fecha").value;
    const descripcion = document.getElementById("descripcion").value;
    const movimiento = {
        tipo: tipo,
        categoria: categoria,
        cantidad: Number(cantidad),
        fecha: fecha,
        descripcion: descripcion,
    };
    console.log(movimiento);
});



