// ==========================================
// IMPORTACIÓN DE MÓDULOS
// ==========================================
/**
 * Importa el módulo interno "readline" de Node.js.
 *
 * require() es una función propia de Node.js que permite cargar módulos.
 * Un módulo es un conjunto de funciones y herramientas ya construidas.
 *
 * En este caso, estamos cargando el módulo "readline",
 * que sirve para leer datos desde la consola (stdin)
 * y mostrar información en pantalla (stdout).
 */
const readline = require('readline');

/**
 * Crea una interfaz de comunicación con el usuario en la consola.
 *
 * readline.createInterface() establece un canal de entrada y salida.
 *
 * input: process.stdin
 *   - Representa la entrada estándar del programa (lo que el usuario escribe).
 *
 * output: process.stdout
 *   - Representa la salida estándar (lo que se muestra en pantalla).
 *
 * El objeto resultante (rl) permite hacer preguntas al usuario
 * utilizando métodos como rl.question().
 */
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

/**
 * Realiza una pregunta al usuario en la consola y devuelve su respuesta.
 *
 * Esta función envuelve el método rl.question() dentro de una Promise,
 * lo que permite usarla con async/await.
 *
 * @param {string} pregunta - Texto que se mostrará en consola.
 * @returns {Promise<string>} Una promesa que se resuelve con la respuesta del usuario.
 */
function preguntar(pregunta) {
  return new Promise((resolve) => {
    rl.question(pregunta, (respuesta) => {
      resolve(respuesta);
    });
  });
}

function parsearNumero(valor, nombre) {
  const num = parseFloat(valor);
  if (isNaN(num) || num < 0) {
    throw new Error(`"${nombre}" debe ser un número válido mayor o igual a 0.`);
  }
  return num;
}

async function main() {
  console.log('\n--- Calculadora de precio y ganancia ---\n');

  try {
    const costoMateriaPrima = parsearNumero(
      await preguntar('Costo de la materia prima: '),
      'Costo materia prima'
    );

    const margenGanancia = parsearNumero(
      await preguntar('Porcentaje de margen de ganancia (%): '),
      'Margen de ganancia'
    );

    const impuesto = parsearNumero(
      await preguntar('Porcentaje de impuesto (%): '),
      'Impuesto'
    );

    const cantidadVentas = parsearNumero(
      await preguntar('Cantidad de ventas esperadas: '),
      'Cantidad de ventas'
    );

    // Precio de venta (antes de impuesto) = costo * (1 + margen/100)
    const precioAntesImpuesto = costoMateriaPrima * (1 + margenGanancia / 100);

    // Precio final (lo que paga el cliente) = precio * (1 + impuesto/100)
    const precioFinal = precioAntesImpuesto * (1 + impuesto / 100);

    // Ganancia por unidad = precio antes impuesto - costo
    const gananciaPorUnidad = precioAntesImpuesto - costoMateriaPrima;

    // Ganancia total esperada
    const gananciaTotal = gananciaPorUnidad * cantidadVentas;

    console.log('\n--- Resultados ---');
    console.log(`Precio final del producto: ${precioFinal.toFixed(2)}`);
    console.log(`Ganancia por unidad: ${gananciaPorUnidad.toFixed(2)}`);
    console.log(`Ganancia total esperada: ${gananciaTotal.toFixed(2)}`);
    console.log('');
  } catch (err) {
    console.error('\nError:', err.message);
  } finally {
    rl.close();
  }
}

main();
