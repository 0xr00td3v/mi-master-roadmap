# Cómo escribir una lección de Atlas

Este documento es para quien escriba lecciones: una IA (Claude, Codex u otra) o tú mismo. Si sigues estas reglas, la lección pasa las pruebas y queda al mismo nivel que las que ya existen. Mira dos ejemplos antes de empezar: `conceptos/sistema-binario.md` (ciclo básico, con Python ejecutable) y `conceptos/atencion.md` (avanzado, cuatro profundidades).

## Reparto para no pisarse

Cada IA trabaja en **su propia rama** y en **módulos distintos**. Nunca dos a la vez en el mismo módulo.

| Quién | Módulos | Rama |
| --- | --- | --- |
| Claude | 12 Números y álgebra · 1G Representación · 18 Del bit a la CPU | `feature/HU-lecciones-claude-NN` |
| Codex | 11 Pensar con precisión · 14 Matemáticas discretas · 1A Programación en C | `feature/HU-lecciones-codex-NN` |

Dentro de cada módulo, escribe en el orden de `Roadmap.md`, y antes de cada concepto escribe primero sus bases (campo `requiere`) si todavía son pendientes. Una rama y un PR cada 3–5 lecciones.

## Reglas que no se negocian

1. **Solo citas lo que leíste.** Antes de escribir, abre la fuente y comprueba cada afirmación que vayas a citar. Si no pudiste abrirla, no la cites. No inventes páginas, autores ni secciones.
2. **Cada número y cada programa se ejecutan.** Calcula los ejemplos con Python o C antes de escribirlos. Cada ejercicio con pruebas lleva una solución que tú comprobaste que pasa sus pruebas.
3. **Nada de vocabulario antes de su explicación.** La primera frase parte de una situación cotidiana o de algo que el estudiante ya hizo. El término técnico se nombra **después** de que la idea se entienda. El resumen con citas va al final, no al principio.
4. **Lo escrito por IA queda marcado.** `estado_redaccion: borrador` y `autor_esqueleto: ia`. Solo el estudiante, tras revisarla contra sus fuentes, la pasa a `revisado`.
5. **No cambies ids ni borres fichas.** Si falta un concepto, añádelo en `atlas3/ampliaciones.json` (con motivo y fecha) y ejecuta `python3 -B sistema/migraciones/m003_atlas3.py`.
6. **Commits a nombre del dueño del repositorio**, sin firmas de IA:
   `git -c user.name="Santiago Castellar" -c user.email="santiagocastellar201022@gmail.com" commit`.
   Las ramas deben llamarse `<tipo>/HU-<slug>-<nn>`; un hook rechaza commits en `main`.

## Estructura de la ficha

Frontmatter: conserva lo que ya tenga y cambia o añade solo esto.

```yaml
problema: ¿Pregunta que el estudiante reconoce como suya?
prueba: Una tarea corta que se resuelve sin mirar y demuestra dominio.
desarrollo: leccion
estado_redaccion: borrador
autor_esqueleto: ia
```

Cuerpo, en este orden. Los títulos `##` deben ser exactamente estos, porque las pruebas los buscan:

```markdown
# Título

## Entender
### La situación          ← algo concreto; pide predecir antes de seguir
> [!tip]- Pista
### Lo que acabas de ver    ← la idea con palabras normales; recién aquí, el nombre técnico
                            ← una tabla, un dibujo ASCII o una traza si aclaran

## Hacer
### Ejemplo resuelto        ← todos los pasos intermedios
### Ejercicio guiado        ← con pista y solución plegada: > [!success]- Solución
### Ahora tú                ← sin pista; si es programable, un bloque ejecutable (abajo)
> [!warning] Error frecuente: …   ← por qué parece razonable y un caso que lo desmiente
### Transferencia           ← un problema nuevo de otro contexto

## Profundizar
### Formalización           ← definición precisa, símbolos definidos antes de usarlos
### Límites                 ← dónde falla la analogía o el modelo
### Dónde se usa

## Resumen con citas
> [!abstract] Resumen de las fuentes (IA, con citas)
> Frases parafraseadas, cada una con su cita [1].
>
> *Resumen redactado con IA a partir de las fuentes citadas. Compruébalo leyéndolas; cuando lo reescribas con tus palabras, borra esta línea.*

## Evaluación
- **Qué puedes hacer ahora.**
- **Comprueba sin mirar.** pregunta + respuesta
- **Si fallaste.** a qué concepto o actividad volver
- **Para qué sirve lo siguiente.** enlace [[id|Título]]

## Fuentes
1. [Título exacto, sección](URL) · licencia o idioma. Qué consultaste.

## Mis notas

## Lo que encontré

| Fecha | Tipo | Recurso | Qué aporta |
| --- | --- | --- | --- |

## Diagramas

## En papel
```

Si la ficha ya tenía las secciones `Mis notas` o posteriores, consérvalas con su contenido, y conserva también el callout plegado «Texto anterior».

## Ejercicios ejecutables (Python en la web)

````markdown
```python ejercicio
def funcion(x):
    # instrucción para el estudiante
    return 0
# --- pruebas
assert funcion(1) == 2, "mensaje que explica el caso, sobre todo las fronteras"
```
````

Usa `python ejecutable` para ejemplos que solo se ejecutan, sin pruebas. Incluye siempre pruebas de frontera: cero, vacío, igualdad y negativos. El código de C va en bloques normales `c`: el estudiante lo compila en su terminal.

## Antes de abrir el PR

```bash
export ATLAS_HOME=/tmp/atlas-prueba
python3 -B sistema/talleres.py
python3 -B estudio.py indices
python3 -B sistema/comprobar.py      # debe terminar en OK y errores=0
python3 estudio.py web validar
```

Después actualiza `docs/atlas-3/REGISTRO.md`: el recuento de lecciones, el último id, las fuentes consultadas y la siguiente acción.

## Fuentes recomendadas por área (todas de acceso libre)

- **Lógica y demostración:** Hammack, *Book of Proof* 3.ª ed.; *forall x: Calgary*; Lehman, Leighton y Meyer, *Mathematics for Computer Science* (MIT 6.042J).
- **Matemáticas básicas:** OpenStax (*Prealgebra 2e*, *College Algebra 2e*, *Calculus*); Wikipedia en español para definiciones.
- **C y sistemas:** cppreference (C); GNU C Intro and Reference; Nand2Tetris; *Operating Systems: Three Easy Pieces*.
- **Python:** la documentación oficial (tutorial y referencia).
- Las fuentes de cada módulo están en `atlas3/ATLAS.json` (campo `fuentes`) y en la web, en la página del módulo.
