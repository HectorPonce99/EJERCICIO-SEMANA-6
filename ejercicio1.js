const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Ingresa un numero: ", (num) => {
  num = Number(num);

  if (!isNaN(num)) {
    console.log(`El cuadrado de ${num} es: ${Math.pow(num, 2)}`);
    console.log(`La raiz cuadrada de ${num} es: ${Math.sqrt(num)}`);
  } else {
    console.log("Por favor ingresa un numero valido.");
  }

  rl.close();
});