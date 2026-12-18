# Campus

**[[13 · Atlas web|Leer, escribir y explorar en la web]]** · Desde la raíz ejecuta `python3 estudio.py web`.

[[Inicio]] · [[Hoy]] · [[00 · Guía completa]] · [[Seminarios por área]] · [[Cuaderno.pdf|Imprimir cuaderno A4]]

## Haz una sola cosa hoy

¿Dos copias de una obra son uno o dos libros? Abre [[F1 · Objeto e identidad]] y defiende una respuesta en papel. Continúa en [[Antes de programar]]. Si ya dominas las bases, usa [[Evaluación y calendario]] para elegir el primer punto débil.

| Quiero… | Abrir | Entrega |
|---|---|---|
| Entender una idea desde sus bases | [[Estudiar por capas]] · [[Atlas por capas]] · [Explorar](Capas.html) | Ejemplo reconstruido y caso límite |
| Volver tras una duda | [[Registro de un bloqueo]] · [[Capas.pdf]] | Folio y paso recuperado |
| Demostrar o medir | [[Del conteo al límite]] · [[Cómo contrastar un modelo]] | Justificación o medición con incertidumbre |
| Preparar mi espacio | [[Archivo físico y pared]] | Hoja con código de archivo |
| Organizar los próximos siete días | [[Evaluación y calendario]] | Semana en Markdown e iCalendar |
| Probar lo que recuerdo | [[Práctica por unidad]] | Intento y fecha de repaso |
| Leer artículos científicos | [[Observatorio arXiv]] · [[Del PDF a la ecuación]] | [[Articulos.pdf|Fórmula y réplica en papel]] |
| Profundizar en un tema | [[Seminarios por área]] | Variante resuelta sin notas |
| Buscar una palabra | [[Glosario]] o [[Biblioteca híbrida]] | Definición en contexto |
| Llevar un curso y acreditar lo aprendido | [[Platzi y cursos universitarios]] | [[Curso y certificado]] |
| Guardar libros, artículos y repositorios | [[Biblioteca híbrida]] · [[Acceso a fuentes]] | Referencia y prueba |
| Usar IA para practicar | [[Tutor y NotebookLM]] | Respuesta reconstruida |
| Empezar un repositorio | [[Proyectos externos y Git]] | Historial, pruebas y diagrama |
| Leer código de otros | [[Laboratorios de sistemas]] | Traza y cambio contrastado |
| Publicar una investigación | [[Réplica y publicación]] | [[Dossier de publicación]] |

## De la sesión al proyecto

```mermaid
flowchart LR
    P[Pregunta] --> H[Hipótesis en papel]
    H --> E[Experimento]
    E --> C{Puedo repetirlo}
    C -->|Ayuda| F[Fuente y pista]
    F --> E
    C -->|Solo| R[Registro y repaso]
    R --> T[Proyecto o artículo]
```

## Comandos de arranque

```bash
python3 estudio.py hoy --privado
python3 estudio.py profundidad derivada
python3 estudio.py definir caché
python3 estudio.py semana 45,60,0,60,45,90,15 --curso "Platzi Git"
python3 estudio.py pdf "predicción" campus/papel
```

Si una búsqueda no devuelve páginas, prueba con una palabra que esté impresa en el documento, por ejemplo predicción. Para el estado real de cada función consulta [[12 · Qué funciona y qué falta]].

## Qué editar

Para mantener el panel diario fuera de Git activa `python3 estudio.py hoy --privado` y abre aula/privado/Mi día.md. Los enlaces a Hoy siguen apuntando al panel compartido. Consulta [[11 · Comandos, mantenimiento y Git]].

Los contenidos personales van a trabajo/. Esta carpeta sí puede entrar en Git. Los datos locales de agenda se guardan en aula/privado y el historial de retos en aula/avance.json. Git los ignora por defecto en este proyecto. Haz copia de seguridad privada. Comprueba siempre git status antes de compartir notas o referencias. No hay conexión automática a tus cuentas de Platzi, NotebookLM o GitHub.
