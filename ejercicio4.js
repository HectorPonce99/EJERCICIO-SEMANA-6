const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Ingresa el numero de la habitacion: ", (habitacion) => {
  habitacion = Number(habitacion);

  if (!isNaN(habitacion) && habitacion > 0) {
    let piso = Math.ceil(habitacion / 10);
    console.log(`La habitacian ${habitacion} esta en el piso ${piso}`);
  } else {
   
  }

  rl.close();
});