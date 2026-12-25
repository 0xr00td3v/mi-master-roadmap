import { readFileSync } from 'node:fs'
import { relaciones } from './relaciones.mjs'
process.stdout.write(JSON.stringify(relaciones(JSON.parse(readFileSync(0,'utf8')))))
