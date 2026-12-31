import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RockyArt } from './Artwork';

// Five articulated limbs and an irregular, faceted stone body.
export default function RockyScene({ petCount, reduced }) {
  const host=useRef(null);
  const [failed,setFailed]=useState(false);
  const pet=useRef(petCount);
  useEffect(()=>{pet.current=petCount;},[petCount]);
  useEffect(()=>{
    const el=host.current;
    let renderer;
    try { renderer=new THREE.WebGLRenderer({alpha:true,antialias:true}); }
    catch { setFailed(true);return; }
    renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));
    renderer.outputColorSpace=THREE.SRGBColorSpace;
    renderer.toneMapping=THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure=1.25;
    el.appendChild(renderer.domElement);
    const scene=new THREE.Scene();
    const camera=new THREE.PerspectiveCamera(34,1,.1,40);
    camera.position.set(3,2.7,5.8);camera.lookAt(0,.05,0);
    scene.add(new THREE.AmbientLight(0xc4d5e2,1.7));
    const key=new THREE.DirectionalLight(0xffddb0,3.5);key.position.set(-3,5,4);scene.add(key);
    const rim=new THREE.DirectionalLight(0x86b9ef,2.2);rim.position.set(3,2,-3);scene.add(rim);
    const creature=new THREE.Group();scene.add(creature);
    const rock=(radius,seed,detail=1)=>{
      const geo=new THREE.IcosahedronGeometry(radius,detail);
      const pos=geo.attributes.position;
      const colors=[];
      for(let i=0;i<pos.count;i++){
        const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i);
        const noise=Math.sin(x*31.3+y*17.7+z*25.1+seed)*.10;
        pos.setXYZ(i,x*(1+noise),y*(1+noise),z*(1+noise));
      }
      for(let i=0;i<pos.count;i+=3){
        const v=.79+.21*(.5+.5*Math.sin(i*13.17+seed));
        const c=new THREE.Color().setRGB(.47*v,.30*v,.18*v);
        for(let j=0;j<3;j++)colors.push(c.r,c.g,c.b);
      }
      geo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
      geo.computeVertexNormals();
      return new THREE.Mesh(geo,new THREE.MeshStandardMaterial({vertexColors:true,flatShading:true,roughness:.95}));
    };
    const body=rock(.49,7,1);body.scale.set(1.14,.82,1.05);body.position.y=.25;creature.add(body);
    const legs=[];
    const segment=(a,b,r1,r2,seed)=>{
      const start=new THREE.Vector3(...a),end=new THREE.Vector3(...b);
      const direction=end.clone().sub(start);
      const geo=new THREE.CylinderGeometry(r2,r1,direction.length(),5,1);
      const material=new THREE.MeshStandardMaterial({color:seed%2?0x94704d:0xa78258,flatShading:true,roughness:.9});
      const mesh=new THREE.Mesh(geo,material);
      mesh.position.copy(start.add(end).multiplyScalar(.5));
      mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),direction.normalize());
      return mesh;
    };
    for(let i=0;i<5;i++){
      const a=i*Math.PI*2/5+.28;
      const leg=new THREE.Group();creature.add(leg);legs.push(leg);
      const at=(r,y,angle=a)=>[Math.cos(angle)*r,y,Math.sin(angle)*r];
      const root=at(.33,.22), elbow=at(.77,.05), ankle=at(.98,-.40,a+.08), foot=at(1.12,-.46,a+.12);
      leg.add(segment(root,elbow,.17,.14,i),segment(elbow,ankle,.14,.085,i+1),segment(ankle,foot,.1,.05,i));
      const joint=rock(.16,i+13,0);joint.position.set(...elbow);leg.add(joint);
      const end=rock(.105,i+29,0);end.position.set(...ankle);end.scale.set(1,.85,1.25);leg.add(end);
    }
    const resize=()=>{
      const w=el.clientWidth,h=el.clientHeight;if(!w||!h)return;
      renderer.setSize(w,h);camera.aspect=w/h;camera.updateProjectionMatrix();
      // Preserve the whole creature in wide, shallow panels.
      camera.position.set(3,2.7,5.8);
      camera.zoom=Math.min(1.65, camera.aspect*1.4);camera.updateProjectionMatrix();
    };
    const observer=new ResizeObserver(resize);observer.observe(el);resize();
    let frame=0, lastPet=pet.current, petTime=-100, start=performance.now();
    const render=now=>{
      const t=(now-start)/1000;
      if(lastPet!==pet.current){lastPet=pet.current;petTime=t;}
      const bounce=Math.max(0,1-(t-petTime)*1.7);
      creature.position.y=reduced?0:Math.abs(Math.sin(t*4))*bounce*.18;
      creature.rotation.y=reduced?0:Math.sin(t*1.5)*.12;
      body.rotation.z=reduced?0:Math.sin(t*3)*bounce*.16;
      legs.forEach((leg,i)=>{leg.rotation.z=reduced?0:Math.sin(t*6+i*1.8)*bounce*.13;});
      renderer.render(scene,camera);
      if(!reduced)frame=requestAnimationFrame(render);
    };
    frame=requestAnimationFrame(render);
    return ()=>{
      cancelAnimationFrame(frame);observer.disconnect();
      scene.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material)o.material.dispose();});
      renderer.dispose();renderer.domElement.remove();
    };
  },[reduced]);
  return <div ref={host} className="rocky-scene" role="img" aria-label="Rocky, a five-legged faceted stone companion">{failed&&<RockyArt/>}</div>;
}
