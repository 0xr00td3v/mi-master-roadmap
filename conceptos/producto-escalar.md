---
id: producto-escalar
titulo: Producto escalar
requiere:
  - vector
  - producto
problema: ¿Cómo medir con un número cuánto se parecen dos listas de números?
prueba: "¿Cuánto vale (1, 1) · (1, −1) y qué significa?"
modulo: "13"
desarrollo: leccion
leido: false
estado_redaccion: borrador
autor_esqueleto: ia
---
# Producto escalar

## Entender

### La situación

Una tienda describe cada producto con dos números: **cuánto dulce** tiene y **cuánto salado**, de 0 a 3. A ti te gusta mucho lo dulce y poco lo salado: tu gusto es $(3, 1)$. Hay dos productos:

- Galleta: $(2, 0)$, dulce y nada salada.
- Papas: $(0, 3)$, nada dulces y muy saladas.

Antes de seguir, inventa una regla con multiplicaciones y sumas que dé **un número grande** para el producto que más te encaja.

> [!tip]- Pista
> Multiplica tu gusto por lo dulce con lo dulce del producto. Haz lo mismo con lo salado. ¿Y luego?

### Lo que acabas de ver

Multiplica dimensión por dimensión y suma:

- Galleta: $3 \cdot 2 + 1 \cdot 0 = 6$.
- Papas: $3 \cdot 0 + 1 \cdot 3 = 3$.

La galleta encaja más. Esa cuenta, multiplicar componente a componente y sumar, se llama **producto escalar** [1]. Mide **cuánto apuntan en la misma dirección** dos listas de números.

## Hacer

### Ejemplo resuelto

Para $\mathbf{a} = (1, 2)$ y $\mathbf{b} = (3, 4)$: $\mathbf{a} \cdot \mathbf{b} = 1 \cdot 3 + 2 \cdot 4 = 3 + 8 = 11$.

Para $\mathbf{u} = (1, 0)$ y $\mathbf{v} = (0, 1)$: $1 \cdot 0 + 0 \cdot 1 = 0$. Dibújalos: uno apunta a la derecha y otro hacia arriba. Forman un ángulo recto. **Producto escalar cero, perpendiculares** [1].

```
   v=(0,1)
   ↑
   │
   └──→ u=(1,0)      u · v = 0
```

### Ejercicio guiado

Calcula $(2, -1, 3) \cdot (1, 4, 0)$.

> [!tip]- Pista
> Tres componentes: tres productos y una suma. Cuidado con el signo.

> [!success]- Solución
> $2 \cdot 1 + (-1) \cdot 4 + 3 \cdot 0 = 2 - 4 + 0 = -2$. Negativo: los vectores forman un ángulo de más de 90° [1].

### Ahora tú

Encuentra un vector distinto de cero que sea perpendicular a $(2, 5)$.

> [!success]- Solución
> Busca $(x, y)$ con $2x + 5y = 0$, por ejemplo $(5, -2)$: $2 \cdot 5 + 5 \cdot (-2) = 0$. Cualquier múltiplo, como $(-10, 4)$, también sirve.

> [!warning] Error frecuente: el resultado como vector
> $(1, 2) \cdot (3, 4)$ **no** es $(3, 8)$. Ese paso intermedio se suma: el resultado es un solo número, 11 [1]. Si te queda una lista, te falta sumar.

### Transferencia

En un buscador, un documento y una consulta se describen con cuántas veces aparece cada palabra de un vocabulario de tres: (gato, perro, comida). Consulta: $(1, 0, 1)$. Documento A: $(3, 0, 2)$. Documento B: $(0, 4, 1)$. ¿Cuál puntúa más?

> [!success]- Solución
> A: $1 \cdot 3 + 0 + 1 \cdot 2 = 5$. B: $0 + 0 + 1 \cdot 1 = 1$. Gana A. Un documento muy largo tendría números grandes en todo y saldría favorecido; por eso a menudo se divide entre las longitudes, y lo que queda es el coseno del ángulo.

## Profundizar

### Formalización

Para $\mathbf{u}, \mathbf{v} \in \mathbb{R}^n$,

$$\mathbf{u} \cdot \mathbf{v} = \sum_{i=1}^{n} u_i v_i = \lVert \mathbf{u} \rVert \, \lVert \mathbf{v} \rVert \cos\theta,$$

donde $\theta$ es el ángulo entre ellos [1]. Es simétrico ($\mathbf{u} \cdot \mathbf{v} = \mathbf{v} \cdot \mathbf{u}$), lineal en cada argumento y $\mathbf{u} \cdot \mathbf{u} = \lVert \mathbf{u} \rVert^2 \ge 0$.

### Límites

El producto escalar mezcla dirección y tamaño: duplicar un vector duplica el resultado. Si solo interesa la dirección, se usa la **similitud coseno**, que divide entre las dos longitudes.

### Dónde se usa

Física (trabajo = fuerza · desplazamiento), gráficos (iluminación según el ángulo con la luz), buscadores y la [[atencion|Atención]] de los Transformers, donde mide la afinidad entre una **consulta** y cada **clave** [2].

## Resumen con citas

> [!abstract] Resumen de las fuentes (IA, con citas)
> El producto escalar de dos vectores de $\mathbb{R}^n$ suma los productos de sus componentes correspondientes, y el resultado es un número, no un vector [1]. También es igual al producto de las longitudes de los vectores por el coseno del ángulo entre ellos: es positivo si el ángulo es menor de 90° y negativo si es mayor [1]. Si vale cero, los vectores son perpendiculares [1].
>
> *Resumen redactado con IA a partir de las fuentes citadas. Compruébalo leyéndolas; cuando lo reescribas con tus palabras, borra esta línea.*

## Evaluación

- **Qué puedes hacer ahora.** Calcular un producto escalar, interpretar su signo y reconocer vectores perpendiculares.
- **Comprueba sin mirar.** $(1, 1) \cdot (1, -1)$. Respuesta: 0, son perpendiculares.
- **Si fallaste.** Repasa [[vector|Vector]] y [[producto|Multiplicación]].
- **Para qué sirve lo siguiente.** En la [[atencion|Atención]], cada producto escalar es una puntuación que [[softmax|Softmax]] convierte en peso.

## Fuentes

1. [Wikipedia en español · «Producto escalar»](https://es.wikipedia.org/wiki/Producto_escalar) · CC BY-SA 4.0. Definición algebraica, interpretación geométrica y perpendicularidad.
2. [Vaswani y otros · «Attention Is All You Need», arXiv:1706.03762v7, §3.2.1](https://arxiv.org/pdf/1706.03762v7#page=4) · en inglés. Productos escalares de la consulta con todas las claves.

## Mis notas

## Lo que encontré

| Fecha | Tipo | Recurso | Qué aporta |
| --- | --- | --- | --- |

## Diagramas

## En papel
