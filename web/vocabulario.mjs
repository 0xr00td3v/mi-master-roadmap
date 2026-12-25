// La clave permanece estable. La inversa solo se usa para leer el enlace entrante.
export const tipos = Object.fromEntries([
  ['menciona','Menciones','menciona','mencionado en','Enlace ordinario sin afirmación adicional'],
  ['requiere','Pedagógica','requiere','es requisito de','Conocimiento previo necesario dentro del contexto indicado'],
  ['complementa','Pedagógica','complementa','se complementa con','Estudio complementario opcional'],
  ['respalda','Epistemológica','respalda','recibe respaldo de','Evidencia que apoya una afirmación'],
  ['cuestiona','Epistemológica','cuestiona','es cuestionado por','Objeción que merece revisión'],
  ['implica','Formal','implica','se sigue de','Implicación bajo las hipótesis declaradas'],
  ['demuestra','Formal','demuestra','se demuestra mediante','Argumento para un enunciado'],
  ['depende','Funcional','depende de','es dependencia de','Dependencia técnica del sistema'],
  ['implementa','Funcional','implementa','implementado mediante','Realización concreta de una especificación'],
  ['utiliza','Funcional','utiliza','utilizado por','Uso en un procedimiento'],
  ['antecede','Histórica','antecede a','es posterior a','Orden histórico documentado'],
  ['generaliza','Taxonómica','generaliza','especializa','Extensión del alcance de un concepto'],
  ['tipo','Taxonómica','es un tipo de','tiene como subtipo','Relación entre una categoría y otra más general'],
  ['parte','Estructural','forma parte de','contiene','Componente de un conjunto'],
  ['aplica','Interdisciplinaria','se aplica en','aplica','Aplicación a otro ámbito'],
  ['cita','Documental','cita','citado en','Referencia explícita a un documento']
].map(([id,familia,directa,inversa,definicion])=>[id,{familia,directa,inversa,definicion}]))
