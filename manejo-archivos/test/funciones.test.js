const test = require("node:test");
const assert = require("node:assert");
const fs = require("fs");
const path = require("path");

const {
  leerArchivoComoString,
  escribirTextoEnArchivo,
  transformarStringEnArrayDeNumeros,
  transformarArrayDeNumerosAUnSoloString,
  combinarDosArrays,
  combinarNArrays,
} = require("../src/funciones");

const rutaEntrada = path.join(__dirname, "..", "archivos", "entrada.txt");
const rutaSalida = path.join(__dirname, "..", "archivos", "salida.txt");
const rutaInexistente = path.join(__dirname, "..", "archivos", "no-existe.txt");

test("leerArchivoComoString lee el contenido completo", () => {
  fs.writeFileSync(rutaEntrada, "hola mundo", "utf8");

  const contenido = leerArchivoComoString(rutaEntrada);

  assert.strictEqual(contenido, "hola mundo");
});

test("escribirTextoEnArchivo escribe si el archivo existe", () => {
  fs.writeFileSync(rutaSalida, "", "utf8");

  escribirTextoEnArchivo(rutaSalida, "nuevo contenido", false);
  const contenido = fs.readFileSync(rutaSalida, "utf8");

  assert.strictEqual(contenido, "nuevo contenido");
});

test("escribirTextoEnArchivo crea el archivo si no existe y flag es true", () => {
  if (fs.existsSync(rutaInexistente)) {
    fs.unlinkSync(rutaInexistente);
  }

  escribirTextoEnArchivo(rutaInexistente, "archivo creado", true);
  const contenido = fs.readFileSync(rutaInexistente, "utf8");

  assert.strictEqual(contenido, "archivo creado");
});

test("escribirTextoEnArchivo lanza error si no existe y flag es false", () => {
  if (fs.existsSync(rutaInexistente)) {
    fs.unlinkSync(rutaInexistente);
  }

  assert.throws(
    () => escribirTextoEnArchivo(rutaInexistente, "texto", false),
    new Error("el archivo no existe")
  );
});

test("transformarStringEnArrayDeNumeros devuelve solo números válidos", () => {
  const texto = "123 | 456 | 789 | 1bc | 10";
  const resultado = transformarStringEnArrayDeNumeros(texto, " | ");

  assert.deepStrictEqual(resultado, [123, 456, 789, 10]);
});

test("transformarArrayDeNumerosAUnSoloString une con separador", () => {
  const resultado = transformarArrayDeNumerosAUnSoloString(
    [123, 456, 789, 10],
    ","
  );

  assert.strictEqual(resultado, "123,456,789,10");
});

test("combinarDosArrays combina ordenado y sin repetidos", () => {
  const resultado = combinarDosArrays([1, 5, 8, 10], [2, 3, 8, 11]);

  assert.deepStrictEqual(resultado, [1, 2, 3, 5, 8, 10, 11]);
});

test("combinarNArrays combina múltiples arrays ordenados y sin repetidos", () => {
  const resultado = combinarNArrays([
    [1, 3, 10],
    [2, 3, 15, 16],
    [4],
    [6, 7, 13],
  ]);

  assert.deepStrictEqual(resultado, [1, 2, 3, 4, 6, 7, 10, 13, 15, 16]);
});