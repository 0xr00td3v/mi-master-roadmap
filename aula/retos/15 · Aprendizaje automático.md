[[Hoy]] · [[Itinerario]] · [[Catálogo]] · [[Glosario]] · [[Ruta - Datos y aprendizaje automático]]

# ¿Qué mide el error fuera del entrenamiento?

**Base sugerida** · [[14 · Física y simulación]] · Un bloque de 45–90 min por sesión. Divide el laboratorio si hace falta.

## Antes de consultar
Responde en papel y anota una predicción que puedas comprobar.

## Idea clave
Una recta minimiza error sobre ejemplos observados. Separar datos antes de ajustar protege la interpretación de la evaluación.

En [[Def · Regresión lineal|regresión lineal]] puedes minimizar el [[Def · Error cuadrático medio|error cuadrático medio]]. La tasa de aprendizaje es un [[Def · Hiperparámetro|hiperparámetro]]. Si duplicas la tasa de aprendizaje, ¿cambia el [[Def · Gradiente|gradiente]] inicial o solo el primer paso?

**Lectura focal** · [D2L · regresión desde cero](https://d2l.ai/chapter_linear-regression/linear-regression-scratch.html). Busca el mecanismo que explica tu predicción.

## Laboratorio
Genera datos y=3x+2 con ruido reproducible. Reserva una quinta parte. Deriva el gradiente del error cuadrático e implementa descenso sin frameworks.

## Prueba sin ayuda
Compara con predecir la media de entrenamiento. ¿Cuándo diverge el ajuste?

> [!tip]- Contraste y criterio de salida
> Comprueba el gradiente con diferencias finitas, registra semilla, curva y error reservado. No ajustes hiperparámetros mirando el conjunto final.

Guarda tu prueba en [[Bitácora de laboratorio]] o en tu proyecto. Para registrar el resultado usa el número 15 en [[Manual de estudio]].

**Para profundizar** · [[El tamaño de un paso]]
