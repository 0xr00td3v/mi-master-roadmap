---
id: cs-sf-security
tipo: unidad
titulo: Seguridad del sistema
orden: 7
procedencia: fuente
codigo: SF-Security
correspondencias:
- CS2023 SF-Security
relacionados:
- cs-nc-security
- cs-os-principles
- cs-os-protection
- cs-sec-crypto
- cs-sec-engineering
- cs-sec-foundations
estado: sin-empezar
titulo_original: System Security
---

# Seguridad del sistema

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Fundamentos de sistemas]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área SF (Systems Fundamentals), unidad SF-Security "System Security" · **Título original:** System Security

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Describe some common system security issues and give examples ^o01
2. Describe some countermeasures against system security issues ^o02
3. Describe representative countermeasure systems ^o03

## Temas

- Common system security issues (e.g., viruses, denial-of-service attacks, and eavesdropping) · *CS Core* ^t01
- Countermeasures · *CS Core* ^t02
- Representative countermeasure systems · *KA Core* ^t03

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[NC-Security - Seguridad de redes]]
- [[OS-Principles - Principios de los sistemas operativos]]
- [[OS-Protection - Protección y seguridad]]
- [[SEC-Crypto - Criptografía]]
- [[SEC-Engineering - Análisis, diseño e ingeniería de seguridad]]
- [[SEC-Foundations - Seguridad fundamental]]

## Fuentes para investigar

- [[csapp3|Computer Systems: A Programmer's Perspective (3rd Edition)]] · acceso: restringido
- [[saltzer-1984|End-to-end arguments in system design]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SF-Reliability - Fiabilidad del sistema]] · [[SF-Design - Diseño de sistemas]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Prueba sin apuntes

¿Qué diferencia hay entre identificar a un usuario y permitirle editar una nota?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Autenticar comprueba la identidad declarada. Autorizar evalúa el permiso concreto sobre la nota.

Practica en la terminal con `python3 estudio.py examen --tema cs-sf-security --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Seguridad del sistema](https://es.wikipedia.org/wiki/Special:Search?search=Seguridad%20del%20sistema) · System Security · [[Def · Ley de Amdahl|Ley de Amdahl]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Common system security issues (e.g., viruses, denial-of-service attacks, and eavesdropping)» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Ley de Amdahl
> La parte sin mejorar limita la aceleración global.
>
> Si se duplica la velocidad del 80 % del trabajo, el tiempo normalizado queda en 0,6 y la aceleración es 1,67.
>
> **Prueba** · Calcula el límite cuando esa parte se hace instantánea.
>
> **Lectura de contraste** · CSAPP 3, §1.9.1. **Práctica relacionada** · [[06 · Procesador de juguete]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Representative countermeasure systems». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.PF](https://arxiv.org/list/cs.PF/recent) · [performance modeling](https://arxiv.org/search/?query=performance+modeling&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
