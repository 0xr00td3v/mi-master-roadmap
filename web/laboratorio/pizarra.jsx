import React from 'react'
import {createRoot} from 'react-dom/client'
import {Excalidraw,serializeAsJSON,MainMenu,exportToCanvas,restoreElements} from '@excalidraw/excalidraw'
import '@excalidraw/excalidraw/index.css'

export function iniciar(el,valor,oscuro) {
  return new Promise(resolve => {
    const initialData = valor ? {...JSON.parse(valor),scrollToContent:true} : {}
    createRoot(el).render(<Excalidraw theme={oscuro?"dark":"light"} initialData={initialData} langCode="es-ES"
      aiEnabled={false} onLinkOpen={(_,e)=>e.preventDefault()}
      excalidrawAPI={api=>resolve(()=>serializeAsJSON(api.getSceneElements(),api.getAppState(),api.getFiles(),'local'))}>
      <MainMenu>
        <MainMenu.DefaultItems.LoadScene/>
        <MainMenu.DefaultItems.SaveAsImage/>
        <MainMenu.DefaultItems.ClearCanvas/>
      </MainMenu>
    </Excalidraw>)
  })
}

export async function pintar(datos) {
  const elements=restoreElements(datos.elements,null,{repairBindings:true})
  return exportToCanvas({
    elements,files:datos.files||{},exportPadding:16,
    appState:{exportBackground:true,viewBackgroundColor:'#fff'},
    getDimensions:(width,height)=>{
      const scale=Math.min(2,2600/Math.max(width,height))
      return {width:width*scale,height:height*scale,scale}
    }
  })
}
