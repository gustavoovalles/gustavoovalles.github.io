// Prueba del motor: node pruebas/motor.js
const fs=require('fs'),path=require('path'),assert=require('assert');
const h=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
const Motor=eval(h.match(/<script id="motor">([\s\S]*?)<\/script>/)[1]+';Motor');
const W=300,H=200;
function correr(dir,hueco){
  const m=new Motor(W,H),s=new Uint8Array(W*H),c=new Uint8Array(W*H);
  if(hueco)for(let y=60;y<140;y++)for(let x=90;x<210;x++)if(x<92||x>207||y<62||y>137){c[y*W+x]=1;if(!hueco(x,y))s[y*W+x]=1}
  m.viento(dir,true);m.geometria(s,c);m.reiniciar();
  for(let i=0;i<700;i++){for(let k=0;k<6;k++)m.paso();m.aire(6)}
  assert(!m.ux.some(Number.isNaN),'el cálculo se rompió');return m;
}
const medio=(x,y)=>y>90&&y<110;
let m=correr(90);assert(Math.abs(m.ux[100*W+150]/m.U0+1)<.01,'viento del este debe ir al oeste');
m=correr(0);assert(Math.abs(m.uy[100*W+150]/m.U0-1)<.01,'viento del norte debe ir al sur');
const cerrada=correr(270,()=>false).renovado(),una=correr(270,(x,y)=>x<92&&medio(x,y)).renovado(),cruzada=correr(270,(x,y)=>(x<92||x>207)&&medio(x,y)).renovado();
console.log('Aire renovado:',{cerrada,una,cruzada});
assert(cerrada===0,'a una casa cerrada no le entra aire');assert(cruzada>una*2,'la ventilación cruzada debe renovar mucho más');
console.log('Todo bien.');
