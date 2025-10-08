import yargs from 'yargs';
import { hideBin } from 'yargs/helpers';
import chalk from 'chalk';
import { convertTemperature } from './helpers/convert.js';

// Configuración de yargs
const argv = yargs(hideBin(process.argv))
  .option('temp', {
    alias: 't',
    describe: 'Valor numérico de temperatura',
    type: 'number',
    demandOption: true
  })
  .option('unidad', {
    alias: 'u',
    describe: 'Unidad de temperatura: "c" para Celsius o "f" para Fahrenheit',
    type: 'string',
    demandOption: true
  })
  .fail((msg, err, yargs) => {
    if (err) throw err;
    console.log(chalk.red('✗ Error:'), chalk.red(msg));
    console.log(chalk.yellow('\nUso correcto:'));
    console.log(chalk.cyan('  node app.js --temp <número> --unidad <c|f>'));
    console.log(chalk.cyan('\nEjemplo:'));
    console.log(chalk.cyan('  node app.js --temp 25 --unidad c'));
    process.exit(1);
  })
  .help()
  .alias('help', 'h')
  .argv;

// Función principal
const ejecutar = () => {
  try {
    const { temp, unidad } = argv;
    
    // Validar que la unidad sea válida
    if (unidad.toLowerCase() !== 'c' && unidad.toLowerCase() !== 'f') {
      console.log(chalk.yellow('⚠️  Advertencia: La unidad debe ser "c" (Celsius) o "f" (Fahrenheit)'));
      return;
    }
    
    // Realizar la conversión
    const { resultado, unidadDestino } = convertTemperature(temp, unidad);
    
    // Mostrar resultado exitoso
    const unidadOrigen = unidad.toLowerCase() === 'c' ? 'Celsius' : 'Fahrenheit';
    console.log(chalk.green('✓ Conversión exitosa:'));
    console.log(chalk.green(`  ${temp}° ${unidadOrigen} = ${resultado}° ${unidadDestino}`));
    
  } catch (error) {
    console.log(chalk.red('✗ Error:'), chalk.red(error.message));
  }
};

// Ejecutar la aplicación
ejecutar();