import * as T from 'three'
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js'

export function superficie(el,control,oscuro) {
  const scene=new T.Scene(), camera=new T.PerspectiveCamera(45,1,.1,100)
  camera.position.set(5,5,6)
  const renderer=new T.WebGLRenderer({antialias:true})
  renderer.setClearColor(oscuro?0x12151b:0xffffff)
  el.append(renderer.domElement)
  const orbit=new OrbitControls(camera,renderer.domElement)
  const geo=new T.PlaneGeometry(6,6,60,60)
  geo.rotateX(-Math.PI/2)
  const mesh=new T.Mesh(geo,new T.MeshBasicMaterial({color:oscuro?0x83c9ff:0x22669a,wireframe:true}))
  scene.add(mesh,new T.AxesHelper(4))
  const render=()=>renderer.render(scene,camera)
  orbit.addEventListener('change',render)
  orbit.update()
  control.oninput=()=>{
    const p=geo.attributes.position
    for(let i=0;i<p.count;i++) p.setY(i,Math.sin(control.value*Math.hypot(p.getX(i),p.getZ(i))))
    p.needsUpdate=true
    render()
  }
  control.oninput()
  new ResizeObserver(()=>{
    renderer.setSize(el.clientWidth,el.clientHeight)
    camera.aspect=el.clientWidth/el.clientHeight
    camera.updateProjectionMatrix()
    render()
  }).observe(el)
}
