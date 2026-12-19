---
id: "division"
titulo: "División"
alias: ["cociente", "resto", "división euclídea"]
unidad: "swe-17-7"
requiere: ["producto", "cero"]
relaciones: {}
nucleo: false
principal: "swe-17-7"
prueba: "¿Es 23=5×3+8 una división euclídea válida?"
contraste: "La igualdad es cierta. Aún cabe un grupo. La descomposición pedida es 5×4+3."
problema: "¿Cuántos grupos completos caben y qué queda fuera?"
mecanismo: "Para n natural y d positivo, busca el mayor múltiplo de d que no exceda n. Escribe n=dq+r. El resto cumple 0 ≤ r < d. Con d=0 ese intervalo es vacío."
origen: "archivo"
revision: "heredado"
pagina: "idea-division"
---
# División

Para n natural y d positivo, busca el mayor múltiplo de d que no exceda n. Escribe n=dq+r. El resto cumple 0 ≤ r < d. Con d=0 ese intervalo es vacío.
