# Proyectos externos y Git

[[Campus]] · [[Laboratorios de sistemas]] · [[Réplica y publicación]]

## Un repositorio por entrega

Desde la raíz de la bóveda usa una ruta nueva cuyo padre exista y esté fuera de otros repositorios. Necesitas Git moderno, make, sh y cc con C17. El generador no instala software ni crea remotos.

```bash
python3 estudio.py proyecto ../contador-de-bytes
cd ../contador-de-bytes
make test
printf 'abc' | ./contador
git status --short
```

Antes de abrir src/main.c intenta escribir en papel el algoritmo y sus casos límite. El proyecto trae una implementación de referencia en C, tres pruebas, un flujo de GitHub Actions, guía de colaboración, plantilla de PR y dos documentos en docs/. El ejecutable queda ignorado.

```bash
git add README.md CONTRIBUTING.md Makefile .gitignore src tests docs .github
git diff --cached --stat
git diff --cached
git commit -m "Cuenta bytes y comprueba entradas vacías y binarias"
git switch -c feature/lineas
```

Primera ampliación · admite el argumento --lineas. Decide si una línea incompleta suma uno. Escribe pruebas de entrada vacía, dos saltos y texto final sin salto antes de implementarlo. Mantén la operación anterior por defecto. Actualiza el contrato en README, ejecuta make test, revisa git diff y confirma solo los archivos cambiados.

## Cómo documentar

Usa un solo encabezado principal, secciones de segundo nivel, bloques con lenguaje, enlaces relativos y ejemplos con salida esperada. Dibuja el sistema antes del detalle. Pon el diagrama en docs/arquitectura.md y añade una explicación textual para quien no pueda verlo. Registra una decisión por documento con contexto, alternativas, elección y consecuencia.

```mermaid
flowchart LR
  A[Entrada de prueba] --> B[Lector]
  B --> C[Contador]
  C --> D[Salida]
  D --> E[Comparador de pruebas]
  E --> F[Resultado local o CI]
```

## Publicar cuando lo decidas

Revisa los archivos y el historial, elige una licencia adecuada y crea un repositorio vacío en GitHub con la visibilidad deseada. Sustituye USUARIO por tu cuenta. Los siguientes comandos sí transmiten datos.

```bash
git remote add origin https://github.com/USUARIO/contador-de-bytes.git
git remote -v
git push -u origin main
git push -u origin feature/lineas
```

Abre una solicitud de cambios de feature/lineas hacia main. Describe la necesidad, la convención de líneas y la prueba que fallaba antes. Comprueba Actions y pide revisión antes de fusionar. En la bóveda guarda solo un enlace al repositorio, el hash del commit, una evidencia y las dudas. No copies su carpeta .git a la bóveda.
