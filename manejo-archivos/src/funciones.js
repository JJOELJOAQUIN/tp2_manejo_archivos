const fs = require("fs");
const path = require("path");

/**
 * Lee un archivo y devuelve todo su contenido como string.
 * @param {string} ruta
 * @returns {string}
 */
function leerArchivoComoString(ruta) {
  return fs.readFileSync(ruta, "utf8");
}

/**
 * Escribe texto en un archivo.
 * Si el archivo no existe:
 *  - flag true: lo crea
 *  - flag false: lanza error
 *
 * @param {string} ruta
 * @param {string} texto
 * @param {boolean} flag
 */
function escribirTextoEnArchivo(ruta, texto, flag) {
  const directorio = path.dirname(ruta);
  const existeDirectorio = fs.existsSync(directorio);
  const existeArchivo = fs.existsSync(ruta);

  if (!existeDirectorio) {
    throw new Error("el directorio no existe");
  }

  if (!existeArchivo && flag === false) {
    throw new Error("el archivo no existe");
  }

  fs.writeFileSync(ruta, texto, "utf8");
}

/**
 * Parte un texto por separador y devuelve solo las partes numéricas convertidas a Number.
 *
 * @param {string} texto
 * @param {string} separador
 * @returns {number[]}
 */
function transformarStringEnArrayDeNumeros(texto, separador) {
  return texto
    .split(separador)
    .map((parte) => parte.trim())
    .filter((parte) => parte !== "" && !Number.isNaN(Number(parte)))
    .map((parte) => Number(parte));
}

/**
 * Une un array de números en un string usando un separador.
 *
 * @param {number[]} array
 * @param {string} separador
 * @returns {string}
 */
function transformarArrayDeNumerosAUnSoloString(array, separador) {
  return array.join(separador);
}

/**
 * Combina dos arrays ordenados ascendentemente, sin repetir elementos.
 * No usa sort.
 *
 * @param {number[]} array1
 * @param {number[]} array2
 * @returns {number[]}
 */
function combinarDosArrays(array1, array2) {
  let i = 0;
  let j = 0;
  const resultado = [];

  while (i < array1.length && j < array2.length) {
    if (array1[i] < array2[j]) {
      if (resultado[resultado.length - 1] !== array1[i]) {
        resultado.push(array1[i]);
      }
      i++;
    } else if (array1[i] > array2[j]) {
      if (resultado[resultado.length - 1] !== array2[j]) {
        resultado.push(array2[j]);
      }
      j++;
    } else {
      if (resultado[resultado.length - 1] !== array1[i]) {
        resultado.push(array1[i]);
      }
      i++;
      j++;
    }
  }

  while (i < array1.length) {
    if (resultado[resultado.length - 1] !== array1[i]) {
      resultado.push(array1[i]);
    }
    i++;
  }

  while (j < array2.length) {
    if (resultado[resultado.length - 1] !== array2[j]) {
      resultado.push(array2[j]);
    }
    j++;
  }

  return resultado;
}

/**
 * Combina N arrays ordenados ascendentemente y sin repetidos.
 * Reutiliza combinarDosArrays.
 *
 * @param {number[][]} arrays
 * @returns {number[]}
 */
function combinarNArrays(arrays) {
  let resultado = [];

  for (const array of arrays) {
    resultado = combinarDosArrays(resultado, array);
  }

  return resultado;
}

module.exports = {
  leerArchivoComoString,
  escribirTextoEnArchivo,
  transformarStringEnArrayDeNumeros,
  transformarArrayDeNumerosAUnSoloString,
  combinarDosArrays,
  combinarNArrays,
};