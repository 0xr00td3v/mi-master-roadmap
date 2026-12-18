# Biblioteca híbrida

[[Campus]] · [[Catálogo]] · [[Mis fuentes]] · [[08 · Libros, PDF y fuentes propias]] · [[Acceso a fuentes]]

Para investigar con artículos y fórmulas, abre [[Observatorio arXiv]]. Elige una lectura, guarda la versión y comprueba un cálculo con [[Del PDF a la ecuación]].

## Resolver una duda sin crear una ficha

```bash
python3 estudio.py definir caché
python3 estudio.py definir transformada de Fourier
python3 estudio.py wiki "enlace dinámico"
python3 estudio.py wiki "cache coherence" --idioma en --leer
```

Definir busca la ficha o alias local e imprime un enlace de búsqueda, incluso cuando no hay ficha. Wiki genera un enlace Markdown listo para pegar. Solo --leer envía la consulta a Wikipedia y pide un extracto del primer resultado. Si no hay red puedes copiar el enlace para después. Comprueba siempre que el sentido corresponda a la materia.

Ejemplo en una nota · «El [enlazado dinámico](https://es.wikipedia.org/wiki/Special:Search?search=enlazado%20din%C3%A1mico) puede posponer parte de la resolución». Sustituye la búsqueda por la dirección permanente del artículo si lo vas a citar. Para estudiar una afirmación busca también la referencia original.

Crea una ficha propia cuando tengas un ejemplo, un error recurrente o evidencia personal. Usa [[Entrada de enciclopedia]], el ejemplo completo [[Def · Caché]] y [[07 · Consultar y ampliar la wiki]]. Prueba la vista previa sobre [[Def · Caché|caché]]. Para el siguiente ejercicio de la guía usa un nombre libre, por ejemplo Línea de caché. Los términos generales pueden quedar como enlaces externos.

## Cuatro tipos de fuente

Añade solo las referencias que te interesen. Una URL ya presente se rechaza para evitar duplicados. Cambia los ejemplos que ya estén en tu catálogo.

```bash
python3 estudio.py fuente "Libro de Python" "https://docs.python.org/es/3/tutorial/" "Libros"
python3 estudio.py fuente "OSTEP, introducción" "https://pages.cs.wisc.edu/~remzi/OSTEP/intro.pdf" "PDF"
python3 estudio.py fuente "MIT OCW" "https://ocw.mit.edu/" "Web"
python3 estudio.py fuente "Git oficial" "https://github.com/git/git" "Repositorios"
```

En [[Mis fuentes]] añade bajo cada entrada el autor, capítulo o commit, la pregunta que resuelve y qué comprobaste. Para una web cambiante anota fecha y versión. Las URL de ejemplo pueden depender del acceso de tu red. El alta solo registra el enlace.

## Zotero y PDF privados

1. En Zotero selecciona una colección, usa Exportar colección y elige **CSL JSON**. Conserva el archivo fuera de la bóveda. Revisa si incluye enlaces privados antes de importar.
2. Ejecuta `python3 estudio.py zotero ../coleccion.json`. Se copian título y URL o DOI a Mis fuentes. Las entradas repetidas o sin enlace se omiten. Conserva autores, notas, PDF y metadatos completos en Zotero. Es una importación local en una dirección.
3. Descarga solo documentos autorizados. Guarda una carpeta externa por curso. Para buscar por página instala la utilidad pdftotext de Poppler y ejecuta `python3 estudio.py pdf "virtual memory" ../Libros`. Funciona también sobre subcarpetas. Los PDF escaneados necesitan OCR aparte. La página física del archivo puede diferir de la impresa.
4. Para probar la búsqueda sin descargar nada usa `python3 estudio.py pdf "predicción" campus/papel`. Anota una cita corta con número de página y explica cómo cambia tu hipótesis.

## Archivo de comprobación

Usa `python3 estudio.py enlaces` solo si deseas consultar las URL externas de tu catálogo, incluidas las tuyas. Evalúa por separado acceso, coincidencia de título, versión correcta, sección relevante y posibilidad de reutilización.
