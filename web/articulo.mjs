// Una lectura local por solicitud. La entrada y el resultado no se escriben en disco.
import { readFileSync } from 'node:fs'
import { renderNota } from './notas.mjs'
import { resolverArchivo } from './enlaces.mjs'

const datos = JSON.parse(readFileSync(0, 'utf8'))
const { texto, nota, nombre, destinos } = datos
const resolver = nombre => Object.hasOwn(destinos, nombre) ? destinos[nombre] : null
const archivo = nombre => resolverArchivo(nombre, nota, datos)
process.stdout.write(renderNota(texto, {t:nota.titulo, o:nombre}, resolver, archivo))
