importScripts('/lab/py/pyodide.js')
onmessage = async ({data:{tipo,valor}}) => {
  try {
    const py = await loadPyodide({indexURL: location.origin+'/lab/py/'})
    await py.loadPackage('sympy')
    let salida=''
    py.setStdout({batched:s=>{if(salida.length<50000) salida+=s+'\n'}})
    py.globals.set('entrada',valor)
    const resultado = await py.runPythonAsync(tipo==='python'?valor:`
import ast, sympy as s
x = s.Symbol('x')
def convertir(n):
    if isinstance(n,ast.Name) and n.id=='x': return x
    if isinstance(n,ast.Constant) and type(n.value) in (int,float): return s.sympify(n.value)
    if isinstance(n,ast.UnaryOp) and isinstance(n.op,ast.USub): return -convertir(n.operand)
    if isinstance(n,ast.BinOp):
        a,b=convertir(n.left),convertir(n.right)
        if isinstance(n.op,ast.Add): return a+b
        if isinstance(n.op,ast.Sub): return a-b
        if isinstance(n.op,ast.Mult): return a*b
        if isinstance(n.op,ast.Div): return a/b
        if isinstance(n.op,ast.Pow): return a**b
    if isinstance(n,ast.Call) and isinstance(n.func,ast.Name) and n.func.id in ('sin','cos','exp','log','sqrt') and len(n.args)==1 and not n.keywords:
        return getattr(s,n.func.id)(convertir(n.args[0]))
    raise ValueError('Expresión no admitida')
expr=convertir(ast.parse(entrada.strip().replace('^','**'),mode='eval').body)
print("Simplificación:",s.simplify(expr))
print("Derivada:",s.diff(expr,x))
print("Integral:",s.integrate(expr,x))
`)
    postMessage(salida+(resultado==null?'':String(resultado).slice(0,50000)))
  } catch(e) {postMessage(String(e))}
}
