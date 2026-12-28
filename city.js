const $=s=>document.querySelector(s);
const P=window.PAGE;
// info cards under the city
for(const p of P.items){const c=document.createElement('article');c.className='card glass';for(const [t,v] of [['small',p.st],['h3',p.name],['p',p.text]]){const n=document.createElement(t);n.textContent=v;c.append(n)}
 if(p.link){const a=document.createElement('a');a.className='btn';a.textContent=p.link[0];a.href=p.link[1];if(p.file)a.download='';if(a.getAttribute('href').startsWith('http')){a.target='_blank';a.rel='noopener'}c.append(a)}$('#grid')?.append(c)}
// contact form
function contactForm(box){box.innerHTML='<form><input name="n" placeholder="Your name" aria-label="Your name" required><input name="e" type="email" placeholder="Your email" aria-label="Your email" required><textarea name="m" rows="3" placeholder="Your message" aria-label="Your message" required></textarea><button class="btn fill">Send message</button></form><p id="sent" role="status"></p>';
 box.querySelector('form').onsubmit=async ev=>{ev.preventDefault();const f=ev.target,s=box.querySelector('#sent'),n=f.elements.n.value,e=f.elements.e.value;s.textContent='Sending…';
  try{const r=await fetch('https://api.emailjs.com/api/v1.0/email/send',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({service_id:'service_rsq94vn',template_id:'template_sloqu3g',user_id:'HtOMoyXBpJ2IzsJOn',template_params:{from_name:n,reply_to:e,from_email:e,message:f.elements.m.value}})});if(!r.ok)throw 0;f.reset();s.textContent='Sent. Thank you!'}
  catch{s.textContent='Could not send from here. Please email aadityaaadiverma@gmail.com.'}}}
const nav=$('header nav'),cur=nav.querySelector('.on');if(cur)nav.scrollLeft=cur.offsetLeft-nav.clientWidth/2;
// ambient music: soft synth chords, generated live
let ac,an,timer,on=false,step=0;
const chords=[[220,261.6,329.6,392],[174.6,220,261.6,329.6],[196,246.9,293.7,370],[164.8,207.7,246.9,293.7]];
function note(f,t,d,v,type){const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.3);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(an);o.start(t);o.stop(t+d)}
function bar(){const t=ac.currentTime+.05,c=chords[step++%4];c.forEach(f=>note(f,t,3.8,.04,'triangle'));note(c[0]/2,t,3.4,.09,'sine');for(let i=0;i<4;i++)note(c[(i*3)%4]*2,t+i*.8+.4,1,.025,'sine')}
$('#play').onclick=()=>{on=!on;$('#play').textContent=on?'❚❚':'▶';$('#play').setAttribute('aria-label',on?'Pause music':'Play music');
 if(on){if(!ac){ac=new AudioContext();an=ac.createAnalyser();an.fftSize=128;an.connect(ac.destination)}ac.resume();bar();timer=setInterval(bar,3200)}else{clearInterval(timer);ac.suspend()}};
const eq=$('#eq').getContext('2d'),data=new Uint8Array(64);
(function draw(){if(an&&on)an.getByteFrequencyData(data);eq.clearRect(0,0,220,34);eq.fillStyle='#22e600';for(let i=0;i<44;i++){const h=on?Math.max(2,data[i%32]/255*34):2+((i*7)%5);eq.fillRect(i*5,17-h/2,2,h)}requestAnimationFrame(draw)})();
(async()=>{
const THREE=await import('https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js');
const P=window.PAGE,ITEMS=P.items,isBoard=!!P.board;
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const canvas=$('#city');
const R=new THREE.WebGLRenderer({canvas,antialias:true});
R.setPixelRatio(Math.min(devicePixelRatio,1.75));R.shadowMap.enabled=true;R.toneMapping=THREE.ACESFilmicToneMapping;
const scene=new THREE.Scene();
let seed=P.seed;const rnd=(a=0,b=1)=>{seed=(seed*16807)%2147483647;return a+(b-a)*(seed/2147483647)};
const tex=(w,h,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'));const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t};
const sky=(top,mid,low)=>tex(4,256,g=>{const l=g.createLinearGradient(0,0,0,256);l.addColorStop(0,top);l.addColorStop(.45,mid);l.addColorStop(1,low);g.fillStyle=l;g.fillRect(0,0,4,256)});
const night=sky('#010601','#0c4a08','#020702'),dusk=sky('#0d5c06','#b4e8a0','#0a1a08');
scene.background=night;scene.fog=new THREE.Fog(0x082208,22,62);
const hemi=new THREE.HemisphereLight(0xbfffb0,0x0a1a08,1);scene.add(hemi);
const moon=new THREE.DirectionalLight(0xd8ffd0,1.1);moon.position.set(-8,14,8);moon.castShadow=true;moon.shadow.mapSize.set(1024,1024);Object.assign(moon.shadow.camera,{left:-18,right:18,top:18,bottom:-18});scene.add(moon);
const M=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.8,...o});
const add=(geo,mat,x,y,z,p=scene)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;p.add(m);return m};
const B=(w,h,d)=>new THREE.BoxGeometry(w,h,d);
const glowTex=tex(64,64,g=>{const r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'#fff');r.addColorStop(.3,'#ffffff55');r.addColorStop(1,'#fff0');g.fillStyle=r;g.fillRect(0,0,64,64)});
const glow=(c,s,x,y,z,o=.6)=>{const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:c,transparent:true,opacity:o,blending:THREE.AdditiveBlending,depthWrite:false}));sp.scale.setScalar(s);sp.position.set(x,y,z);scene.add(sp);return sp};
// lit windows
const winTex=[0,1,2,3].map(()=>tex(128,128,g=>{g.fillStyle='#000';g.fillRect(0,0,128,128);for(let x=8;x<120;x+=20)for(let y=8;y<120;y+=24){const r=rnd();g.fillStyle=r<.55?['#c6ff9e','#7dff4a','#f2f7ef'][Math.floor(rnd(0,3))]:'#0b1a0b';g.fillRect(x,y,12,15)}}));
const walls=['#1d2b1d','#16261c','#263226','#142016'];
const slab=M('#4d6147'),leaf=M('#1f4a2c'),trunk=M('#3b2a1c'),metal=M('#3f9e1f',{metalness:.5,roughness:.4});
function tree(x,y,z,s=1){add(new THREE.CylinderGeometry(.06*s,.09*s,.5*s,6),trunk,x,y+.25*s,z);for(let i=0;i<3;i++)add(new THREE.IcosahedronGeometry(rnd(.28,.4)*s,0),leaf,x+rnd(-.2,.2)*s,y+(.65+i*.18)*s,z+rnd(-.2,.2)*s)}
function building(x,z,w,h,d){
 const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);
 const t=winTex[Math.floor(rnd(0,4))].clone();t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(Math.max(1,Math.round(w/1.6)),Math.max(1,Math.round(h/1.6)));
 const side=M(walls[Math.floor(rnd(0,4))],{emissive:0xffffff,emissiveMap:t,emissiveIntensity:.95}),top=M('#0f190f');
 add(B(w,h,d),[side,side,top,top,side,side],0,h/2,0,g);
 for(let y=1.6;y<h;y+=1.6)add(B(w+.3,.1,d+.3),slab,0,y,0,g);
 add(B(w*.5,.5,d*.5),top,0,h+.25,0,g);
 if(rnd()<.6)tree(x+w*.34,h,z+d*.3,.7);
 return g;
}
add(new THREE.PlaneGeometry(120,120),M('#0a110a'),0,0,-20).rotation.x=-Math.PI/2;
// plaza and paths
add(new THREE.CylinderGeometry(3.4,3.4,.08,48),M('#1c2a1a'),0,.05,-7);
for(let i=0;i<14&&!isBoard;i++){const a=i/14*Math.PI*2;tree(Math.sin(a)*3.9,0,-7+Math.cos(a)*3.9,.8)}
for(let i=0;i<18&&!isBoard;i++){const x=(i%2?1:-1)*1.7,z=3-Math.floor(i/2)*1.4;add(new THREE.CylinderGeometry(.03,.03,.7,5),trunk,x,.35,z);glow('#7dff4a',.8,x,.75,z,.85)}
// centrepiece hologram
const holoMat=new THREE.MeshBasicMaterial({color:'#8dff6a',wireframe:true,transparent:true,opacity:.85});
const shapes={ico:()=>new THREE.IcosahedronGeometry(.65,1),knot:()=>new THREE.TorusKnotGeometry(.45,.13,80,8),octa:()=>new THREE.OctahedronGeometry(.75,1),cube:()=>new THREE.BoxGeometry(.85,.85,.85,3,3,3),dodeca:()=>new THREE.DodecahedronGeometry(.7),ball:()=>new THREE.SphereGeometry(.65,14,10),ring:()=>new THREE.TorusGeometry(.55,.22,10,32)};
const holo=new THREE.Mesh(shapes[P.holo||'ico'](),holoMat);holo.position.set(0,1.7,-7);
const rings=[.9,1.15].map(r=>{const m=new THREE.Mesh(new THREE.TorusGeometry(r,.015,6,64),holoMat);m.position.set(0,1.7,-7);return m});
if(!isBoard){add(new THREE.CylinderGeometry(.9,1.1,.4,32),M('#1a2a1a'),0,.2,-7);scene.add(holo,...rings);glow('#22e600',4.5,0,1.7,-7,.55);const hl=new THREE.PointLight('#3cff18',14,9);hl.position.set(0,2,-7);scene.add(hl)}
// project buildings: [x,z,w,h,d]
const PLOTS=[[-3.2,-2,2.6,2.2,2.4],[-5.6,-10,3,5.4,3],[-3,-19,3,7.6,3],[3.2,-20,3.4,4.2,3],[7.4,-13,3,6.4,3],[5.2,-4,2.8,3.4,2.6],[-7.6,-16,3,6,3],[.2,-25,3.2,8.6,3]];
const spots={},anchors={},groups={};
PLOTS.forEach((s,i)=>{const [x,z,w,h,d]=s,id=ITEMS[i]?.id||('_'+i);if(i>5&&!ITEMS[i])return;if(isBoard&&Math.abs(x)<7&&z>-12)return;const g=building(x,z,w,h,d);if(ITEMS[i]){spots[id]=s;groups[id]=g;anchors[id]=new THREE.Vector3(x,h+1,z)}glow('#22e600',3,x,.6,z+d/2+.3,.5)});
// background skyline
for(let i=0;i<80;i++){const x=rnd(-30,30),z=rnd(-40,-2);if((Math.abs(x)<9.5&&z>-24)||PLOTS.some(s=>Math.hypot(x-s[0],z-s[1])<3.4))continue;building(x,z,rnd(1.8,3.2),rnd(2,z<-24?11:5),rnd(1.8,3))}
for(let i=0;i<30;i++){const x=(i%2?1:-1)*rnd(3,9),z=rnd(-16,2);if(Object.values(spots).every(s=>Math.hypot(x-s[0],z-s[1])>3)&&Math.hypot(x,z+7)>4.5)tree(x,0,z,rnd(.7,1.2))}
// cranes over the unfinished one
function crane(x,z,h,dir){const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);add(B(.2,h,.2),metal,0,h/2,0,g);const arm=new THREE.Group();arm.position.y=h;g.add(arm);add(B(6,.18,.18),metal,dir*2,0,0,arm);add(B(1,.5,.5),slab,-dir*1.2,-.2,0,arm);add(B(.03,2,.03),slab,dir*4,-1,0,arm);add(B(.5,.3,.5),metal,dir*4,-2.1,0,arm);glow('#ff5a3c',.6,x,h+.3,z,1);return arm}
const arms=[crane(5.6,-21,10,-1),crane(-9,-24,12,1)];
for(let i=0;i<4;i++)add(B(.08,2.6,.08),metal,3.2+(i%2?1.5:-1.5),5.5,-20+(i<2?1.3:-1.3));
// rooftop ledge and the builder
const roof=M('#16201a');
add(B(5.6,2.4,3),roof,.6,1.2,6.3);add(B(5.8,.16,.3),slab,.6,2.45,4.9);
const me=new THREE.Group();me.rotation.order='YXZ';me.scale.setScalar(1.15);const HOME=new THREE.Vector3(.6,2.4,5.5);me.position.copy(HOME);scene.add(me);
const skin=M('#b97c55',{emissive:'#3a2216',emissiveIntensity:.5}),hair=M('#1a120e'),blazer=M('#2e3440',{emissive:'#0c1014'}),shirt=M('#eef0f4',{emissive:'#333333'}),pants=M('#1d212b'),shoe=M('#e9e6e0'),bag=M('#2b3a2b'),dark=M('#140d0a'),lip=M('#8c4f43'),white=M('#ffffff',{emissive:'#555555'});
const cap=(r,l,m,x,y,z,par=me)=>add(new THREE.CapsuleGeometry(r,l,6,14),m,x,y,z,par);
const legs=[-.17,.17].map(x=>{const g=new THREE.Group();g.position.set(x,.9,0);me.add(g);cap(.11,.55,pants,0,-.4,0,g);add(B(.22,.14,.36),shoe,0,-.81,-.05,g);return g});
const torso=cap(.3,.42,blazer,0,1.22,0);torso.scale.z=.75;
const vee=new THREE.Shape();vee.moveTo(-.13,.3);vee.lineTo(.13,.3);vee.lineTo(0,-.12);
const sh=add(new THREE.ShapeGeometry(vee),shirt,0,1.3,-.245);sh.rotation.y=Math.PI;
[-1,1].forEach(s=>{const c=add(B(.05,.2,.03),white,s*.085,1.55,-.235);c.rotation.z=s*.55});
const arms2=[-1,1].map(s=>{const g=new THREE.Group();g.position.set(s*.36,1.46,0);me.add(g);cap(.085,.5,blazer,s*.03,-.3,0,g);add(new THREE.SphereGeometry(.08,10,8),skin,s*.04,-.66,0,g);return g});
add(new THREE.CylinderGeometry(.09,.1,.16,12),skin,0,1.66,0,me);
const pack=cap(.19,.22,bag,0,1.22,.27);pack.scale.set(1.2,1,.65);
const flames=[-.14,.14].map(x=>{add(new THREE.CylinderGeometry(.07,.09,.2,10),metal,x,.92,.3,me);const f=add(new THREE.ConeGeometry(.08,.55,10),new THREE.MeshBasicMaterial({color:'#aaff66',transparent:true,opacity:.9,blending:THREE.AdditiveBlending,depthWrite:false}),x,.55,.3,me);f.rotation.x=Math.PI;f.castShadow=false;f.visible=false;return f});
const head=new THREE.Group();head.position.y=1.92;me.add(head);
const ball=(r,m,x,y,z,sx=1,sy=1,sz=1)=>{const o=add(new THREE.SphereGeometry(r,20,16),m,x,y,z,head);o.scale.set(sx,sy,sz);return o};
ball(.23,skin,0,0,0,.95,1.08,.95);
[-1,1].forEach(s=>{ball(.033,white,s*.08,.015,-.208,1.2,.75,.5);ball(.017,dark,s*.08,.015,-.226);const br=add(B(.085,.022,.025),dark,s*.082,.075,-.212,head);br.rotation.z=-s*.08;ball(.045,skin,s*.22,-.02,0,.6,1,.8)});
ball(.032,skin,0,-.045,-.222,1,1.3,1);
add(B(.11,.018,.02),hair,0,-.1,-.212,head);add(B(.075,.014,.02),lip,0,-.128,-.207,head);
for(let i=0;i<240;i++){const u=rnd(-.3,1),an=rnd(0,Math.PI*2),r=Math.sqrt(1-u*u),x=r*Math.sin(an),z=r*Math.cos(an);if(z<-.45&&u<.72)continue;add(new THREE.IcosahedronGeometry(rnd(.045,.075),0),hair,x*.228,u*.248+.035+(u>.6?.025:0),z*.228,head)}
const halo=new THREE.PointLight('#e8ffe0',5,4);scene.add(halo);
// thrust trail
const TN=90,tpos=new Float32Array(TN*3).fill(-99);let ti=0;
const trail=new THREE.Points(new THREE.BufferGeometry().setAttribute('position',new THREE.BufferAttribute(tpos,3)),new THREE.PointsMaterial({map:glowTex,color:'#7dff4a',size:.5,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));trail.frustumCulled=false;scene.add(trail);
let flight=null,arrived=0;
function flyTo(to){
 const from=me.position.clone();if(from.distanceTo(to)<.05)return;
 const mid=from.clone().lerp(to,.5);mid.y=Math.max(from.y,to.y)+3.2;
 flight={t:0,dur:still?.01:Math.min(2.6,1.1+from.distanceTo(to)*.07),curve:new THREE.QuadraticBezierCurve3(from,mid,to.clone()),yaw:Math.atan2(-(to.x-from.x),-(to.z-from.z))};
}
const turn=(cur,goal,k)=>cur+Math.atan2(Math.sin(goal-cur),Math.cos(goal-cur))*k;
function animateMe(dt,now){
 let fly=0;
 if(flight){flight.t=Math.min(1,flight.t+dt/flight.dur);const u=flight.t,e=u*u*(3-2*u);flight.curve.getPoint(e,me.position);fly=Math.sin(Math.PI*u)**.5||0;
  me.rotation.y=turn(me.rotation.y,flight.yaw,1-Math.exp(-dt*9));
  tpos.set([me.position.x+rnd(-.12,.12),me.position.y+.6,me.position.z+rnd(-.12,.12)],ti*3);ti=(ti+1)%TN;
  if(u>=1){flight=null;arrived=now}}
 else{me.rotation.y=turn(me.rotation.y,active?Math.PI:0,1-Math.exp(-dt*6));for(let i=1;i<tpos.length;i+=3)tpos[i]-=dt*9}
 trail.geometry.attributes.position.needsUpdate=true;
 me.rotation.x=-fly*.95;
 const wave=!flight&&active&&now-arrived<3200;
 arms2[0].rotation.set(fly*.25,0,-.12-fly*.3);
 arms2[1].rotation.set(fly*2.9,0,wave?2.5+Math.sin(now/120)*.35:.12);
 legs.forEach((l,i)=>l.rotation.x=-fly*(.1+i*.25));
 flames.forEach(f=>{f.visible=!!flight;f.scale.y=.8+Math.random()*.5});
 halo.position.set(me.position.x,me.position.y+2.2,me.position.z+1.4);
}
const rim=new THREE.PointLight('#4dff2a',9,6);rim.position.set(2.2,4.6,4);scene.add(rim);
// motes
const n=260,pos=new Float32Array(n*3);for(let i=0;i<n;i++)pos.set([rnd(-14,14),rnd(.5,11),rnd(-24,6)],i*3);
const motes=new THREE.Points(new THREE.BufferGeometry().setAttribute('position',new THREE.BufferAttribute(pos,3)),new THREE.PointsMaterial({color:'#9dff7a',size:.05,transparent:true,opacity:.7}));scene.add(motes);

// signs, numbers, detail panel
const cam=new THREE.PerspectiveCamera(42,1,.1,120);
let active=null,yaw=0,isDusk=false;
const order=ITEMS.map(p=>p.id),tags={},nums={};
ITEMS.forEach((p,i)=>{
 const t=document.createElement('button');t.type='button';t.className='tag glass';t.innerHTML=`<i></i><span><strong></strong><small></small></span>`;t.querySelector('i').textContent=p.i;t.querySelector('strong').textContent=p.name;t.querySelector('small').textContent=p.sub;t.setAttribute('aria-label',p.name);t.onclick=()=>select(p.id);$('#labels').append(t);tags[p.id]=t;
 const b=document.createElement('button');b.type='button';b.textContent='0'+(i+1);b.setAttribute('aria-label',p.name);b.onclick=()=>select(p.id);$('#rail').append(b);nums[p.id]=b;
});
function select(id){
 if(id===active&&id)return;active=id;yaw=0;
 if(id){const s=spots[id];flyTo(new THREE.Vector3(s[0],s[3]+.5,s[1]+.4));try{history.replaceState(null,'','#'+id)}catch{}}else{flyTo(HOME);try{history.replaceState(null,'',location.pathname)}catch{}}
const d=$('#detail'),p=ITEMS.find(x=>x.id===id);d.hidden=!p;$('.hero').style.visibility=p&&innerWidth<=820?'hidden':'';
 for(const k of order){tags[k].setAttribute('aria-pressed',k===id);nums[k].setAttribute('aria-pressed',k===id)}
 if(!p)return;
 d.querySelector('.st').textContent=p.st;d.querySelector('h2').textContent=p.name;d.querySelector('p').textContent=p.text;
 const r=d.querySelector('.row');r.textContent='';d.querySelector('#extra').textContent='';
 if(p.copy){const c=document.createElement('button');c.className='btn';c.textContent='Copy';c.onclick=async()=>{try{await navigator.clipboard.writeText(p.copy);c.textContent='Copied'}catch{c.textContent='Select and copy'}};r.append(c)}
 if(p.form)contactForm(d.querySelector('#extra'));
 if(p.link){const a=document.createElement('a');a.className='btn fill';a.textContent=p.link[0];a.href=p.link[1];if(p.file)a.download='';if(p.link[1].startsWith('http')){a.target='_blank';a.rel='noopener'}r.append(a)}
 const nx=document.createElement('button');nx.className='btn';nx.textContent='Next ›';nx.onclick=()=>select(order[(order.indexOf(id)+1)%order.length]);r.append(nx);
}
const ray=new THREE.Raycaster(),ndc=new THREE.Vector2();let press=null;
const hitBuilding=e=>{if(isBoard)return null;ndc.set(e.offsetX/canvas.clientWidth*2-1,-(e.offsetY/canvas.clientHeight)*2+1);ray.setFromCamera(ndc,cam);const hit=ray.intersectObjects(scene.children,true).find(o=>o.object.isMesh);if(!hit)return null;return order.find(id=>{let o=hit.object;while(o){if(o===groups[id])return true;o=o.parent}return false})||null};
canvas.addEventListener('pointerdown',e=>press=[e.clientX,e.clientY]);
canvas.addEventListener('pointerup',e=>{if(press&&Math.hypot(e.clientX-press[0],e.clientY-press[1])<8){const id=hitBuilding(e);if(id)select(id)}press=null});
canvas.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&!isBoard)canvas.style.cursor=hitBuilding(e)?'pointer':'grab'});
addEventListener('hashchange',()=>{const id=location.hash.slice(1);if(spots[id])select(id)});
setTimeout(()=>{const id=location.hash.slice(1);if(spots[id])select(id)},700);
$('#close').onclick=$('#home').onclick=()=>{select(null);scrollTo(0,0)};
if($('#tour'))$('#tour').onclick=()=>select(order[0]);
addEventListener('keydown',e=>e.key==='Escape'&&select(null));
$('#sun').onclick=()=>{isDusk=!isDusk;scene.background=isDusk?dusk:night;scene.fog.color.set(isDusk?0x4f7f48:0x082208);hemi.intensity=isDusk?2:1;moon.color.set(isDusk?0xe4ffd0:0xd8ffd0);moon.intensity=isDusk?2.4:1.1};
let drag=null,mx=0,my=0;
canvas.onpointerdown=e=>drag=e.clientX;
addEventListener('pointerup',()=>drag=null);addEventListener('pointercancel',()=>drag=null);
addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5;if(drag!==null){yaw=Math.max(-.6,Math.min(.6,yaw-(e.clientX-drag)*.003));drag=e.clientX}});

// mate in one on a giant board in the plaza
let boardTick=()=>{};
if(isBoard){
 const S=.8,at=(f,r)=>new THREE.Vector3((f-3.5)*S,.3,-5+(3.5-r)*S),squares=[];
 add(B(S*8+.3,.2,S*8+.3),M('#22e600',{emissive:'#0a3a00'}),0,.1,-5);
 const light=M('#cfe0c8',{emissive:'#222a20'}),darkSq=M('#12300f');
 for(let f=0;f<8;f++)for(let r=0;r<8;r++){const p=at(f,r),m=add(B(S,.1,S),(f+r)%2?light:darkSq,p.x,.24,p.z);m.userData={f,r};squares.push(m)}
 const white=M('#f4f7f0',{emissive:'#333a30'}),black=M('#1c5a1c',{emissive:'#0b2a0b'});
 const V=a=>a.map(([x,y])=>new THREE.Vector2(x,y)),base=[[0,0],[.28,0],[.28,.07],[.2,.14]];
 const geo={P:V([...base,[.1,.34],[.17,.38],[.08,.43],[.15,.54],[.1,.66],[0,.68]]),R:V([...base,[.16,.52],[.24,.58],[.24,.82],[.15,.82],[.15,.74],[0,.74]]),K:V([...base,[.12,.72],[.22,.8],[.12,.86],[.2,1.06],[.06,1.12],[.06,1.3],[0,1.32]])};
 const piece=(t,mat,f,r)=>{const m=add(new THREE.LatheGeometry(geo[t],32),mat,0,0,0);m.position.copy(at(f,r));m.userData={f,r};return m};
 const rook=piece('R',white,3,0),bking=piece('K',black,7,7);
 const others=[piece('K',white,6,0),...[5,6,7].map(f=>piece('P',white,f,1)),...[5,6,7].map(f=>piece('P',black,f,6)),bking];
 const mark=add(new THREE.PlaneGeometry(S,S),new THREE.MeshBasicMaterial({color:'#eaff00',transparent:true,opacity:.5}),0,-1,0);mark.rotation.x=-Math.PI/2;mark.castShadow=false;
 let selected=false,solved=false,goal=at(3,0),timer;
 const say=t=>$('#status').textContent=t;
 const reset=()=>{clearTimeout(timer);selected=solved=false;goal=at(3,0);mark.position.y=-1;say('White to play. Tap the white rook, then the square that gives checkmate.');flyTo(HOME);active=null};
 const move=(f,r)=>{selected=false;mark.position.y=-1;goal=at(f,r);
  if(f===3&&r===7){solved=true;say('Rd8# — checkmate! Nicely played.');active='mate';flyTo(new THREE.Vector3(-1.2,.3,-3.4))}
  else say('Not mate. Look at the black king’s back rank, then tap the rook again.')};
 const tap=e=>{if(solved)return;ndc.set(e.offsetX/canvas.clientWidth*2-1,-(e.offsetY/canvas.clientHeight)*2+1);ray.setFromCamera(ndc,cam);
  const hit=ray.intersectObjects([...squares,rook,...others])[0];if(!hit)return;const {f,r}=hit.object.userData;
  if(hit.object===rook){if(!goal.equals(at(3,0))){reset();return}selected=true;mark.position.set(goal.x,.3,goal.z);say('Rook selected. Now tap its destination.');return}
  if(!selected){say('Start with the white rook on d1.');return}
  if((f===3&&r>0)||(r===0&&f!==3&&f<6))move(f,r);else say('A rook moves in straight lines and cannot jump. Try another square.')};
 let from=null;canvas.addEventListener('pointerdown',e=>from=[e.clientX,e.clientY]);
 canvas.addEventListener('pointerup',e=>{if(from&&Math.hypot(e.clientX-from[0],e.clientY-from[1])<8)tap(e);from=null});
 $('#reset').onclick=reset;$('#solve').onclick=()=>{reset();timer=setTimeout(()=>move(3,7),500)};$('#home').onclick=reset;
 reset();
 boardTick=k=>{rook.position.lerp(goal,k);bking.rotation.z+=((solved?-1.45:0)-bking.rotation.z)*k*.6;bking.position.y=.3+(solved?.12:0)};
}

const eye=new THREE.Vector3(.2,7.5,18),look=new THREE.Vector3(0,3,-6),ge=new THREE.Vector3(),gl=new THREE.Vector3(),v=new THREE.Vector3();
let W=0,H=0,last=performance.now();
R.setAnimationLoop(now=>{
 const dt=Math.min((now-last)/1000,.05);last=now;
 const w=canvas.clientWidth,h=canvas.clientHeight;if(w!==W||h!==H){W=w;H=h;R.setSize(w,h,false)}
 if(scrollY>h)return;
 const mobile=W<=820,k=still?1:1-Math.exp(-dt*2.6);
 animateMe(dt,now);boardTick(k);
 if(isBoard){const tall=mobile?Math.max(1,.66/(W/H)):1;gl.set(0,.2,-5);ge.set(0,9.2*tall,-5+7.4*tall)}
 else if(active){const s=spots[active],top=s[3]+.5;
  if(flight){gl.set(me.position.x,me.position.y+1,me.position.z);ge.set(me.position.x*.7,me.position.y+2.6,me.position.z+9)}
  else{gl.set(s[0],top+1,s[1]);ge.set(s[0]*.85,top+2.6,s[1]+(mobile?9:7.2))}}
 else{gl.set(0,2.9,-6);ge.set(.6,5.4,mobile?13.5:11.4)}
 const sway=still?0:1;
 ge.x+=Math.sin(yaw)*9+mx*1.2*sway;ge.y+=-my*.6*sway;
 eye.lerp(ge,k);look.lerp(gl,k);cam.position.copy(eye);cam.lookAt(look);
 cam.aspect=W/H;cam.fov=mobile?58:42;
 cam.setViewOffset(W,H,mobile?0:-W*(isBoard?.15:.09),mobile?H*.14:0,W,H);
 if(!still){const t=now/1000;holo.rotation.y=t*.7;rings[0].rotation.set(t*.9,t*.4,0);rings[1].rotation.set(t*.3,t*.8,.5);arms[0].rotation.y=Math.sin(t*.25)*.6;arms[1].rotation.y=Math.sin(t*.18+2)*.5;head.rotation.y=-mx*.7;torso.scale.y=1+Math.sin(t*1.8)*.012;motes.position.y=Math.sin(t*.3)*.4}
 if(!flight&&active)head.rotation.y=mx*.6;
 R.render(scene,cam);
 // pin each sign to its building, nudging apart any that collide
 const placed=[];
 for(const id of order){
  const t=tags[id];v.copy(anchors[id]);if(active===id)v.y+=2.1;v.project(cam);
  let x=(v.x+1)/2*W,y=(1-v.y)/2*H;const tw=t.offsetWidth,th=t.offsetHeight;
  x=Math.max(mobile?8:Math.min(540,W*.4),Math.min(W-tw-8,x-tw/2));y=Math.max(88,Math.min(H-th-8,y-th));
  for(let i=0;i<6;i++){const o=placed.find(q=>x<q[0]+q[2]&&x+tw>q[0]&&y<q[1]+q[3]&&y+th>q[1]);if(!o)break;y=o[1]+o[3]+6}
  placed.push([x,y,tw,th]);
  t.style.transform=`translate(${x}px,${y+(still?0:Math.sin(now/900+x)*3)}px)`;
  const hide=v.z>1||(active&&active!==id);t.style.opacity=hide?0:1;t.style.visibility=hide?'hidden':'';
 }
});
window.__done=true;
})().catch(()=>{const go=()=>$('#list')?.scrollIntoView();if($('#tour'))$('#tour').onclick=go;const l=$('#labels');if(l)l.hidden=true;const h=$('.scroll');if(h)h.textContent='3D could not load here. Use View as list.'});
