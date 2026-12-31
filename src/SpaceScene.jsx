import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

// An original, procedurally built spacecraft. Its local longitudinal axis is X.
function makeShip() {
  const ship = new THREE.Group();
  const mat = (color, metalness = .5, roughness = .4, extra = {}) =>
    new THREE.MeshStandardMaterial({ color, metalness, roughness, ...extra });
  const hull = mat(0xc9c6b8, .67, .35);
  const lightHull = mat(0xe6ddc9, .5, .38);
  const dark = mat(0x202932, .7, .4);
  const edge = mat(0x65717a, .75, .32);
  const gold = mat(0xb16e30, .66, .34);
  const orange = mat(0xffa447, .35, .32, { emissive: 0xff691c, emissiveIntensity: 1.5 });
  const blue = mat(0x233b4a, .66, .33);
  const glass = mat(0x284957, .75, .2, { emissive: 0x174252, emissiveIntensity: .35 });
  const add = (geo, material, x = 0, y = 0, z = 0, parent = ship) => {
    const m = new THREE.Mesh(geo, material);
    m.position.set(x, y, z); parent.add(m); return m;
  };
  const cyl = (x, length, r1, r2, material, sides = 40) => {
    const m = add(new THREE.CylinderGeometry(r1, r2, length, sides), material, x);
    m.rotation.z = -Math.PI / 2; return m;
  };
  const ring = (x, radius, tube, material) => {
    const m = add(new THREE.TorusGeometry(radius, tube, 8, 48), material, x);
    m.rotation.y = Math.PI / 2; return m;
  };
  const box = (x,y,z,a,b,c,material,parent=ship) => add(new THREE.BoxGeometry(a,b,c),material,x,y,z,parent);
  const rod = (a, b, radius, material) => {
    const p = new THREE.Vector3(...a), q = new THREE.Vector3(...b);
    const d = q.clone().sub(p);
    const m = add(new THREE.CylinderGeometry(radius, radius, d.length(), 8), material);
    m.position.copy(p.add(q).multiplyScalar(.5));
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0), d.normalize());
    return m;
  };
  // Central spine and independently assembled pressure modules.
  cyl(0, 5.7, .18, .18, dark);
  cyl(-1.82, 1.55, .56, .64, hull);
  cyl(-.55, .85, .67, .67, lightHull);
  cyl(.48, .92, .59, .67, hull);
  cyl(1.53, .91, .45, .59, lightHull);
  cyl(2.18, .42, .23, .45, hull);
  cyl(2.43, .12, .17, .23, dark);
  for (const [x,r] of [[-2.59,.64],[-2.43,.64],[-1.12,.65],[-.99,.69],[-.12,.69],[.03,.64],[.94,.6],[1.08,.56],[1.96,.46],[2.39,.25]]) {
    ring(x,r,.035,edge); ring(x+.035,r,.012,gold);
  }
  // Raised heat shielding, panel seams, windows, and small equipment boxes.
  for (let i=0;i<12;i++) {
    const a=i*Math.PI*2/12;
    for (const [x,r,len] of [[-1.82,.62,1.22],[-.55,.675,.64],[.48,.62,.68],[1.52,.51,.63]]) {
      const panel = new THREE.Group(); panel.position.set(x, Math.cos(a)*r, Math.sin(a)*r);
      panel.rotation.x = a; ship.add(panel);
      box(0,0,0,len,.035,.23, i%4===0 ? edge : (i%3===0 ? hull : lightHull),panel);
      if (i%3===0) {
        box(-len*.24,.028,0,.13,.028,.16,gold,panel);
        box(len*.26,.028,0,.12,.027,.15,glass,panel);
      }
    }
  }
  // Observation ring and external trusses.
  for(let i=0;i<8;i++) {
    const a=i*Math.PI/4;
    const y=Math.cos(a)*.7, z=Math.sin(a)*.7;
    rod([-2.55,y,z],[-2.92,y*1.3,z*1.3],.035,edge);
    rod([-2.92,y*1.3,z*1.3],[-3.16,y,z],.035,edge);
  }
  ring(-2.92,.91,.055,edge);
  cyl(-3.02,.34,.55,.72,dark);
  cyl(-3.24,.12,.58,.58,gold);
  cyl(-3.32,.035,.49,.49,orange);
  ring(-3.34,.43,.035,lightHull);
  ring(-3.35,.25,.02,gold);
  // Radiator arrays with an exposed grid on both sides.
  for(const sign of [-1,1]) {
    rod([-.8,sign*.55,0],[-1.05,sign*1.68,0],.065,edge);
    rod([.15,sign*.59,0],[-1.05,sign*1.68,0],.045,gold);
    const y=sign*2.18;
    box(-1.04,y,0,2.35,.88,.09,dark);
    box(-1.04,y,.055,2.24,.79,.025,blue);
    box(-1.04,y,-.055,2.24,.79,.025,blue);
    for(let j=0;j<13;j++) {
      const x=-2.13+j*.182;
      box(x,y,.078,.012,.79,.012,edge);
      box(x,y,-.078,.012,.79,.012,edge);
    }
    for(let j=0;j<5;j++) {
      box(-1.04,y-.36+j*.18,.08,2.24,.012,.012,gold);
      box(-1.04,y-.36+j*.18,-.08,2.24,.012,.012,edge);
    }
    box(-1.04,y+sign*.45,0,2.4,.045,.13,edge);
  }
  // Antenna mast and dish.
  rod([1.35,.45,.1],[1.55,1.16,.16],.035,edge);
  const dish = add(new THREE.SphereGeometry(.28,24,12,0,Math.PI*2,0,Math.PI/2),lightHull,1.55,1.17,.16);
  dish.rotation.z=.45;
  rod([1.55,1.17,.16],[1.66,1.4,.16],.018,gold);
  for(const x of [-2.1,-1.6,.3,.75]) {
    box(x,-.56,.34,.22,.17,.2,edge);
    box(x,-.65,.34,.13,.035,.13,orange);
  }
  const canvas=document.createElement('canvas'); canvas.width=128; canvas.height=128;
  const ctx=canvas.getContext('2d');
  const gradient=ctx.createRadialGradient(64,64,1,64,64,63);
  gradient.addColorStop(0,'rgba(255,239,182,1)');
  gradient.addColorStop(.12,'rgba(255,172,72,.8)');
  gradient.addColorStop(.4,'rgba(255,94,22,.23)');
  gradient.addColorStop(1,'rgba(255,60,0,0)');
  ctx.fillStyle=gradient; ctx.fillRect(0,0,128,128);
  const tex=new THREE.CanvasTexture(canvas);
  const glow=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));
  glow.position.set(-3.4,0,0); glow.scale.set(2.6,2.6,1); ship.add(glow);
  return ship;
}

export default function SpaceScene({ reduced }) {
  const host=useRef(null);
  const [failed,setFailed]=useState(false);
  const [dragging,setDragging]=useState(false);
  useEffect(()=>{
    const el=host.current;
    if(!el) return;
    let renderer;
    try { renderer=new THREE.WebGLRenderer({alpha:true,antialias:true,powerPreference:'high-performance'}); }
    catch { setFailed(true); return; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.7));
    renderer.outputColorSpace=THREE.SRGBColorSpace;
    renderer.toneMapping=THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure=1.35;
    el.appendChild(renderer.domElement);
    const scene=new THREE.Scene();
    const camera=new THREE.PerspectiveCamera(37,1,.1,80);
    camera.position.set(0,0,10.6);
    const ship=makeShip(); scene.add(ship);
    scene.add(new THREE.AmbientLight(0x92abc3,1.1));
    const key=new THREE.DirectionalLight(0xffe1ae,4.1); key.position.set(-2,5,5); scene.add(key);
    const rim=new THREE.DirectionalLight(0x80baff,3.2); rim.position.set(3,1,-4); scene.add(rim);
    const fill=new THREE.DirectionalLight(0xff8236,1.1); fill.position.set(-5,-2,1); scene.add(fill);
    const resize=()=>{
      const w=el.clientWidth,h=el.clientHeight;
      if(!w||!h)return;
      renderer.setSize(w,h); camera.aspect=w/h;
      camera.position.z= camera.aspect < 1.1 ? 12.8 : 10.6;
      camera.updateProjectionMatrix();
    };
    const observer=new ResizeObserver(resize); observer.observe(el); resize();
    let down=false, lastX=0,lastY=0, rotX=.32,rotY=-.47,tx=0,ty=0,frame=0,inView=true;
    const move=e=>{
      const r=el.getBoundingClientRect();
      tx=((e.clientX-r.left)/r.width-.5)*.22;
      ty=((e.clientY-r.top)/r.height-.5)*.17;
      if(down){rotY+=(e.clientX-lastX)*.009;rotX+=(e.clientY-lastY)*.009;lastX=e.clientX;lastY=e.clientY;}
      if(reduced)resume();
    };
    const start=e=>{down=true;lastX=e.clientX;lastY=e.clientY;el.setPointerCapture(e.pointerId);setDragging(true);};
    const end=()=>{down=false;setDragging(false);};
    const leave=()=>{tx=0;ty=0;};
    el.addEventListener('pointerdown',start);el.addEventListener('pointermove',move);
    el.addEventListener('pointerup',end);el.addEventListener('pointercancel',end);el.addEventListener('pointerleave',leave);
    const clock=new THREE.Clock();
    const animate=()=>{
      frame=0;
      if(!inView||document.hidden)return;
      const t=clock.getElapsedTime();
      ship.rotation.x += (rotX+(reduced?0:ty)-ship.rotation.x)*(reduced?1:.075);
      ship.rotation.y += (rotY+(reduced?0:tx)-ship.rotation.y)*(reduced?1:.075);
      ship.rotation.z=.43+(reduced?0:Math.sin(t*.65)*.025);
      ship.position.y=reduced?0:Math.sin(t*.8)*.045;
      renderer.render(scene,camera);
      if(!reduced)frame=requestAnimationFrame(animate);
    };
    function resume(){if(!frame&&inView&&!document.hidden)frame=requestAnimationFrame(animate);}
    const visibility=new IntersectionObserver(entries=>{
      inView=entries[0].isIntersecting;
      if(!inView){cancelAnimationFrame(frame);frame=0;}else resume();
    });
    visibility.observe(el);
    const onVisibility=()=>{if(document.hidden){cancelAnimationFrame(frame);frame=0;}else resume();};
    document.addEventListener('visibilitychange',onVisibility);
    const onResize=()=>{if(reduced)resume();};
    window.addEventListener('resize',onResize);
    resume();
    return ()=>{
      cancelAnimationFrame(frame);observer.disconnect();visibility.disconnect();
      document.removeEventListener('visibilitychange',onVisibility);window.removeEventListener('resize',onResize);
      el.removeEventListener('pointerdown',start);el.removeEventListener('pointermove',move);
      el.removeEventListener('pointerup',end);el.removeEventListener('pointercancel',end);el.removeEventListener('pointerleave',leave);
      scene.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material){const ms=Array.isArray(o.material)?o.material:[o.material];ms.forEach(m=>{if(m.map)m.map.dispose();m.dispose();});}});
      renderer.dispose();renderer.domElement.remove();
    };
  },[reduced]);
  return <div ref={host} className={'space-canvas '+(dragging?'dragging':'')} role="img" aria-label="Interactive original 3D spacecraft. Drag to rotate.">
    {failed && <div className="ship-fallback"><span>SPACECRAFT / HMV-01</span></div>}
  </div>;
}
