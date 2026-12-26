import React from 'react'
import {createRoot} from 'react-dom/client'
import {Excalidraw,serializeAsJSON,MainMenu} from '@excalidraw/excalidraw'
import '@excalidraw/excalidraw/index.css'

export function iniciar(el,valor) {
  return new Promise(resolve => {
    const initialData = valor ? JSON.parse(valor) : {}
    createRoot(el).render(<Excalidraw initialData={initialData} langCode="es-ES"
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
