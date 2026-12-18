---
id: swe-8-6
tipo: unidad
titulo: Gestión de versiones y entrega
orden: 17
procedencia: fuente
codigo: SWE 8.6
correspondencias:
- SWEBOK v4 8.6
relacionados: []
estado: sin-empezar
titulo_original: Software Release Management and Delivery
---

# Gestión de versiones y entrega

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ingeniería de software]] · **Área:** [[Operaciones, mantenimiento y configuración]] · **Procedencia:** `fuente`
> **Origen:** SWEBOK v4.0, capítulo 8 (Software Configuration Management), sección 8.6 "Software Release Management and Delivery" · **Título original:** Software Release Management and Delivery

## Temas

- Software Building ^t01
- Software Release Management ^t02

## Fuentes para investigar

- [[pro-git|Git]] · acceso: abierto
- [[sre-book|Google SRE book- Comprehensive guide to site reliability]] · acceso: abierto
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SWE 8.5 - Auditoría de la configuración]] · [[SWE 8.7 - Herramientas de gestión de la configuración]]

**Entrada** · [[Construcción de software]]

### Prueba sin apuntes

¿Por qué publicar notas de compatibilidad al cambiar un formato de datos?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Quien actualiza necesita saber qué se puede abrir, cómo migrar y si es posible regresar a la versión previa.

Practica en la terminal con `python3 estudio.py examen --tema swe-8-6 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Gestión de versiones y entrega](https://es.wikipedia.org/wiki/Special:Search?search=Gesti%C3%B3n%20de%20versiones%20y%20entrega) · Software Release Management and Delivery · [[Def · Reproducibilidad|Reproducibilidad]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Software Building» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Reproducibilidad
> Versionar configuración y dependencias facilita reconstruir una ejecución.
>
> Dos builds del mismo commit con opciones de compilación distintas pueden diferir en tamaño.
>
> **Prueba** · Compara -O0 y -O2 registrando versión, tamaño y resultados.
>
> **Lectura de contraste** · SWEBOK v4, caps. 6–8. **Práctica relacionada** · [[05 · Objetos y ELF]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Software Release Management». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.SE](https://arxiv.org/list/cs.SE/recent) · [software maintenance](https://arxiv.org/search/?query=software+maintenance&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
