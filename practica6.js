// SALDO INICIAL
let saldo = 0.0;

// --- BOTÓN PARA INGRESAR DINERO ---
document.getElementById('boton-ingresar').onclick = function() {
    let monto = +document.getElementById('entrada-monto').value;

    // Condicional:
    if (monto > 0) {
        saldo = saldo + monto;
        document.getElementById('ver-saldo').textContent = '$' + saldo.toFixed(2); //CONSERVA EL SALDO EN SALDO DISPONIBLE
        alert('Depósito exitoso.');
        document.getElementById('entrada-monto').value = ''; // LIMPIA LA CAJA DE ENTRADA DESPUES DE LA OPERACION
        
    } else if (monto === 0) {
        alert('Monto no válido.');
    }
};

// --- BOTÓN PARA RETIRAR DINERO ---
document.getElementById('boton-retirar').onclick = function() {
    let monto = +document.getElementById('entrada-monto').value;

    // CONDICIONAL:
    if (monto > saldo) {
        alert('Saldo insuficiente.');

    } else if (monto > 0) {
        saldo = saldo - monto;
        document.getElementById('ver-saldo').textContent = '$' + saldo.toFixed(2);
        alert('Retiro exitoso.');
        document.getElementById('entrada-monto').value = ''; // Limpiar la caja

    }
};