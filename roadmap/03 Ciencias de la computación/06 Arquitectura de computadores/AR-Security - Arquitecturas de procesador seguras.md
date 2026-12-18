---
id: cs-ar-security
tipo: unidad
titulo: Arquitecturas de procesador seguras
orden: 7
procedencia: fuente
codigo: AR-Security
correspondencias:
- CS2023 AR-Security
relacionados:
- cs-sec-crypto
estado: sin-empezar
titulo_original: Secure Processor Architectures
---

# Arquitecturas de procesador seguras

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Arquitectura de computadores]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área AR (Architecture and Organization), unidad AR-Security "Secure Processor Architectures" · **Título original:** Secure Processor Architectures

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Discuss principles of secure hardware, exploring a framework for risk analysis and asset protection. ^o01
2. Summarize how Physically Unclonable Functions (PUF) can be a unique device identifier in security applications. ^o02
3. Distinguish a random number generator with dedicated hardware support from generators without hardware dedicated to generating entropy. ^o03
4. List the advantages and disadvantages of memory protection at the ISA level. ^o04
5. Describe key design issues of a trusted execution environment (TEE) to support virtual machines. ^o05

## Temas

- Principles of Secure Hardware · *KA Core* ^t01
- Roots of trust in hardware, Physically Unclonable Functions (PUF) · *KA Core* ^t02
- Hardware Random Number Generators · *KA Core* ^t03
- Memory protection extensions · *KA Core* ^t04
- Trusted Execution Environment (TEE) · *KA Core* ^t05
- Homomorphic encryption for privacy-preserving data processing · *KA Core* ^t06

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[SEC-Crypto - Criptografía]]

## Fuentes para investigar

- [[csapp3|Computer Systems: A Programmer's Perspective (3rd Edition)]] · acceso: restringido
- [[goldberg-float|What every computer scientist should know about floating-point arithmetic]] · acceso: restringido
- [[harris-ddca-riscv|Digital Design and Computer Architecture: RISC-V Edition]] · acceso: restringido
- [[nand2tetris|Home – nand2tetris]] · acceso: abierto
- [[patterson-hennessy-riscv|Computer Organization and Design RISC-V Edition: The Hardware Software Interface]] · acceso: restringido
- [[von-neumann-1945|First draft of a report on the EDVAC]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[AR-Heterogeneity - Arquitecturas heterogéneas]] · [[AR-Quantum - Arquitecturas cuánticas]]

**Entrada** · [[Fundamentos de programación]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Qué hace posible cambiar de tarea conservando el circuito y cambiando solo la información almacenada? [[von-neumann-1945|Lectura de contexto]]

**Idea de base** · ¿Cómo limitar el daño accidental?

Dibuja la frontera entre modos de ejecución. ¿Qué operación exige mediación y cómo comprobarías que se deniega sin permiso?

**Si te atascas** · [[Atlas por capas#Mínimo privilegio|Mínimo privilegio]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-ar-security --niveles 1`.

**Para estudiar un tema concreto** · Escribe una secuencia mínima y registra los cambios de estado visibles. Separa los efectos exigidos por la arquitectura de una posible realización interna. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "AR-Security.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Por qué una aplicación normal no debería poder cambiar la tabla de páginas del sistema?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Podría invalidar el aislamiento. El hardware reserva esa operación al nivel privilegiado y el núcleo media las solicitudes.

Practica en la terminal con `python3 estudio.py examen --tema cs-ar-security --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Arquitecturas de procesador seguras](https://es.wikipedia.org/wiki/Special:Search?search=Arquitecturas%20de%20procesador%20seguras) · Secure Processor Architectures · [[Def · Localidad espacial|Localidad espacial]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Principles of Secure Hardware» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Localidad espacial
> {'id': 'priv', 'nombre': 'Mínimo privilegio', 'alias': ['seguridad', 'permisos'], 'base': ['contrato'], 'ayuda': ['valor'], 'debajo': ['contrato'], 'problema': '¿Cómo limitar el daño accidental?', 'mecanismo': 'Asigna a cada función solo los recursos, acciones y duración que necesita.', 'prueba': '¿Un visor de informes necesita modificar originales?', 'contraste': 'Si solo consulta, el permiso de escritura excede su tarea.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=M%C3%ADnimo%20privilegio'}
>
> Una línea de 64 bytes contiene 16 enteros de 4 bytes si el primero está alineado al inicio.
>
> **Prueba** · Calcula cuántas líneas tocan 32 enteros desde los desplazamientos 0 y 4.
>
> **Lectura de contraste** · CSAPP 3, §6.2. **Práctica relacionada** · [[03 · Bytes y representación]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Homomorphic encryption for privacy-preserving data processing». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.AR](https://arxiv.org/list/cs.AR/recent) · [cache replacement](https://arxiv.org/search/?query=cache+replacement&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
