---
id: dos-estados-distinguibles
titulo: Dos estados distinguibles
requiere: []
modulo: 1G
desarrollo: leccion
leido: false
estado_redaccion: borrador
autor_esqueleto: ia
problema: "¿Cómo aviso desde la ventana si queda pan?"
prueba: "Diseña dos señales, da su significado y prueba cuándo se confunden."
---
# Dos estados distinguibles

## Entender

### La situación

Tu vecino mira tu ventana desde la calle para saber si queda pan. Puedes dejar una tarjeta de pie o tumbada en el alféizar. Desde abajo, la tarjeta tumbada desaparece. **Antes de seguir, decide qué concluirías si hoy no vieras nada.** ¿Y si alguien olvidó poner la tarjeta?

> [!tip]- Pista
> Dibuja lo que vería tu vecino en ambos casos. Solo puede decidir a partir de lo que ve.

### Lo que acabas de ver

La tarjeta tumbada y la tarjeta olvidada se ven igual. Si en cambio sujetas la tarjeta y muestras una cara con una raya o la otra con una cruz, cada mensaje tiene una marca visible. Acuerden qué hacer si la tarjeta falta.

Cada forma en que puede quedar la tarjeta es un **estado**. Dos estados son **distinguibles** cuando quien recibe la señal puede reconocer cuál de los dos se presentó en las condiciones de uso. Dar una señal propia a cada mensaje permite recuperarlo [1].

## Hacer

### Ejemplo resuelto

Acuerdan que la raya significa «queda» y la cruz «se acabó». Prueba el acuerdo en los dos sentidos.

| Lo que ocurre | Muestras | Tu vecino interpreta |
| --- | --- | --- |
| Queda pan | Raya | Queda pan |
| Se acabó | Cruz | Se acabó |
| Se cayó la tarjeta | Nada | Debe preguntar |

En las dos primeras filas se recupera el mensaje original. La última es un fallo del aviso. No vendas la ausencia de señal como certeza de que se acabó el pan.

### Ejercicio guiado

Quieres avisar si la sala está libre u ocupada. Usas un círculo rojo y otro verde. La cámara de la entrada los muestra como dos círculos del mismo gris. ¿Qué cambiarías y cómo lo comprobarías?

> [!tip]- Pista
> Haz que la diferencia sobreviva a la pérdida de color.

> [!success]- Solución
> Usaría un círculo para «libre» y un triángulo para «ocupada». Mostraría ambos en orden desconocido a alguien que conozca el acuerdo. Comprobaría que desde la pantalla identifica cada forma y recupera cada mensaje.

### Ahora tú

En Python, escribe entre comillas lo que se ve en la pantalla. `""` representa una lectura vacía. Completa la regla que recibe dos lecturas ya tomadas. Debe devolver `True` (sí) si ambas están presentes y difieren, o `False` (no) en cualquier otro caso. `return` entrega el resultado y `!=` pregunta si dos valores son distintos.

```python ejercicio
def se_distinguen(a, b):
    # a y b son textos tal como los ve el receptor.
    return False
# --- pruebas
assert se_distinguen("raya", "cruz"), "Hay dos marcas visibles distintas"
assert not se_distinguen("gris", "gris"), "La cámara ha borrado la diferencia"
assert not se_distinguen("", "cruz"), "Falta la primera lectura"
assert not se_distinguen("raya", ""), "Falta la segunda lectura"
assert not se_distinguen("", ""), "No hay lecturas"
assert se_distinguen("0", "1"), "El símbolo cero también es visible"
assert se_distinguen("-1", "0"), "El signo forma parte de la marca"
```

> [!success]- Solución
> ```python
> def se_distinguen(a, b):
>     return a != "" and b != "" and a != b
> ```

> [!warning] Error frecuente
> **Suponer que basta con elegir marcas distintas.** En la mano ves el rojo y el verde. En la cámara ambos se ven grises. La prueba debe hacerse donde se lee el aviso.

### Transferencia

Un reloj vibra una vez o dos veces. ¿Cuándo puede saber quien lo lleva que recibió una sola vibración?

> [!success]- Solución
> Necesita saber cuánto tiempo como máximo puede pasar entre vibraciones. Solo después de esperar ese plazo podrá descartar la segunda, suponiendo que el reloj funciona.

## Profundizar

### Formalización

Llama A y B a las dos situaciones y llama `ver(A)` a la lectura que llega cuando ocurre A. Si cada situación siempre produce una lectura presente y estable, la condición es `ver(A) ≠ ver(B)`. El signo ≠ significa «es distinto de». Si fueran iguales, una misma lectura exigiría dos respuestas.

Podemos llamar 0 y 1 a las dos alternativas. Una elección entre esos dos valores se guarda en un [[bit|bit]].

### Límites

La prueba en Python compara textos ya leídos. Para saber si las personas ven bien los dibujos hay que probar distancias, reflejos e iluminación.

### Dónde se usa

Al diseñar el aviso de una puerta conviene comprobar que se entiende desde ambos lados y que un fallo se reconoce como tal.

## Resumen con citas

> [!abstract] Resumen de las fuentes (IA, con citas)
> Cuando todos los mensajes se escriben con el mismo número de marcas, cada uno necesita una combinación propia para poder reconocerlo [1].
>
> *Resumen redactado con IA a partir de las fuentes citadas. Compruébalo leyéndolas; cuando lo reescribas con tus palabras, borra esta línea.*

## Evaluación

- **Qué puedes hacer ahora.** Proponer dos señales y comprobarlas desde el lugar de recepción.
- **Comprueba sin mirar.** ¿Sirven dos sonidos distintos si el teléfono está silenciado? No, los dos llegan como silencio.
- **Si fallaste.** Repite la actividad 7 y dibuja por separado lo enviado y lo recibido.
- **Para qué sirve lo siguiente.** [[bit|Bit]] permite usar los mismos dos valores para muchos acuerdos distintos.

## Fuentes

1. [Steve Ward · Information, §3.2 Encoding Messages y §3.2.1 Fixed-length encodings](https://computationstructures.org/notes/information/notes.html) · inglés. Consulté el modelo de envío y la exigencia de una combinación única por mensaje.

## Mis notas

## Lo que encontré

| Fecha | Tipo | Recurso | Qué aporta |
| --- | --- | --- | --- |

## Diagramas

## En papel
