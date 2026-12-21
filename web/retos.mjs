// Problemas de transferencia con datos distintos de los de la lectura.
export const retos = {
  'proc-stat':['De 200 unidades, 90 son idle y 20 iowait. Si excluyes ambas del tiempo ocupado, ¿qué porcentaje queda?',45,'Resta los dos intervalos al total antes de dividir por 200.'],
  'proc-meminfo':['Hay 16 000 kB totales, 1200 libres y 6400 disponibles. ¿Cuántos kB estimas ocupados según la disponibilidad?',9600,'Resta la estimación disponible al total. La memoria recuperable ya se tiene en cuenta.'],
  'prueba-unitaria':['Un analizador acepta cualquier orden de cuatro campos distintos. ¿Cuántas permutaciones debe cubrir una prueba exhaustiva del orden?',24,'Hay cuatro elecciones iniciales, luego tres, dos y una. Multiplica esas cantidades.'],
  'paginacion-memoria-virtual':['La página de 4096 bytes está en el marco físico 5. El desplazamiento es 17. ¿Cuál es la dirección física decimal?',20497,'La dirección base del marco es 5 por 4096. Conserva el desplazamiento.'],
  'binario-y-hexadecimal':['En un registro de cuatro bits sin signo, ¿qué número decimal queda al sumar 13 y 6?',3,'Solo quedan los cuatro bits bajos. Calcula el resto de dividir la suma por 16.'],
  'punteros-punteros-y-arreglos':['En el arreglo {2, 4, 8}, p apunta al inicio. Tras ++(*p) y luego ++p, ¿cuánto vale *p?',4,'El primer incremento cambia el elemento inicial. El segundo mueve el puntero.'],
  'tcp':['Cada mensaje empieza con un byte de longitud. Llegan los bytes 2, 65, 66, 0, 3, 67. Contando mensajes vacíos, ¿cuántos están completos?',2,'Se consumen dos bytes de datos para el primero, cero para el siguiente. Faltan dos bytes del último.'],
  'probabilidad-condicional':['Se detectaron 18 de 20 incidentes y hubo 42 falsas alarmas. De las alarmas emitidas, ¿qué porcentaje fue correcto?',30,'El denominador es el total de alarmas emitidas. Incluye las falsas.'],
  'autoatencion':['Los logits permitidos son ln(3) y 0. Los valores son 4 y 12. ¿Cuál es la salida escalar?',6,'Los pesos son 3/4 y 1/4. Multiplica cada valor por su peso y suma.'],
  'cinematica-directa':['Dos brazos unitarios con ángulos relativos de 0 y 180 grados. ¿Cuánto vale la coordenada x de la punta?',0,'Las proyecciones horizontales son opuestas.'],
  'contraste-minimo':['El fondo tiene luminancia 0,85 y el texto 0,15. ¿Cuánto vale la razón de contraste?',4.5,'Añade 0,05 a ambas luminancias antes de dividir la mayor por la menor.'],
  'minimo-privilegio':['Tres lectores solo necesitan consultar una entrada. Cada uno recibió lectura y escritura. ¿Cuántas concesiones individuales sobran?',3,'Hay una autorización de escritura innecesaria por lector.'],
  'estudio-de-ablacion':['Sobre las mismas 50 consultas, el sistema completo acierta 40 y el reducido 35. ¿Cuántos puntos porcentuales pierde?',10,'Calcula la diferencia entre las dos proporciones y multiplica por cien. Distingue puntos de cambio relativo.'],
  'historia-oral':['Una entrevista fue transcrita y después citada por dos artículos sin evidencia adicional. ¿Cuántos testimonios independientes sostienen el relato?',1,'Sigue la procedencia de cada cita. Las reproducciones conservan el mismo origen.']
}

export function evaluar(k,entrada){
  const [,objetivo,pista]=retos[k]
  const valor=entrada.trim().replace(',','.')
  if(!/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(valor))return 'Escribe un número sin unidades.'
  return Number(valor)===objetivo ? 'Correcto. Justifica el resultado en el cuaderno y busca un caso límite.' : 'Inténtalo otra vez. '+pista
}
