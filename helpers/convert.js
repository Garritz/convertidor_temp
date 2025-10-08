export const convertTemperature = (temp, unidad) => {
  const unit = unidad.toLowerCase();
  
  if (unit !== 'c' && unit !== 'f') {
    throw new Error('Unidad no válida. Usa "c" para Celsius o "f" para Fahrenheit.');
  }
  
  let resultado;
  let unidadDestino;
  
  if (unit === 'c') {
    // Celsius a Fahrenheit
    resultado = (temp * 9/5) + 32;
    unidadDestino = 'Fahrenheit';
  } else {
    // Fahrenheit a Celsius
    resultado = (temp - 32) * 5/9;
    unidadDestino = 'Celsius';
  }
  
  return {
    resultado: resultado.toFixed(2),
    unidadDestino
  };
};