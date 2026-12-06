(async function () {
  const loading = document.getElementById('ld');
  function showStartupError(message) {
    loading.style.display = 'flex';
    loading.style.whiteSpace = 'pre-wrap';
    loading.style.lineHeight = '1.5';
    loading.innerHTML = 'No se pudo iniciar el mundo.<br><br>' +
      message +
      '<br><br>Comprueba tu conexión a Internet (o ejecuta «npm run vendor») y recarga la página.';
  }
  function loadOne(url, timeoutMs = 12000) {
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      let finished = false;
      const timer = setTimeout(() => finish(new Error('Tiempo de espera agotado: ' + url)), timeoutMs);
      function finish(err) {
        if (finished) return;
        finished = true;
        clearTimeout(timer);
        if (err) { script.remove(); reject(err); }
        else resolve();
      }
      script.src = url;
      script.onload = () => finish();
      script.onerror = () => finish(new Error('No se pudo descargar: ' + url));
      document.head.appendChild(script);
    });
  }
  async function loadWithFallback(urls, globalName) {
    if (window[globalName]) return;
    let lastError;
    for (const url of urls) {
      try {
        await loadOne(url);
        if (window[globalName]) return;
        throw new Error('La biblioteca se descargó, pero no quedó disponible: ' + globalName);
      } catch (err) { lastError = err; }
    }
    throw lastError || new Error('No se pudo cargar ' + globalName);
  }
  try {
    await loadWithFallback([
      'vendor/three.min.js',
      'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js',
      'https://cdn.jsdelivr.net/npm/three@0.128.0/build/three.min.js'
    ], 'THREE');
    await loadWithFallback([
      'vendor/pako.min.js',
      'https://cdnjs.cloudflare.com/ajax/libs/pako/2.1.0/pako.min.js',
      'https://cdn.jsdelivr.net/npm/pako@2.1.0/dist/pako.min.js'
    ], 'pako');
    window.addEventListener('error', event => {
      if (event.message) showStartupError('Error de JavaScript: ' + event.message);
    });
    window.addEventListener('unhandledrejection', event => {
      showStartupError('Error de inicialización: ' + String(event.reason || 'desconocido'));
    });
    try {
      (function(){
const DATA=window.WORLD.DATA;
const META=window.WORLD.META;
// Colores de reino: se conservan los RGB guardados y se refuerza su saturación/contraste.
for(const k of META.K){
  const rgb=k.slice(1,4).map(Number),mx=Math.max(...rgb),mn=Math.min(...rgb),mid=(mx+mn)/2;
  for(let j=0;j<3;j++)k[j+1]=Math.max(0,Math.min(255,Math.round((mid+(rgb[j]-mid)*1.42)*1.06)));
}

const cv=document.getElementById('c');
const renderer=new THREE.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});
renderer.outputEncoding=THREE.sRGBEncoding;renderer.toneMapping=THREE.ACESFilmicToneMapping;
let PR=Math.min(devicePixelRatio||1,1.5);
const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(60,1,3,1e7);
function resize(){renderer.setPixelRatio(PR);renderer.setSize(innerWidth,innerHeight,false);camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();}
const col=h=>new THREE.Color(h).convertSRGBToLinear();
const sm=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t);};
const lerp=(a,b,t)=>a+(b-a)*t,clamp=(v,a,b)=>Math.min(b,Math.max(a,v));

/* ---------- Mapa de referencia (planos 320×320 sobre 512 km) ---------- */
const G=896,SIZE=4399111,PAD=192;
const raw=pako.inflate(Uint8Array.from(atob(DATA),c=>c.charCodeAt(0)));
const PL=k=>raw.subarray(k*G*G,(k+1)*G*G);
const pS=PL(0),pD=PL(1),pR=PL(2),pK=PL(3),pN=PL(4),pH=PL(5),pT=PL(6),pJ=PL(7),pM=PL(8),pW=PL(9),pV=PL(10),pL=PL(11),pTB=PL(12),pTP=PL(13),pTJ=PL(14),pTM=PL(15),pTD=PL(16),pTS=PL(17),OWN=raw.subarray(18*G*G,18*G*G+4096);
function bl(pl,x,z){const u=clamp((x/SIZE+.5)*G-.5,0,G-1.001),v=clamp((z/SIZE+.5)*G-.5,0,G-1.001),i=u|0,j=v|0,fx=u-i,fy=v-j,k=j*G+i;return lerp(lerp(pl[k],pl[k+1],fx),lerp(pl[k+G],pl[k+G+1],fx),fy);}
/* ruido entero idéntico en JS y GLSL */
function h2(x,y){let n=(Math.imul(x,374761393)+Math.imul(y,668265263))|0;n=Math.imul(n^(n>>>13),1274126177);return((n^(n>>>16))>>>0)/4294967296;}
function vn(x,y){const ix=Math.floor(x),iy=Math.floor(y),fx=x-ix,fy=y-iy,u=fx*fx*(3-2*fx),v=fy*fy*(3-2*fy);return lerp(lerp(h2(ix,iy),h2(ix+1,iy),u),lerp(h2(ix,iy+1),h2(ix+1,iy+1),u),v);}
function fbm(x,y,o){let a=.5,s=0;for(let i=0;i<o;i++){s+=a*vn(x,y);x=x*2.03+17.1;y=y*2.03+9.7;a*=.5;}return s;}
const CALD={x:((META.CAL[0]+.5+PAD)/G-.5)*SIZE,z:((511-META.CAL[1]+.5+PAD)/G-.5)*SIZE,r:META.CAL[2]*SIZE/G};
function cald(x,z,h,nd){const dx=x-CALD.x,dz=z-CALD.z,q0=Math.sqrt(dx*dx+dz*dz)/CALD.r;if(q0>1.7)return h;
  const a=Math.atan2(dz,dx),q=q0/(1+.1*Math.sin(a*3+1)+.06*Math.sin(a*7+2));
  const u=(q-1)/.17,w=(q-1.12)/.5,ring=Math.exp(-u*u),skirt=Math.exp(-w*w);
  const crest=4300+900*Math.sin(a*5+.5)+500*Math.sin(a*11)+800*(nd-.5);
  h=Math.max(h,Math.max(ring*crest,skirt*1500*(.7+nd*.6)));
  return lerp(h,620+(nd-.5)*70,sm(.9,.6,q));}
function tH(x,z,det){
  let ld=bl(pS,x,z)*.5-32;
  ld+=(fbm(x*.00005,z*.00005,3)-.44)*1.6+(fbm(x*.0002,z*.0002,3)-.44)*.6;
  if(ld<-3)return-6+ld*60;
  const nd=fbm(x*.0009,z*.0009,4);
  if(ld<=0)return-6+ld*60+(nd-.45)*10;
  const D=bl(pD,x,z)/255,R=bl(pR,x,z)/255,K=bl(pK,x,z)/255,S=bl(pN,x,z)/255,Hl=bl(pH,x,z)/255;
  const n=fbm(x*.00012,z*.00012,4),rg=Math.max(0,1-Math.abs(fbm(x*.0002+3,z*.0002+3,4)*2-.94));
  const k=sm(1,5,ld),mt=Math.max(K,S);
  let h=-6+30*sm(0,1.3,ld)+(1-Math.exp(-ld*.25))*130*(.4+n)*(1-.6*bl(pL,x,z)/255);
  h+=k*(Math.pow(mt,1.15)*(2300+2400*n+1300*rg*rg)+S*1100);
  h+=k*Hl*(520+380*nd);
  h+=k*D*((nd-.5)*60-40);
  h+=k*(Math.pow(R,1.4)*1000-350*sm(.88,1,R));
  h+=k*(nd-.45)*(40+250*mt);
  h=cald(x,z,h,nd);
  return h+det*((fbm(x*.008,z*.008,3)-.47)*(6+90*mt)+(fbm(x*.05,z*.05,2)-.47)*(1+6*mt));
}

/* ---------- GLSL común ---------- */
const U={uTime:{value:0},uSunDir:{value:new THREE.Vector3(0,1,0)},uZenith:{value:new THREE.Color()},uHorizon:{value:new THREE.Color()},uSunCol:{value:new THREE.Color()},uShade:{value:new THREE.Color()},uFog:{value:1.2e-5},uNight:{value:0},uSea:{value:1},uLvl:{value:0},uSnow:{value:0},uHeat:{value:0},uAut:{value:0}};
const COMMON=`
uniform float uTime,uFog,uNight,uSea,uLvl,uSnow,uHeat,uAut;uniform vec3 uSunDir,uZenith,uHorizon,uSunCol,uShade;
float hash(vec3 p){p=50.*fract(p*0.3183099+vec3(.71,.113,.419));return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float noise(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),
mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z);}
vec3 skyBase(vec3 d){float h=clamp(d.y,0.,1.);vec3 c=mix(uHorizon,uZenith,pow(h,.45));
float s=max(dot(d,uSunDir),0.);
c+=uSunCol*(pow(s,6.)*.22+pow(s,220.)*.9+smoothstep(.9995,.9999,s)*9.);
c+=uSunCol*pow(s,2.)*.10*(1.-h);return c;}
vec3 Lc(float r,float g,float b){return pow(vec3(r,g,b),vec3(2.2));}
`;
const TERR=`
uniform sampler2D uT1,uT2;uniform float uSize;
float hsh(ivec2 i){uint n=uint(i.x)*374761393u+uint(i.y)*668265263u;n=(n^(n>>13u))*1274126177u;n^=n>>16u;return float(n)*(1./4294967296.);}
float vn(vec2 p){vec2 i=floor(p),f=p-i;f=f*f*(3.-2.*f);ivec2 k=ivec2(i);return mix(mix(hsh(k),hsh(k+ivec2(1,0)),f.x),mix(hsh(k+ivec2(0,1)),hsh(k+ivec2(1,1)),f.x),f.y);}
float fb(vec2 p,int o){float a=.5,s=0.;for(int i=0;i<4;i++){if(i>=o)break;s+=a*vn(p);p=p*2.03+vec2(17.1,9.7);a*=.5;}return s;}
float cald(vec2 p,float h,float nd){vec2 dd=p-vec2(${CALD.x.toFixed(1)},${CALD.z.toFixed(1)});float q0=length(dd)/${CALD.r.toFixed(1)};if(q0>1.7)return h;
  float a=atan(dd.y,dd.x),q=q0/(1.+.1*sin(a*3.+1.)+.06*sin(a*7.+2.));float u=(q-1.)/.17,w=(q-1.12)/.5;
  float ring=exp(-u*u),skirt=exp(-w*w);float crest=4300.+900.*sin(a*5.+.5)+500.*sin(a*11.)+800.*(nd-.5);
  h=max(h,max(ring*crest,skirt*1500.*(.7+nd*.6)));return mix(h,620.+(nd-.5)*70.,1.-smoothstep(.6,.9,q));}
float tH(vec2 p,float det){
  vec2 uv=p/uSize+.5;vec4 a=texture2D(uT1,uv),b=texture2D(uT2,uv);
  float ld=a.x*127.5-32.;
  ld+=(fb(p*.00005,3)-.44)*1.6+(fb(p*.0002,3)-.44)*.6;
  if(ld<-3.)return-6.+ld*60.;
  float nd=fb(p*.0009,4);
  if(ld<=0.)return-6.+ld*60.+(nd-.45)*10.;
  float n=fb(p*.00012,4),rg=max(0.,1.-abs(fb(p*.0002+3.,4)*2.-.94));
  float k=smoothstep(1.,5.,ld),mt=max(a.w,b.x);
  float h=-6.+30.*smoothstep(0.,1.3,ld)+(1.-exp(-ld*.25))*130.*(.4+n)*(1.-.6*b.w);
  h+=k*(pow(mt,1.15)*(2300.+2400.*n+1300.*rg*rg)+b.x*1100.);
  h+=k*b.y*(520.+380.*nd);
  h+=k*a.y*((nd-.5)*60.-40.);
  h+=k*(pow(a.z,1.4)*1000.-350.*smoothstep(.88,1.,a.z));
  h+=k*(nd-.45)*(40.+250.*mt);
  h=cald(p,h,nd);return h+det*((fb(p*.008,3)-.47)*(6.+90.*mt)+(fb(p*.05,2)-.47)*(1.+6.*mt));
}
float hLow(vec2 p0){vec2 p=p0;
  vec2 uv=p/uSize+.5;vec4 a=texture2D(uT1,uv),b=texture2D(uT2,uv);
  float ld=a.x*127.5-32.;if(ld<=0.)return-6.+ld*60.;
  float k=smoothstep(1.,5.,ld),mt=max(a.w,b.x);
  return cald(p,-6.+30.*smoothstep(0.,1.3,ld)+(1.-exp(-ld*.25))*85.+k*(pow(mt,1.15)*3700.+b.x*1100.+b.y*720.-a.y*40.+pow(a.z,1.4)*1000.-350.*smoothstep(.88,1.,a.z)),.5);
}
`;
const FIN='#include <tonemapping_fragment>\n#include <encodings_fragment>\n';

/* ---------- Cielo + nubes volumétricas ---------- */
const skyMat=new THREE.ShaderMaterial({uniforms:U,side:THREE.BackSide,depthWrite:false,
vertexShader:`varying vec3 vDir;void main(){vDir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
fragmentShader:COMMON+`
varying vec3 vDir;
const float BASE=4200.,TOP=7000.;
float fbmv(vec3 p,int n){float a=.5,s=0.;for(int i=0;i<4;i++){if(i>=n)break;s+=a*noise(p);p=p*2.02+vec3(1.7,.3,2.1);a*=.5;}return s;}
float dens(vec3 p,int n){
  vec3 q=p*vec3(.00018,.0003,.00018)+vec3(uTime*.003,0.,uTime*.0015);
  float h=(p.y-BASE)/(TOP-BASE);
  float shape=smoothstep(0.,.18,h)*smoothstep(1.,.55,h);
  return clamp((fbmv(q,n)-.5)*shape*4.5,0.,1.);
}
void main(){
  vec3 rd=normalize(vDir);vec3 sky=skyBase(rd);float T=1.;vec3 acc=vec3(0.);
  sky+=vec3(.85,.92,1.)*step(.9972,hash(floor(rd*380.)))*smoothstep(0.,.25,rd.y)*uNight*1.4;
  sky+=vec3(.8,.85,1.)*smoothstep(.9992,.9996,dot(rd,normalize(vec3(-.4,.5,.76))))*uNight*2.5;
  float al=1.-smoothstep(BASE-900.,BASE-150.,cameraPosition.y);
  if(rd.y>.012&&al>0.){
    vec3 ro=cameraPosition;
    float t0=(BASE-ro.y)/rd.y,t1=min((TOP-ro.y)/rd.y,t0+8800.);
    float dt=(t1-t0)/22.;
    float t=t0+dt*hash(vec3(gl_FragCoord.xy,1.));
    float cs=max(dot(rd,uSunDir),0.);float phase=.4+pow(cs,5.)*1.4;
    for(int i=0;i<22;i++){
      vec3 p=ro+rd*t;float d=dens(p,3);
      if(d>.004){
        float lit=exp(-dens(p+uSunDir*1100.,2)*3.2);
        vec3 L=uShade*.65+uSunCol*lit*phase*1.5;
        float a=1.-exp(-d*dt*.0016);
        acc+=T*a*L;T*=1.-a;if(T<.02)break;
      }
      t+=dt;
    }
    float fade=smoothstep(.012,.12,rd.y)*al;acc*=fade;T=mix(1.,T,fade);
  }
  gl_FragColor=vec4(sky*T+acc,1.);
  `+FIN+`}`});
const dome=new THREE.Mesh(new THREE.SphereGeometry(4e6,32,16),skyMat);
dome.frustumCulled=false;dome.renderOrder=10;scene.add(dome);

/* ---------- Luces y presets ---------- */
const sun=new THREE.DirectionalLight(0xffffff,1),hemi=new THREE.HemisphereLight(0xffffff,0x444444,.5);
scene.add(sun,hemi);scene.fog=new THREE.FogExp2(0xffffff,.00001);
const mk=o=>({elev:o.elev,az:o.az,zen:col(o.zen),hor:col(o.hor),sun:col(o.sun),shade:col(o.shade),li:o.li,hs:new THREE.Color(o.hs),hg:new THREE.Color(o.hg),hi:o.hi,ex:o.ex});
const D0={elev:50,az:.9,zen:'#2e6fc8',hor:'#bcd9f1',sun:'#fff3dc',shade:'#8fa5c6',li:1.15,hs:'#a8c8ff',hg:'#4d6b3d',hi:.6,ex:.85};
const P=[mk(D0),mk({elev:8,az:.9,zen:'#2a3a78',hor:'#ff9a60',sun:'#ffb070',shade:'#7a5f94',li:1.0,hs:'#9a8ac8',hg:'#3a2c30',hi:.4,ex:.95}),mk({elev:-14,az:.9,zen:'#050b1e',hor:'#152a52',sun:'#7c93c8',shade:'#16204a',li:0,hs:'#2a3d78',hg:'#0b1020',hi:.55,ex:1.5})];
const cur=mk(D0);let tgt=P[0],mode=0;
document.getElementById('tod').onclick=function(){mode=(mode+1)%3;tgt=P[mode];this.textContent=['🌇','🌙','☀️'][mode];};
function applyLight(k){
  cur.elev=lerp(cur.elev,tgt.elev,k);cur.li=lerp(cur.li,tgt.li,k);cur.hi=lerp(cur.hi,tgt.hi,k);cur.ex=lerp(cur.ex,tgt.ex,k);
  ['zen','hor','sun','shade','hs','hg'].forEach(n=>cur[n].lerp(tgt[n],k));
  const e=cur.elev*Math.PI/180;
  U.uSunDir.value.set(Math.cos(e)*Math.cos(cur.az),Math.sin(e),Math.cos(e)*Math.sin(cur.az));
  U.uZenith.value.copy(cur.zen);U.uHorizon.value.copy(cur.hor);U.uSunCol.value.copy(cur.sun);U.uShade.value.copy(cur.shade);
  sun.position.copy(U.uSunDir.value);sun.color.copy(cur.sun).convertLinearToSRGB();sun.intensity=cur.li;
  U.uNight.value=sm(.1,-.1,Math.sin(e));hemi.color.copy(cur.hs);hemi.groundColor.copy(cur.hg);hemi.intensity=cur.hi;
  scene.fog.color.copy(cur.hor);renderer.toneMappingExposure=cur.ex;
}
applyLight(1);

/* ---------- Construcción ---------- */
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
function merge(list){const a=[];list.forEach(g=>{const n=g.index?g.toNonIndexed():g;a.push(...n.attributes.position.array);});const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(a),3));g.computeVertexNormals();return g;}
function mergeC(parts){const a=[],c=[];parts.forEach(([g,hex])=>{const n=g.index?g.toNonIndexed():g,arr=n.attributes.position.array,cc=col(hex);for(let i=0;i<arr.length;i+=3){a.push(arr[i],arr[i+1],arr[i+2]);c.push(cc.r,cc.g,cc.b);}});const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(a),3));g.setAttribute('color',new THREE.BufferAttribute(new Float32Array(c),3));g.computeVertexNormals();return g;}
const dummy=new THREE.Object3D();

function build(){
  let climateIndex=0,seasonIndex=0;
  const t1=new Uint8Array(G*G*4),t2=new Uint8Array(G*G*4),t3=new Uint8Array(G*G*4);
  for(let i=0;i<G*G;i++){t1[i*4]=pS[i];t1[i*4+1]=pD[i];t1[i*4+2]=pR[i];t1[i*4+3]=pK[i];t2[i*4]=pN[i];t2[i*4+1]=pH[i];t2[i*4+2]=pV[i];t2[i*4+3]=pL[i];t3[i*4]=pT[i];t3[i*4+1]=pJ[i];t3[i*4+2]=pM[i];t3[i*4+3]=pW[i];}
  const ot=new Uint8Array(64*64*4);
  for(let i=0;i<4096;i++){const k=OWN[i];if(k){const c=META.K[k-1];ot[i*4]=c[1];ot[i*4+1]=c[2];ot[i*4+2]=c[3];ot[i*4+3]=255;}}
  const otex=new THREE.DataTexture(ot,64,64,THREE.RGBAFormat,THREE.UnsignedByteType);otex.minFilter=otex.magFilter=THREE.NearestFilter;otex.needsUpdate=true;
  const tex=d=>{const t=new THREE.DataTexture(d,G,G,THREE.RGBAFormat,THREE.UnsignedByteType);t.minFilter=t.magFilter=THREE.LinearFilter;t.needsUpdate=true;return t;};
  const TU=Object.assign({uT1:{value:tex(t1)},uT2:{value:tex(t2)},uT3:{value:tex(t3)},uOwn:{value:otex},uOwnOn:{value:0},uSize:{value:SIZE},uTsunamiCenter:{value:new THREE.Vector2(0,0)},uTsunamiAge:{value:-1},uTsunamiActive:{value:0}},U);

  /* terreno: 6 anillos tipo clipmap centrados en la cámara; el relieve se calcula en GPU */
  const TNC=144,CELLS=[8,32,128,512,2048,8192,32768];
  const tg=new THREE.PlaneGeometry(TNC,TNC,TNC,TNC);tg.rotateX(-Math.PI/2);
  const tf=`
  uniform float uCell;uniform vec2 uCen;uniform vec3 uHole;varying vec3 vP;varying vec3 vN;`;
  const tv=TERR+tf+`
  void main(){
    vec2 p=uCen+position.xz*uCell;float e=uCell,df=1.-smoothstep(40.,500.,uCell);
    float h=tH(p,df);
    // Sin curvatura: el terreno es plano y se ve el paisaje completo a distancia.
    vN=normalize(vec3(tH(p-vec2(e,0.),df)-tH(p+vec2(e,0.),df)  ,2.*e,tH(p-vec2(0.,e),df)-tH(p+vec2(0.,e),df)));
    vP=vec3(p.x,h,p.y);gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`;
  const tfs=COMMON+TERR+tf+`
  uniform sampler2D uT3,uOwn;uniform float uOwnOn;
  void main(){
    if(uHole.z>0.&&abs(vP.x-uHole.x)<uHole.z&&abs(vP.z-uHole.y)<uHole.z)discard;
    vec2 p=vP.xz;float h=vP.y;float dist=length(cameraPosition-vP);
    vec2 uv=p/uSize+.5;vec4 a=texture2D(uT1,uv),b=texture2D(uT2,uv);
    vec3 n=normalize(vN);
    float da=1.-smoothstep(300.,2500.,dist);vec2 q=p*.12;float w0=vn(q);
    n=normalize(n+vec3(-(vn(q+vec2(.5,0.))-w0),0.,-(vn(q+vec2(0.,.5))-w0))*1.2*da);
    float nv=noise(vec3(p*.0006,1.)),nf=noise(vec3(p*.04,2.)),nm=noise(vec3(p*.00006,7.))*.6+noise(vec3(p*.0003,8.))*.4;
    float wR=smoothstep(.15,.7,a.w+(nf-.5)*.5),wS=smoothstep(.15,.7,b.x+(nf-.5)*.5);
    vec3 c=Lc(.90,.82,.63);
    c=mix(c,Lc(.30,.45,.48),smoothstep(0.,60.,-h));
    vec3 gr=mix(Lc(.44,.66,.27),Lc(.25,.50,.22),.22+.30*smoothstep(.25,.75,nm));
    gr=mix(gr,Lc(.15,.33,.17),smoothstep(150.,900.,h+nv*600.));
    c=mix(c,gr,smoothstep(3.,25.+nv*60.,h));
    vec4 e3=texture2D(uT3,uv);float hg=smoothstep(3.,25.,h);
    c=mix(c,Lc(.10,.34,.12),smoothstep(.2,.6,e3.y)*hg);
    c=mix(c,mix(Lc(.72,.22,.05),Lc(.48,.10,.06),nf),smoothstep(.2,.6,e3.z)*hg);
    c=mix(c,Lc(.11,.29,.09),smoothstep(.2,.6,e3.w)*hg);
    c=mix(c,Lc(.66,.60,.28),smoothstep(.2,.6,b.z)*hg);
    c=mix(c,Lc(.90,.93,.96),smoothstep(.2,.6,e3.x)*smoothstep(0.,6.,h));
    c=mix(c,Lc(.93,.80,.50)*(.92+.16*nf),smoothstep(.1,.6,a.y)*smoothstep(2.,16.,h));
    c=mix(c,Lc(.50,.47,.43),max(max(1.-smoothstep(.66,.88,n.y),smoothstep(1900.,2900.,h+nv*500.)),wR*smoothstep(20.,200.,h)));
    c=mix(c,Lc(.95,.96,.98),max(smoothstep(3300.,4100.,h+nv*300.)*smoothstep(.45,.75,n.y),wS*smoothstep(.35,.7,n.y)));
    c=mix(c,mix(Lc(.16,.06,.05),Lc(.5,.12,.07),nf),smoothstep(.1,.5,a.z));
    c*=.86+.28*nf;c*=.8+.2*smoothstep(-1.,1.5,h);
    float lat=abs(p.y)/(uSize*.5),hg2=smoothstep(3.,20.,h);
    c=mix(c,c*vec3(1.35,1.05,.62)+vec3(.05,.03,0.),uHeat*hg2*(.35+.4*(1.-smoothstep(0.,.5,lat))));
    c=mix(c,c*vec3(2.1,.95,.35),uAut*hg2*.55*(1.-smoothstep(.55,.85,lat)));
    float snl=smoothstep(.22,.42,lat+h*.00012+(nf-.5)*.06);
    c=mix(c,Lc(.93,.95,.98),uSnow*snl*smoothstep(1.,6.,h)*smoothstep(.35,.8,n.y));
    if(uOwnOn>.5&&h>0.){
      vec2 q=((p/uSize+.5)*${G}.-${PAD}.)/512.;
      if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.){
        vec4 o=texture2D(uOwn,q);
        if(o.a>.5){
          vec2 fz=fract(q*64.);float w=.03,bd=0.,sz=1./64.;
          vec3 r1=texture2D(uOwn,q+vec2(sz,0.)).rgb,l1=texture2D(uOwn,q-vec2(sz,0.)).rgb,u1=texture2D(uOwn,q+vec2(0.,sz)).rgb,d1=texture2D(uOwn,q-vec2(0.,sz)).rgb;
          if(r1!=o.rgb)bd=max(bd,smoothstep(1.-w,1.,fz.x));
          if(l1!=o.rgb)bd=max(bd,1.-smoothstep(0.,w,fz.x));
          if(u1!=o.rgb)bd=max(bd,smoothstep(1.-w,1.,fz.y));
          if(d1!=o.rgb)bd=max(bd,1.-smoothstep(0.,w,fz.y));
          vec3 oc=pow(o.rgb,vec3(2.2));
          c=mix(c,oc*1.15,.9);c=mix(c,min(oc*1.5,vec3(1.0)),bd*.98);
        }
      }
    }
    float sh=1.;
    if(uSunDir.y>.02){float h0=hLow(p);float tt=150.*(.5+hash(vec3(gl_FragCoord.xy,3.)));
      for(int i=0;i<16;i++){sh=min(sh,clamp((h0+uSunDir.y*tt-hLow(p+uSunDir.xz*tt))/(tt*.05+40.),0.,1.));tt*=1.45;}}
    float nl=max(dot(n,uSunDir),0.)*sh;
    vec3 amb=mix(uHorizon*.5,uZenith,.5+.5*n.y)*(.4+.2*n.y);
    vec3 col=c*(uSunCol*nl*1.7+amb);
    col+=Lc(1.,.32,.04)*smoothstep(.55,.72,noise(vec3(p*.0008,uTime*.05)))*smoothstep(.3,.9,a.z)*1.4;
    vec3 d=normalize(vP-cameraPosition);
    col=mix(col,skyBase(normalize(vec3(d.x,0.,d.z))),1.-exp(-dist*uFog));
    gl_FragColor=vec4(col,1.);
    `+FIN+`}`;
  const tmats=CELLS.map(c=>new THREE.ShaderMaterial({uniforms:Object.assign({uCell:{value:c},uCen:{value:new THREE.Vector2()},uHole:{value:new THREE.Vector3()}},TU),vertexShader:tv,fragmentShader:tfs}));
  tmats.forEach((m,i)=>{const t=new THREE.Mesh(tg,m);t.frustumCulled=false;t.renderOrder=-10+i;scene.add(t);});

  /* vegetación cercana (se regenera alrededor de la cámara) */
  const ico=(r,x,y,z)=>{const g=new THREE.IcosahedronGeometry(r,0);g.translate(x,y,z);return g;};
  const trk=new THREE.CylinderGeometry(.35,.5,3.4,4,1,true);trk.translate(0,1.7,0);
  const round=merge([ico(2.8,0,5.2,0),trk]);
  const cone=(r,h,y)=>{const g=new THREE.ConeGeometry(r,h,5,1,true);g.translate(0,y,0);return g;};
  const pine=merge([cone(2.4,4,3),cone(1.8,3.4,5.2),cone(1.2,3,7)]);
  const curve=new THREE.CatmullRomCurve3([V(0,0,0),V(.4,2.2,.1),V(.9,4.4,.1),V(1.1,6.2,0)]);
  const fr=[];
  for(let i=0;i<9;i++){
    const g=new THREE.PlaneGeometry(1.1,4.4,1,4);g.translate(0,2.2,0);const q=g.attributes.position;
    for(let k=0;k<q.count;k++){const y=q.getY(k)/4.4,x=q.getX(k);q.setX(k,x*(1-y*.85));q.setZ(k,-y*y*2.4+Math.abs(x)*.45);}
    g.rotateX(-Math.PI/2);g.rotateX(.3+(i%3)*.12);g.rotateY(i*Math.PI*2/9+i*.37);g.translate(1.1,6.2,0);fr.push(g);
  }
  const lam=()=>new THREE.MeshLambertMaterial({color:0xffffff,flatShading:true,side:THREE.DoubleSide});
  const CAP=[40000,9000,7000];
  const mR=new THREE.InstancedMesh(round,lam(),CAP[0]),mP=new THREE.InstancedMesh(pine,lam(),CAP[1]);
  const mT=new THREE.InstancedMesh(new THREE.TubeGeometry(curve,5,.22,4,false),new THREE.MeshLambertMaterial({color:col(0x8a6a45)}),CAP[2]);
  const mL=new THREE.InstancedMesh(merge(fr),new THREE.MeshLambertMaterial({color:col(0x4aa23c),side:THREE.DoubleSide,flatShading:true}),CAP[2]);
  const trees=[mR,mP,mT,mL];
  mR.setColorAt(0,new THREE.Color());mP.setColorAt(0,new THREE.Color());
  trees.forEach(m=>{m.frustumCulled=false;m.count=0;scene.add(m);});
  const hsl=new THREE.Color();
  function put(m,i,x,y,z,r,s){dummy.position.set(x,y-.5,z);dummy.rotation.set(0,r,0);dummy.scale.set(s,s,s);dummy.updateMatrix();m.setMatrixAt(i,dummy.matrix);}
  let rc=[1e9,1e9];
  const hs2=(m,i,h,s2,l)=>{hsl.setHSL(h,s2,l);m.setColorAt(i,hsl);};
  function putS(m,i,x,y,z,r,sx,sy,sz){dummy.position.set(x,y-.3,z);dummy.rotation.set(0,r,0);dummy.scale.set(sx,sy,sz);dummy.updateMatrix();m.setMatrixAt(i,dummy.matrix);}
  function regen(cx,cz){
    const R=4800,cs=62,SDF=[1.35,1.1,1,.9][seasonIndex];let nr=0,np=0,nm=0;
    for(let gx=Math.floor((cx-R)/cs);gx<=Math.floor((cx+R)/cs);gx++)for(let gz=Math.floor((cz-R)/cs);gz<=Math.floor((cz+R)/cs);gz++){
      const x=(gx+h2(gx*7+1,gz))*cs,z=(gz+h2(gx,gz*13+5))*cs,d=Math.hypot(x-cx,z-cz);
      if(d>R)continue;
      // Despejar la huella urbana: no colocar arboles dentro de los barrios y avenidas.
      let urban=false;
      for(const C of CITY){if(Math.hypot(x-C.x,z-C.z)<C.R*2.35){urban=true;break;}}
      if(urban)continue;
      const ld=bl(pS,x,z)*.5-32;if(ld<.15)continue;
      const v=h2(gx*3+9,gz*5+2),v2=h2(gx*11+3,gz*7+8),fs=1-sm(.7*R,R,d),dd=bl(pD,x,z);
      const y=tH(x,z,1);if(y<1.5||y>2600)continue;
      if(y<9){if(v>.45||nm>=CAP[2]||dd>120||bl(pR,x,z)>60||bl(pT,x,z)>60)continue;const s=(1.5+v*1.9)*fs;put(mT,nm,x,y,z,v*40,s);put(mL,nm,x,y,z,v*40,s);nm++;continue;}
      if(bl(pR,x,z)>60||bl(pK,x,z)>150||bl(pN,x,z)>90)continue;
      const tb=bl(pTB,x,z)/255,tp=bl(pTP,x,z)/255,tj=bl(pTJ,x,z)/255,tm=bl(pTM,x,z)/255,td=bl(pTD,x,z)/255,ts=bl(pTS,x,z)/255;
      const tu=bl(pT,x,z)/255,ju=bl(pJ,x,z)/255,ma=bl(pM,x,z)/255,sv=bl(pV,x,z)/255,sw=bl(pW,x,z)/255,de=dd/255;
      const wB=tb+.12,wP=tp+tu*.8+sm(700,1500,y)*.8,wJ=tj+ju*.9,wM=tm+ma*1.1,wD=td+sv*.7+de*.25,wS=ts+sw*.8,W=wB+wP+wJ+wM+wD+wS;
      const jungleBoost=Math.max(tj,ju)*1.45;const dens=Math.max(tb,tp,tj,tm,td,ts,jungleBoost)*1.05+Math.max(tu*.5,ju*.85,ma*.8,sv*.3,sw*1.2)+.12;
      if(fbm(x*.0009,z*.0009,3)<.3&&dens<.7)continue;if(v>Math.min(.95,(.25+dens*.9)*SDF))continue;
      const sl=Math.hypot(tH(x+20,z,1)-tH(x-20,z,1),tH(x,z+20,1)-tH(x,z-20,1))/40;if(sl>.8)continue;
      const q=v2*W;
      if(q<wB){if(nr>=CAP[0])continue;put(mR,nr,x,y,z,v*40,(2.4+v*1.6)*fs);hs2(mR,nr++,.24+v*.07,.5,.16+v*.07);}
      else if(q<wB+wP){if(np>=CAP[1]||(tu>.4&&v>.7))continue;put(mP,np,x,y,z,v*40,(1.8+v*1.4)*fs);hs2(mP,np++,tu>.4?.42+v*.04:.36+v*.05,tu>.4?.3:.45,tu>.4?.14+v*.1:.09+v*.06);}
      else if(q<wB+wP+wJ){if(nr>=CAP[0])continue;put(mR,nr,x,y,z,v*40,(3.4+v*2)*fs);hs2(mR,nr++,.34+v*.04,.6,.10+v*.06);}
      else if(q<wB+wP+wJ+wM){if(nr>=CAP[0])continue;put(mR,nr,x,y,z,v*40,(2.6+v*1.8)*fs);hs2(mR,nr++,.01+v*.06,.8,.28+v*.1);}
      else if(q<wB+wP+wJ+wM+wD){if(de>.35){if(nm>=CAP[2])continue;const s=(1.8+v*1.6)*fs;put(mT,nm,x,y,z,v*40,s);put(mL,nm,x,y,z,v*40,s);nm++;}else{if(nr>=CAP[0])continue;const s=(2.6+v*1.4)*fs;putS(mR,nr,x,y,z,v*40,s*1.5,s*.7,s*1.5);hs2(mR,nr++,.15,.5,.26+v*.06);}}
      else{if(nr>=CAP[0])continue;put(mR,nr,x,y,z,v*40,(2+v)*fs);hs2(mR,nr++,.22,.4,.1+v*.05);}
    }
    {const R2=2600,c2=17,nc=CITY.filter(C=>Math.hypot(C.x-cx,C.z-cz)<R2+C.R*2.4+2000);
    for(let gx=Math.floor((cx-R2)/c2);gx<=Math.floor((cx+R2)/c2);gx++)for(let gz=Math.floor((cz-R2)/c2);gz<=Math.floor((cz+R2)/c2);gz++){
      const x=(gx+h2(gx*5+3,gz))*c2,z=(gz+h2(gx,gz*11+7))*c2,dc=Math.hypot(x-cx,z-cz);if(dc>R2)continue;
      if(Math.max(bl(pW,x,z),bl(pJ,x,z)*.9)/255<.3)continue;
      const v=h2(gx*3+1,gz*5+4);if(v>.8*SDF)continue;
      let u2=false;for(const C of nc)if(Math.hypot(x-C.x,z-C.z)<C.R*2.35){u2=true;break;}if(u2)continue;
      const y=tH(x,z,1);if(y<3||y>1600)continue;const fs=1-sm(.7*R2,R2,dc),v2=h2(gx*13+5,gz*3+9);
      if(v2<.28){if(nm>=CAP[2])continue;const s=(2.2+v*2)*fs;put(mT,nm,x,y,z,v*40,s);put(mL,nm,x,y,z,v*40,s);nm++;}
      else{if(nr>=CAP[0])continue;const s=(3.4+v2*4.2)*fs;if(v2>.85)putS(mR,nr,x,y,z,v*40,s*1.3,s*.55,s*1.3);else put(mR,nr,x,y,z,v*40,s);hs2(mR,nr++,.30+v*.07,.62,.09+v2*.08);}
    }}
    mR.count=nr;mP.count=np;mT.count=mL.count=nm;
    trees.forEach(m=>{m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true;});
    try{regenB(cx,cz);}catch(e){console.error(e);w7err(e);try{clearNear();}catch(_){}}rc=[cx,cz];
  }

  /* ciudades: cada edificio guardado es un barrio; salones, templos, bibliotecas, mercados... tienen modelo propio */
  const t2w=(tx,ty)=>[((tx+.5+PAD)/G-.5)*SIZE,((511-ty+.5+PAD)/G-.5)*SIZE];
  const white=new THREE.Color(1,1,1);
  const KC=META.K.map(k=>new THREE.Color(k[1]/255,k[2]/255,k[3]/255).convertSRGBToLinear());
  const TC=KC.map(c=>new THREE.Color(1,1,1).lerp(c,.4)),tmpc=new THREE.Color();
  const WALL=['#d9c59a','#a9d48a','#9a9aa2','#6a4a36','#cfae8a'].map(col),PVC=col('#58534d');
  const BL=[],BT=new Map(),hasB=new Set();
  for(let i=0;i<META.B.length;i+=6){BL.push(META.B.slice(i,i+6));hasB.add(META.B[i+5]);}
  META.C.forEach((c,i)=>{if(!hasB.has(i))BL.push([c[1],c[2],0,0,c[3]+1,i]);});
  BL.forEach((b,i)=>{const key=b[0]+','+b[1];let a=BT.get(key);if(!a){a=[];BT.set(key,a);}a.push(i);});
  const lamV=()=>new THREE.MeshLambertMaterial({vertexColors:true,flatShading:true});
  const gBox=(w,h,d,x,y,z)=>{const g=new THREE.BoxGeometry(w,h,d);g.translate(x,y,z);return g;};
  const gCyl=(r1,r2,h,x,y,z,n)=>{const g=new THREE.CylinderGeometry(r1,r2,h,n||8);g.translate(x,y,z);return g;};
  const gCone=(r,h,x,y,z,n)=>{const g=new THREE.ConeGeometry(r,h,n||8);g.translate(x,y,z);return g;};
  const KIT={
   10:mergeC([[gBox(1.7,1,1.7,0,.5,0),'#b9b3a6'],[gCyl(.24,.28,1.5,.85,.75,.85),'#a39c8f'],[gCyl(.24,.28,1.5,-.85,.75,.85),'#a39c8f'],[gCyl(.24,.28,1.5,.85,.75,-.85),'#a39c8f'],[gCyl(.24,.28,1.5,-.85,.75,-.85),'#a39c8f'],
     [gCone(.34,.55,.85,1.78,.85),'#b8372c'],[gCone(.34,.55,-.85,1.78,.85),'#b8372c'],[gCone(.34,.55,.85,1.78,-.85),'#b8372c'],[gCone(.34,.55,-.85,1.78,-.85),'#b8372c'],[gBox(.9,.9,.9,0,1.45,0),'#cfc8ba'],[gCone(.7,.8,0,2.3,0,4),'#b8372c']]),
   11:mergeC([[gBox(1.3,.4,1.3,0,.2,0),'#ddd6c6'],[gBox(.8,1.1,.8,0,.95,0),'#efe9da'],[gCone(.55,1.7,0,2.35,0,6),'#d9b25a']]),
   12:mergeC([[gBox(1.5,.8,1,0,.4,0),'#8a5a3a'],[gCone(1.05,.6,0,1.1,0,4),'#3a5a8a'],[gCyl(.07,.07,.8,-.6,.4,.55),'#eee8da'],[gCyl(.07,.07,.8,.6,.4,.55),'#eee8da']]),
   13:mergeC([[gBox(1.8,.08,1.8,0,.04,0),'#7a6a50'],[gBox(.4,.5,.4,-.5,.3,-.5),'#8a6a40'],[gBox(.6,.06,.6,-.5,.58,-.5),'#c0392b'],[gBox(.4,.5,.4,.5,.3,-.5),'#8a6a40'],[gBox(.6,.06,.6,.5,.58,-.5),'#f0e0b0'],[gBox(.4,.5,.4,-.5,.3,.5),'#8a6a40'],[gBox(.6,.06,.6,-.5,.58,.5),'#f0e0b0'],[gBox(.4,.5,.4,.5,.3,.5),'#8a6a40'],[gBox(.6,.06,.6,.5,.58,.5),'#c0392b']]),
   14:mergeC([[gBox(2,.6,.8,0,.3,0),'#77706a'],[gBox(2.1,.12,.9,0,.66,0),'#4a3a30'],[gCyl(.03,.03,1.3,.9,1.2,0,4),'#5a4a3a'],[gBox(.4,.25,.02,1.1,1.65,0),'#b8372c']]),
   15:mergeC([[gCyl(.3,.38,2.2,0,1.1,0),'#9a948a'],[gCone(.46,.6,0,2.5,0),'#7a3a2a']]),
   16:mergeC([[gCyl(.25,.38,1.4,0,.7,0),'#e0d4b8'],[gCone(.42,.4,0,1.6,0),'#6a4a30'],[gBox(.1,1.6,.03,0,1.4,.42),'#f2ede0'],[gBox(1.6,.1,.03,0,1.4,.42),'#f2ede0']]),
   17:mergeC([[gBox(2.2,.08,.8,0,.3,0),'#7a5a3a'],[gCyl(.05,.05,.7,-1,.15,-.3,5),'#5a3a22'],[gCyl(.05,.05,.7,1,.15,-.3,5),'#5a3a22'],[gCyl(.05,.05,.7,-1,.15,.3,5),'#5a3a22'],[gCyl(.05,.05,.7,1,.15,.3,5),'#5a3a22'],[gBox(.9,.15,.3,.2,.2,.8),'#8a4a2a']]),
   18:mergeC([[gBox(1,.5,.8,0,.25,0),'#6a645c'],[gBox(.35,.4,.1,0,.2,.42),'#1a1612'],[gCone(.5,.5,.8,.25,.2,6),'#5a554e']])};
  const SZ={10:150,11:95,12:85,13:105,14:95,15:55,16:60,17:85,18:70},LM={};
  for(const k in KIT)LM[k]=new THREE.InstancedMesh(KIT[k],lamV(),300);
  /* ===== ciudades gigantes: extensión propia, barrios, rascacielos y edificios singulares ===== */
  const CELL=500,CITY=META.C.map((c,i)=>{const w=t2w(c[1],c[2]);return{i,x:w[0],z:w[1],k:c[3]+1,pop:c[4],R:Math.min(20000,2500+230*Math.sqrt(c[4]+20)),ang:h2(i*13+1,5)*Math.PI,race:0,c0:0,c1:0};});
  /* tamaño de ciudad según la población del Excel (World of Souls) */
  const POPX=[93612528594, 416065458385, 15308815766, 54372690480, 19092028858, 51909202886, 106721801865, 9502023579, 76720042231, 51381312687, 58155903572, 19883864156, 27978180538, 52525074784, 44254795003, 28418089038, 80855182122, 44254795003, 58859757171, 88949498504, 56220306176, 32553228928, 36072496921, 98803448883, 53756818582, 30089741334, 56748196375, 20675699455, 48038008094, 27098363540, 6246700686, 22611296850, 91325004399, 51557276087, 16012669365, 41263417209, 30793594932, 58859757171, 35632588422, 8974133380, 27186345240, 45222593701, 58595812071, 73200774239, 87893718107, 15220834067, 26922400141, 203149744853, 10821749076, 48038008094, 25250747844, 31673411930, 8710188281, 15132852367, 23843040648, 84110505015, 82526834418, 12757346472, 30265704733, 14516980468, 6070737287, 38096076016, 14341017068, 15044870667, 104786204469, 13197254971, 8094316382, 22435333451, 22171388351, 6686609185, 12141474573, 34840753123, 26834418441, 12317437973, 18300193560, 9062115080, 118687313039, 49269751892, 11437620975, 15396797466, 37656167517, 17156431462, 9677986979, 12845328172, 20323772655, 63874714059, 10733767376, 8182298082, 6510645786, 5630828788, 9150096780, 32905155728, 24722857646, 9062115080, 20235790956, 4926975189];CITY.forEach(C=>{const p=POPX[C.i];if(p){C.popX=p;C.R=2500+17500*Math.sqrt(p/416065458385);}});
  {const rc2=CITY.map(()=>[0,0,0,0,0]);for(let i=0;i<META.B.length;i+=6)if(META.B[i+2]<4)rc2[META.B[i+5]][META.B[i+3]]++;CITY.forEach((C,i)=>{let b=0;for(let r=1;r<5;r++)if(rc2[i][r]>rc2[i][b])b=r;C.race=b;});}
  /* perfil urbano persistente: cada ciudad recibe una identidad propia a partir de país,
     capitalidad, población, relieve y proximidad al litoral */
  const NST={"Sacro Imperio De Bulgarvia": 1, "Republica de Mield": 5, "República de Aleim": 5, "Republica de Fishestain": 5, "Nuevo Reino de Bollemium": 1, "Republica de Begald": 1, "Republica de Nueva Crgara": 1, "Gran Imperio de Pysiland": 3, "Republica de Cildorph": 0, "Imperio Elfico de Adda": 3, "Republica de PortoRocoxo": 0, "Republica Orca Guerrera Te Nap": 3, "Reino de Koslethum": 1, "Reino de Uria": 1, "Republica de Atempia": 1, "Reino Artico de Rocaxenteel": 1, "Pueblo Libre de Flatuwe": 1, "RSRK de Holy Glarion": 0, "Nuevo Imperio de Pomerachau": 2, "Reino Unido de Myskia": 5, "Republica de Spears of Rim": 4, "Republica Minera de Epakor": 4, "Republica Minera de Spikgdor": 4, "Republica de Sona del Norte": 2, "Republica de Sona del Sur": 2, "Reino de Eosoton": 0, "Reino de Eurumi": 0, "Republica Unida de Szczeca": 2, "Republica Democratica de Avian": 0, "Reino de Hevidon": 1, "Republica de Brigtham": 1, "Republica Democratica de Range": 2, "Reino de Iovalarion": 1, "Reino Democrata de Great Bod": 5, "Imperio Ultramar Slontva": 5, "Imperio Ultramar de Alren": 0, "Imperio Ultramar de Slaterod": 5, "Imperio Democratico de Ko": 2, "Reino Interior de Montaedrales": 1, "Reino de Ioventia": 0, "Reino de Lax": 2, "Reino de Uvalia": 0, "Republica de Toredestael": 5, "Republica Isleña de Eumium": 0, "Republica Soberana de Deaworpe": 5, "Republica de Icastor": 1, "Republica Soberana de Slolga": 0, "Republica Kaeroista de Avinore": 2, "Pueblo indigena de Gug Gig": 3, "Pueblo Indigena de Chap Chad": 3, "Pueblo Indigena de Not-Menk": 3, "Pueblo Autonomo de Ofeas": 0, "Perfectura de Wand": 3, "Reino de Rogada": 0, "Santo Reino Democrata de Lorax": 0, "Republica Zoologa de Olavarría": 5, "Reino de Agutopoiraus": 3, "Republica Democratica de Dagaa": 5, "Republica Democratica de Bahi": 5};
  /* Estilos: 0 mediterráneo, 1 nórdico, 2 moderno, 3 oriental,
     4 industrial, 5 colonial/ultramarino, 6 medieval, 7 rural/agrario, 8 contemporáneo. */
  const normNation=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
  const NSTN=new Map(Object.entries(NST).map(([k,v])=>[normNation(k),v]));
  const ARCH_RULES=[
    [/epakor|spikgdor|rin|spears of rim/,4],
    [/bulgarvia|rocaxent|montaedrales|reino de uria|perfectura de wand|cildorph/,1],
    [/pysiland|szczeca|szesca|imperio elfico de adda|republica de adda/,2],
    [/slontva|alren|slaterod|eumium|imperio isle|ultramar|maritim|portuario/,5],
    [/medieval|reino antiguo|ducado/,6],
    [/oriental|orca guerrera|pueblo indigena|gug gig|chap chad|not menk/,3],
    [/agrar|agricol|rural|pueblo libre|pueblo autonomo|zoologa/,7],
    [/contemporaneo|tecnologico|alta tecnologia|futurista/,8]
  ];
  function nationalStyle(nation,C){
    const n=normNation(nation);
    for(const [rx,style] of ARCH_RULES)if(rx.test(n))return style;
    if(NSTN.has(n))return NSTN.get(n);
    if(/reino|ducado|santo reino/.test(n))return 6;
    if(/pueblo|aldea|comuna/.test(n))return 7;
    /* Sin historia documentada: inferencia prudente basada en geografía y relieve. */
    if(C.mountain)return 1;
    if(C.coastal)return 5;
    return 7;
  }
  const CAPCITY=new Set(META.K.map(k=>k[4]).filter(i=>i>=0));
  CITY.forEach(C=>{
    const nation=META.K[C.k-1]?.[0]||'';
    C.capital=CAPCITY.has(C.i);
    C.coastal=[[-2200,0],[2200,0],[0,-2200],[0,2200],[-1600,-1600],[1600,1600]]
      .some(([dx,dz])=>tH(C.x+dx,C.z+dz,0)<=0);
    C.mountain=tH(C.x,C.z,0)>1100;
    C.nsty=nationalStyle(nation,C);
    C.industrial=C.nsty===4||/minera|industrial|acero|metal|carb[oó]n/i.test(nation);
    /* Identidad geográfica urbana: las ciudades futuristas no comparten una misma silueta. */
    C.desert=bl(pD,C.x,C.z)>142;
    C.waterfront=[[-5200,0],[5200,0],[0,-5200],[0,5200],[-3600,-3600],[3600,3600],[-3600,3600],[3600,-3600]]
      .some(([dx,dz])=>tH(C.x+dx,C.z+dz,0)<=0);
    C.lakeside=C.waterfront&&!C.coastal;
    C.geoType=C.mountain?'highland':C.desert?'desert':C.lakeside?'lake':C.coastal?'coastal':C.industrial?'industrial':'inland';
    C.arch=(C.k*7+C.race*3+(C.capital?2:0)+(C.coastal?1:0))%9;
    C.scale=Math.min(1.65,.72+Math.sqrt(C.pop+20)/85+(C.capital?.28:0));
    const nationalFlag=META.K[C.k-1]||META.K[0];
    const flagTone=new THREE.Color(nationalFlag[1]/255,nationalFlag[2]/255,nationalFlag[3]/255).convertSRGBToLinear();
    const flagAccent=flagTone.clone().lerp(new THREE.Color(0xffffff),.34);
    C.flagColor='#'+flagTone.clone().convertLinearToSRGB().getHexString();
    C.neon=col('#'+flagAccent.clone().convertLinearToSRGB().getHexString());
    C.neo2=col('#'+flagTone.clone().lerp(new THREE.Color(0xffffff),.58).convertLinearToSRGB().getHexString());
    C.baseColor=col('#'+flagTone.clone().lerp(new THREE.Color(0xffffff),.72).convertLinearToSRGB().getHexString());
  });
  const CVH=[1,.7,1.45,.85,.9,.8,1.12,.48,1.55],CSK=[.04,.1,.01,.06,.05,.08,.07,.03,.01],CV=(C,f)=>CVH[C.nsty]*(.7+.6*h2(C.i,17))*(C.industrial?.75:1)*((f>.7&&C.nsty===1)?.6:1);
  const CX=[],CZ=[],CY=[],CH=[],CC=[];
  CITY.forEach(C=>{
    const ca=Math.cos(C.ang),sa=Math.sin(C.ang),n=Math.ceil(C.R*1.2/CELL);C.c0=CX.length;
    for(const lim of [.2,.5,9]){
      CX.length=CY.length=CZ.length=CH.length=CC.length=C.c0;
      for(let a=-n;a<=n;a++)for(let b=-n;b<=n;b++){
        const lx=a*CELL,lz=b*CELL,d=Math.hypot(lx,lz),edge=C.R*(.65+.55*(h2(a+C.i*977,b*3+1)*.5+h2((a>>1)+C.i*31,(b>>1)+7)*.5));
        if(d>edge)continue;
        const x=C.x+lx*ca+lz*sa,z=C.z-lx*sa+lz*ca,y=tH(x,z,0);if(y<2)continue;
        if(lim<9&&Math.hypot(tH(x+250,z,0)-y,tH(x,z+250,0)-y)/250>lim)continue;
        const f=1-d/C.R,r=h2(a*5+C.i,b*7+3);
        CX.push(x);CZ.push(z);CY.push(y+8);CH.push(16+560*Math.pow(f,2.6)*(.35+.9*r)*(.55+Math.min(1,C.pop/1200)*.9));CC.push(C.i);
      }
      if(CX.length-C.c0>=10||lim===9)break;
    }
    C.c1=CX.length;
  });
  const NC=CX.length,PLZ=new Uint8Array(NC);
  {const FD=8,DP=10,sl=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),new THREE.MeshStandardMaterial({color:0x9b9a95,roughness:.96}),NC),m4=new THREE.Matrix4(),qq=new THREE.Quaternion(),vp=new THREE.Vector3(),vs=new THREE.Vector3(),Yax=new THREE.Vector3(0,1,0);
    for(let j=0;j<NC;j++){qq.setFromAxisAngle(Yax,CITY[CC[j]].ang);vp.set(CX[j],CY[j]-(FD+DP)/2,CZ[j]);vs.set(CELL*1.04,FD+DP,CELL*1.04);m4.compose(vp,qq,vs);sl.setMatrixAt(j,m4);}
    sl.instanceMatrix.needsUpdate=true;sl.frustumCulled=false;scene.add(sl);}
  const KW=KC.map(c=>new THREE.Color(1,1,1).lerp(c,.5));
  const SWf=['#f0e4c8','#9c5a3c','#c9ccd2','#b8473a','#8d8a85','#efe6d2','#a9a59b','#b99a70','#cbd4dc'].map(col),aSt=new Float32Array(NC);
  const mTW=new THREE.InstancedMesh(mergeC([[gBox(1,1,1,0,.5,0),'#e8e2d6']]),lamV(),NC);
  mTW.geometry.setAttribute('aSt',new THREE.InstancedBufferAttribute(aSt,1));
  mTW.material.onBeforeCompile=sh=>{sh.uniforms.uNight=U.uNight;
   sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nattribute float aSt;varying float vSt;varying vec3 vLP;varying vec3 vLN;').replace('#include <begin_vertex>','#include <begin_vertex>\nvSt=aSt;vLP=position*vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));vLN=normal;');
   sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nuniform float uNight;varying float vSt;varying vec3 vLP;varying vec3 vLN;float hh(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}').replace('#include <color_fragment>','#include <color_fragment>\nfloat WM=0.,WL=0.,kf=0.;if(abs(vLN.y)<.5){float u=abs(vLN.x)>.5?vLP.z:vLP.x;float cw=vSt<.5?4.2:vSt<1.5?5.5:vSt<2.5?3.2:vSt<3.5?3.6:vSt<4.5?6.5:vSt<5.5?4.8:vSt<6.5?5.8:vSt<7.5?4.4:3.1;vec2 cl=vec2(u/cw,vLP.y/3.8),id=floor(cl),f=fract(cl);float fw=fwidth(cl.x)+fwidth(cl.y);kf=1.-smoothstep(.25,.7,fw);float x0=vSt<2.5&&vSt>1.5?.03:.2,y0=vSt>3.5&&vSt<4.5?.62:.22;WM=step(x0,f.x)*step(f.x,1.-x0)*step(y0,f.y)*step(f.y,.8)*kf;WL=step(.55,hh(id));vec2 c2=vec2(u/31.,vLP.y/19.),f2=fract(c2);float k2=1.-smoothstep(.04,.12,fwidth(c2.x)+fwidth(c2.y));diffuseColor.rgb*=1.-k2*(.22*step(.9,f2.y)+.15*step(.94,f2.x));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.13,.2,.3),WM*.75);}').replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=vec3(1.,.8,.45)*WM*WL*uNight*.7;');};
  const slG=new THREE.BoxGeometry(1,1,1);slG.translate(0,.5,0);
  const mSL=new THREE.InstancedMesh(slG,lam(),NC);
  function farSet(j,on,factor=1){const w=CELL*.62,h=CH[j]+40;dummy.position.set(CX[j],CY[j]+.5-40,CZ[j]);dummy.rotation.set(0,CITY[CC[j]].ang,0);if(on)dummy.scale.set(w*factor,h*factor,w*factor);else dummy.scale.set(0,0,0);dummy.updateMatrix();mTW.setMatrixAt(j,dummy.matrix);}
  /* edificios singulares (salones, templos, bibliotecas...) en su ciudad, ocupando una manzana propia */
  const FAR=new THREE.Group();scene.add(FAR);
  const lmN={};for(const k in LM)lmN[k]=0;
  for(let i=0;i<META.B.length;i+=6){const cls=META.B[i+2];if(cls<10||!LM[cls]||lmN[cls]>=300)continue;const C=CITY[META.B[i+5]];
    const w=t2w(META.B[i],META.B[i+1]);let best=-1,bd=1e18;
    for(let j=C.c0;j<C.c1;j++){if(PLZ[j])continue;const d=Math.hypot(CX[j]-w[0],CZ[j]-w[1])+h2(j,i)*900;if(d<bd){bd=d;best=j;}}
    if(best<0)continue;PLZ[best]=1;const L=LM[cls];put(L,lmN[cls],CX[best],CY[best]+.5,CZ[best],C.ang,SZ[cls]*3);L.setColorAt(lmN[cls]++,C.k?TC[C.k-1]:white);}
  const SLC=col('#4a4640');
  for(let j=0;j<NC;j++){const C=CITY[CC[j]];dummy.position.set(CX[j],CY[j]+.5-70,CZ[j]);dummy.rotation.set(0,C.ang,0);dummy.scale.set(CELL*1.01,70,CELL*1.01);dummy.updateMatrix();mSL.setMatrixAt(j,dummy.matrix);mSL.setColorAt(j,SLC);
    farSet(j,!PLZ[j]);const s0=8;aSt[j]=s0;tmpc.copy(C.baseColor).lerp(C.neon,.06).multiplyScalar(.88+.22*h2(j,5));mTW.setColorAt(j,tmpc);}
  mTW.geometry.attributes.aSt.needsUpdate=true;
  const FLP=new Float32Array(NC*3);let nfl=0;
  for(let j=0;j<NC;j++){if(PLZ[j])continue;const r=h2(j,41);if(CH[j]<40&&r>.45)continue;const C=CITY[CC[j]],lx=CELL*.32;FLP[nfl*3]=CX[j]+lx*Math.cos(C.ang);FLP[nfl*3+1]=CY[j]+CH[j]*(.3+.6*r);FLP[nfl*3+2]=CZ[j]-lx*Math.sin(C.ang);nfl++;}
  const fg=new THREE.BufferGeometry();fg.setAttribute('position',new THREE.BufferAttribute(FLP,3));fg.setDrawRange(0,nfl);
  const fpts=new THREE.Points(fg,new THREE.PointsMaterial({color:0xffd28a,size:150,sizeAttenuation:true,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));
  fpts.frustumCulled=false;fpts.visible=false;
  [mSL,mTW,...Object.values(LM),fpts].forEach(m=>{m.frustumCulled=false;FAR.add(m);if(m.isMesh){m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true;}});
  for(const k in LM)LM[k].count=lmN[k];mSL.count=mTW.count=NC;
  /* detalle cercano: calles, edificios y ventanas iluminadas */
  const DC=22000,dwG=new THREE.BoxGeometry(1,1,1);dwG.translate(0,.5,0);
  /* fachadas procedurales: ventanas individuales con cristal, cornisas y luz interior nocturna */
  const winMat=(sty)=>{const m=lam();m.onBeforeCompile=sh=>{sh.uniforms.uNight=U.uNight;
   sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vLP;varying vec3 vLN;varying float vSd;').replace('#include <begin_vertex>','#include <begin_vertex>\nvLP=position*vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));vLN=normal;vSd=fract(sin(dot(instanceMatrix[3].xz,vec2(12.9898,78.233)))*43758.5453);');
   sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nconst float ST='+(sty|0)+'.;uniform float uNight;varying vec3 vLP;varying vec3 vLN;varying float vSd;float hh(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}').replace('#include <color_fragment>','#include <color_fragment>\nfloat WM=0.,WL=0.;if(abs(vLN.y)<.5){float u=abs(vLN.x)>.5?vLP.z:vLP.x;float cw=ST<.5?4.2:ST<1.5?5.5:ST<2.5?3.2:ST<3.5?3.6:ST<4.5?6.5:4.8;float ch=(ST>3.5&&ST<4.5)?5.2:3.8;vec2 cl=vec2(u/cw,vLP.y/ch),id=floor(cl),f=fract(cl);float x0=.2,x1=.8,y0=.22,y1=.78;if(ST<.5){x0=.32;x1=.68;y0=.18;y1=.86;}else if(ST<1.5){x0=.3;x1=.7;y0=.3;y1=.68;}else if(ST<2.5){x0=.03;x1=.97;y0=.12;y1=.82;}else if(ST<3.5){x0=.15;x1=.85;y0=.2;y1=.8;}else if(ST<4.5){x0=.1;x1=.9;y0=.62;y1=.92;}else{x0=.3;x1=.7;y0=.1;y1=.9;}WM=step(x0,f.x)*step(f.x,x1)*step(y0,f.y)*step(f.y,y1);if(ST>2.5&&ST<3.5)WM*=step(.05,abs(f.x-.5))*step(.05,abs(f.y-.5));WL=step(.55,hh(id+vSd*57.));vec3 gl=mix(vec3(.10,.15,.22),vec3(.55,.68,.82),.35*hh(id+3.));if(ST>1.5&&ST<2.5)gl=mix(vec3(.10,.22,.34),vec3(.5,.74,.88),.5*hh(id+3.));vec3 wl=diffuseColor.rgb*(.9+.15*hh(id));if(ST<.5){float sh=(step(x0-.14,f.x)*step(f.x,x0)+step(x1,f.x)*step(f.x,x1+.14))*step(y0,f.y)*step(f.y,y1);wl=mix(wl,vec3(.18,.4,.26),sh*.85);}if(ST>.5&&ST<1.5){float fr=step(x0-.06,f.x)*step(f.x,x1+.06)*step(y0-.06,f.y)*step(f.y,y1+.06)*(1.-WM);wl=mix(wl,vec3(.94,.93,.9),fr);wl*=1.-.12*step(.8,fract(vLP.y/.6));}if(ST>3.5&&ST<4.5){wl*=1.-.2*(step(.94,f.x)+step(.94,f.y));}if(ST>4.5)wl=mix(wl,vec3(.95,.93,.88),step(f.x,.08)*.8);wl*=1.-.25*step(.9,f.y)*(1.-WM);diffuseColor.rgb=mix(wl,gl,WM);}').replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=vec3(1.,.8,.45)*WM*WL*uNight*.9;');};return m;};
  const drG=new THREE.ConeGeometry(.72,1,4);drG.rotateY(Math.PI/4);drG.translate(0,.5,0);
  const MWS=[0,1,2,3,4,5,6,7,8].map(s=>new THREE.InstancedMesh(dwG,winMat(s),DC)),mDW=MWS[0],mDR=new THREE.InstancedMesh(drG,lam(),DC),mDT=new THREE.InstancedMesh(dwG,winMat(),DC*2),mDS=new THREE.InstancedMesh(dwG,lam(),DC*2),mDC=new THREE.InstancedMesh(drG,lam(),DC);
  const mDX=new THREE.InstancedMesh(dwG,lam(),90000);
  /* Capa LED separada: no compite con la capacidad de cornisas y detalles clásicos. */
  const mNEON=new THREE.InstancedMesh(dwG,new THREE.MeshLambertMaterial({color:0xffffff,emissive:0x26394d,emissiveIntensity:.72}),22000);
  const urbanDetailMeshes=[...MWS,mDR,mDT,mDS,mDC,mDX,mNEON];
   urbanDetailMeshes.forEach(m=>{m.frustumCulled=false;m.count=0;m.setColorAt(0,white);scene.add(m);});
  /* identidad visual: base futurista común; la geografía, el país y la ciudad definen paleta y silueta */
  const SW=['#f0e4c8','#9c5a3c','#c9ccd2','#b8473a','#8d8a85','#efe6d2','#a9a59b','#b99a70','#cbd4dc'].map(col),SR=['#b5532f','#3b4a5a','#555a62','#6a2a22','#5a5753','#a8472c','#45484d','#76543a','#343b48'].map(col),RHF=[.3,.75,.05,.3,.05,.45,.65,.42,.08],AWN=['#b3382c','#2e6db4','#d4a017','#3a8a4a'].map(col),cDk=col('#2b2b2f'),cLt=col('#e6dfd0'),cBr=col('#7a4a3a'),cMt=col('#6d7480');
  /* vida urbana: coches circulando por carriles y peatones por las aceras */
  const mCar=new THREE.InstancedMesh(mergeC([[gBox(4.4,.5,1.9,0,.5,0),'#222222'],[gBox(4.4,.9,1.9,0,1.05,0),'#ffffff'],[gBox(2.3,.8,1.7,-.2,1.9,0),'#8a98a8']]),lamV(),900);
  const mPed=new THREE.InstancedMesh(mergeC([[gBox(.5,.9,.4,0,.45,0),'#2a2a35'],[gBox(.55,.7,.4,0,1.25,0),'#ffffff'],[gBox(.3,.3,.3,0,1.75,0),'#d9b08c']]),lamV(),1200);
  const urbanTrafficMeshes=[mCar,mPed];
   urbanTrafficMeshes.forEach(m=>{m.frustumCulled=false;m.count=0;m.setColorAt(0,white);scene.add(m);});
  const cars=[],peds=[],hr0=v=>h2(v|0,17),PEDC=['#c0392b','#2e6db4','#d4a017','#3a8a4a','#7a4a9a','#e8e2d6'];
  function movers(nlist){cars.length=peds.length=0;
    for(const j of nlist)for(const q of [-25,225])for(let ax=0;ax<2;ax++){
      for(let k=0;k<2;k++){const r=hr0(j*9+q+ax*3+k*5);if(cars.length<900)cars.push({j,ax,q,ln:k?4.2:-4.2,s:(r-.5)*500,v:(k?-1:1)*(10+12*hr0(j+k*77+ax)),c:r});}
      for(let k=0;k<2;k++){const r=hr0(j*5+q+ax*11+k*13);if(peds.length<1200)peds.push({j,ax,q,ln:k?9.8:-9.8,s:(r-.5)*500,v:(r>.5?1:-1)*(1.1+.5*r),c:r});}}
    cars.forEach((o,i)=>{tmpc.setHSL(o.c,.45,.38+.25*hr0(i));mCar.setColorAt(i,tmpc);});peds.forEach((o,i)=>{tmpc.set(PEDC[(o.c*6)|0]);mPed.setColorAt(i,tmpc);});
    mCar.count=cars.length;mPed.count=peds.length;mCar.instanceColor.needsUpdate=mPed.instanceColor.needsUpdate=true;}
  function updMov(dt){
    const run=(L,m,h)=>{for(let i=0;i<L.length;i++){const o=L[i],C=CITY[CC[o.j]],ca=Math.cos(C.ang),sa=Math.sin(C.ang);o.s+=o.v*dt;if(o.s>250)o.s-=500;else if(o.s<-250)o.s+=500;
      const lx=o.ax?o.q+o.ln:o.s,lz=o.ax?o.s:o.q+o.ln;
      dummy.position.set(CX[o.j]+lx*ca+lz*sa,CY[o.j]+.5+h+(m===mPed?.5*Math.abs(Math.sin(o.s*1.6))*.2:0),CZ[o.j]-lx*sa+lz*ca);
      dummy.rotation.set(0,C.ang+o.ax*Math.PI/2+(o.v<0?Math.PI:0),0);dummy.scale.set(1,1,1);dummy.updateMatrix();m.setMatrixAt(i,dummy.matrix);}m.instanceMatrix.needsUpdate=true;};
    run(cars,mCar,.3);run(peds,mPed,.6);}
  const LP=new Float32Array(DC*3),lg=new THREE.BufferGeometry();lg.setAttribute('position',new THREE.BufferAttribute(LP,3));lg.setDrawRange(0,0);
  const pts=new THREE.Points(lg,new THREE.PointsMaterial({color:0xffc46b,size:6,sizeAttenuation:true,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));
  pts.frustumCulled=false;scene.add(pts);
  let nearList=[],nearMark=new Uint8Array(NC),urbanBuildToken=0;
  function clearNear(){urbanBuildToken++;if(!nearList.length)return;nearList.forEach(j=>farSet(j,!PLZ[j]));mTW.instanceMatrix.needsUpdate=true;nearList=[];nearMark=new Uint8Array(NC);mDR.count=mDT.count=mDS.count=mDC.count=mDX.count=mNEON.count=0;MWS.forEach(m=>m.count=0);lg.setDrawRange(0,0);rc=[1e9,1e9];}
  const nearBuildings=[];
  function regenB(cx,cz){
    const buildToken=++urbanBuildToken;
    nearBuildings.length=0;
    const RN=3400,nm2=new Uint8Array(NC),nlist=[];
    for(const C of CITY){if(Math.hypot(C.x-cx,C.z-cz)>C.R*1.4+RN)continue;
      for(let j=C.c0;j<C.c1;j++){if(PLZ[j]||Math.hypot(CX[j]-cx,CZ[j]-cz)>RN)continue;nm2[j]=1;nlist.push(j);}}
    nearList.forEach(j=>{if(!nm2[j])farSet(j,true);});
    nlist.forEach(j=>farSet(j,true)); // LOD lejano como respaldo hasta terminar cada bloque detallado
    nearMark=nm2;nearList=nlist;mTW.instanceMatrix.needsUpdate=true;
    let nb=0,nl=0,nt=0,ns=0,nc=0,nx=0,nn=0;const nw=[0,0,0,0,0,0,0,0,0];
    const N=(x,y,z,rot,ox,oy,oz,sx,sy,sz,c)=>{if(nn>=21990)return;const cr=Math.cos(rot),sr=Math.sin(rot);putS(mNEON,nn,x+ox*cr+oz*sr,y+oy+.3,z-ox*sr+oz*cr,rot,sx,sy,sz);mNEON.setColorAt(nn++,c);};
    const X=(x,y,z,rot,ox,oy,oz,sx,sy,sz,c)=>{if(nx>=89990)return;const cr=Math.cos(rot),sr=Math.sin(rot);putS(mDX,nx,x+ox*cr+oz*sr,y+oy+.3,z-ox*sr+oz*cr,rot,sx,sy,sz);mDX.setColorAt(nx++,c);};
    mDR.count=mDT.count=mDS.count=mDC.count=mDX.count=mNEON.count=0;MWS.forEach(m=>m.count=0);lg.setDrawRange(0,0);
    /* Los lotes se construyen en tandas cortas para evitar bloquear el hilo principal. */
    let batchStart=0;
    function fadeFarBatch(ids,token,step=0){
      if(token!==urbanBuildToken)return;
      const factor=Math.max(0,1-step/4);
      for(const j of ids)farSet(j,true,factor);
      mTW.instanceMatrix.needsUpdate=true;
      if(step<4)requestAnimationFrame(()=>fadeFarBatch(ids,token,step+1));
      else{for(const j of ids)farSet(j,false);mTW.instanceMatrix.needsUpdate=true;}
    }
    function buildUrbanBatch(){
      if(buildToken!==urbanBuildToken)return;
      const batchEnd=Math.min(batchStart+18,nlist.length);
      for(let ni=batchStart;ni<batchEnd;ni++){const j=nlist[ni];const C=CITY[CC[j]],Hc=CH[j],y=CY[j]+.5,ca=Math.cos(C.ang),sa=Math.sin(C.ang),kc=C.k?KC[C.k-1]:white;
      for(let a=0;a<10;a++){if(a%5===4)continue;for(let b=0;b<10;b++){if(b%5===4||nb>=DC)continue;
        const hr=h2(j*131+a*10+b,23),h3=h2(j*17+a,b*5+1);if(hr<.06)continue;
        const t=h2(j*7+a*31,b*13+5),lx=(a-4.5)*50+(h3-.5)*6,lz=(b-4.5)*50+(hr-.5)*6,x=CX[j]+lx*ca+lz*sa,z=CZ[j]-lx*sa+lz*ca;
        const radial=Math.hypot(lx,lz)/Math.max(C.R,1),sector=(Math.atan2(lz,lx)+Math.PI*2)%(Math.PI*2);
        const core=radial<.2,oldQuarter=radial>=.2&&radial<.38,industrial=C.industrial&&sector>Math.PI*.65&&sector<Math.PI*1.25;
        const district=industrial?4:core?(C.capital?0:1):oldQuarter?2:radial>.72?3:5;
        const sty0=C.nsty;
        /* Base cyberpunk universal: cada ciudad conserva una paleta y una silueta geográfica propias. */
        const sty=8;
        const w=(district===4?30:district===0?27:24)+h3*(district===0?19:14);
        const dep=(district===4?34:22)+hr*(district===0?15:12);
        let hl=Math.max(7,Hc*(.12+.85*t*t));
        hl*=district===0?(C.capital?1.95:1.5):district===1?1.2:district===4?.58:district===3?.68:1;
        if(sty===6)hl*=district===0?1.18:.92;       // medieval: compact, fortified cores
        if(sty===7)hl*=.48;                        // agrarian: low-rise settlement
        if(sty===8)hl*=district===0?1.65:1.18;    // contemporary: dense vertical core
        if(C.mountain)hl*=.78;
        const rot=C.ang+(hr>.93?.3:0),tall=hl>45;
        if(nearBuildings.length<1200)nearBuildings.push({x,y,z,w,dep,hl,rot,sty,district,city:C.i,name:META.C[C.i][0]});
        const mw=MWS[sty],iw=nw[sty]++;putS(mw,iw,x,y,z,rot,w,hl,dep);
        tmpc.copy(C.baseColor).lerp(C.neon,.035+.08*h3).lerp(kc,.12).multiplyScalar(.9+.18*t);
        if(tall)tmpc.lerp(col('#dce8f2'),.18);mw.setColorAt(iw,tmpc);
        const wt=w*.6,ht=hl*.26;
        /* zócalo de piedra: planta baja comercial más ancha y oscura */
        putS(mDT,nt,x,y,z,rot,w*1.1,Math.min(6,hl*.18),dep*1.1);tmpc.setRGB(.34+.1*hr,.32+.1*hr,.3+.08*hr);mDT.setColorAt(nt++,tmpc);
        if(tall){/* rascacielos escalonado: segundo cuerpo retranqueado + coronación */
          putS(mDT,nt,x,y+hl,z,rot,wt,ht,dep*.6);tmpc.copy(WALL[C.race]).lerp(kc,.5).multiplyScalar(.9+.25*t);mDT.setColorAt(nt++,tmpc);
          putS(mDR,nb,x,y+hl+ht,z,rot,wt,4+hl*.08,wt);tmpc.setRGB(.3,.32,.38);}
        else{/* tejado a cuatro aguas */
          putS(mDR,nb,x,y+hl,z,rot,w,w*RHF[sty],dep);tmpc.copy(SR[sty]).lerp(kc,.25).multiplyScalar(.75+.5*hr);}
        mDR.setColorAt(nb,tmpc);
        /* Siluetas nacionales: torres/castellanas, graneros y coronaciones contemporáneas. */
        if(sty===6&&district<=2){
          X(x,y,z,rot,-w*.34,hl+3,-dep*.34,Math.max(4,w*.22),7,Math.max(4,dep*.22),cMt);
          X(x,y,z,rot,w*.34,hl+3,dep*.34,Math.max(4,w*.22),7,Math.max(4,dep*.22),cMt);
        }else if(sty===7){
          X(x,y,z,rot,0,hl+2,0,w*.72,3,dep*.72,cBr);
        }else if(sty===8&&district<=1){
          X(x,y,z,rot,0,hl+4,0,w*.72,3,dep*.72,cLt);
          X(x,y,z,rot,0,hl+7,0,w*.42,2,dep*.42,cMt);
        }
        /* detalles: cornisas, balcones con barandilla, toldos, chimeneas, aleros, parapetos y azoteas */
        {const fl=Math.floor(hl/3.8);
         if(!tall){X(x,y,z,rot,0,hl-.9,0,w*1.05,.9,w*1.05,cLt);
          if(sty===2||sty===4){X(x,y,z,rot,0,hl,0,w*1.04,1.2,w*1.04,cDk);if(sty===4)X(x,y,z,rot,w*.2,hl+1.2,-w*.2,3.4,3.5,3.4,cMt);else X(x,y,z,rot,-w*.25,hl+1.2,w*.2,4,3,4,cLt);}
          if(sty===1||sty===5)X(x,y,z,rot,w*.25,hl+w*.15,w*.2,1.8,4.5,1.8,cBr);
          if(sty===3)X(x,y,z,rot,0,hl-.2,0,w*1.32,.5,w*1.32,SR[3]);
          if(sty===0||sty===5)X(x,y,z,rot,0,3.6,w*.5+1.2,w*.7,.3,2.4,AWN[(h3*4)|0]);}
         else{for(let f=11;f<fl&&f<36;f+=12)X(x,y,z,rot,0,3.8*f,0,w*1.03,.8,w*1.03,cLt);if(t>.8)X(x,y,z,rot,0,hl+ht+4+hl*.08,0,.5,hl*.1+6,.5,cDk);}
         if(sty!==4)for(let q=0,f=2;f<fl&&q<(sty===2?3:2);q++,f+=2){const fy=3.8*f;
          X(x,y,z,rot,0,fy,w*.5+1,w*.55,.35,2.2,cLt);X(x,y,z,rot,0,fy+.35,w*.5+2,w*.55,1,.15,cDk);
          if(sty===0||sty===5){X(x,y,z,rot,w*.5+1,fy,0,2.2,.35,w*.55,cLt);X(x,y,z,rot,w*.5+2,fy+.35,0,.15,1,w*.55,cDk);}}}
        /* fachada con profundidad: pilastras, zócalo comercial, accesos, marquesinas y coronación */
        const front=dep*.5+.28;
        if(hl>10){
          for(const side of [-1,1]){
            X(x,y,z,rot,side*(w*.5-.8),hl*.5,front,.65,Math.max(4,hl-.8),.55,cLt);
          }
          X(x,y,z,rot,0,1.75,front,Math.max(1.5,w*.13),3.2,.45,cDk);
          X(x,y,z,rot,0,3.65,front+.12,Math.max(3,w*.48),.35,.7,AWN[(h3*4)|0]);
          if(district===0||district===1||district===4){
            X(x,y,z,rot,0,5.0,front+.2,w*.72,.65,.45,cMt);
            X(x,y,z,rot,0,5.0,front+.46,w*.5,.12,.08,cLt);
          }
          if(district===0&&C.capital&&hr>.45){
            X(x,y,z,rot,0,hl+ht+7,0,2.2,14,2.2,kc);
            X(x,y,z,rot,0,hl+ht+15,0,5,.8,5,cLt);
          }
        }
        /* Lenguaje cyberpunk: bandas LED, anuncios, antenas y puentes elevados. */
        if(hr>.38&&hl>24){
          const ledY=Math.min(hl-2,Math.max(8,hl*(.28+.42*h3)));
          N(x,y,z,rot,0,ledY,front+.18,w*.82,.42,.24,C.neon);
          if(hr>.72)N(x,y,z,rot,0,ledY+1.1,front+.2,w*.46,.18,.18,C.neo2);
        }
        if(tall&&district<=1&&hr>.24){
          const crown=hl+ht+4;
          if(C.capital||h3>.62){
            X(x,y,z,rot,0,crown+hl*.12,0,Math.max(2,w*.12),Math.max(8,hl*.18),Math.max(2,w*.12),C.neon);
            N(x,y,z,rot,0,crown+hl*.22,0,w*.34,.55,w*.34,C.neo2);
          }
          if(C.geoType==='lake'||C.geoType==='coastal'){
            N(x,y,z,rot,w*.58,hl*.58,0,w*.52,1.1,2.2,C.neo2); // balcones-mirador hacia el agua
          }else if(C.geoType==='desert'){
            N(x,y,z,rot,0,hl+ht+2,0,w*1.28,.65,dep*1.18,C.neon); // marquesina solar
          }else if(C.geoType==='highland'){
            N(x,y,z,rot,0,hl*.72,0,w*1.18,.8,dep*1.18,C.neo2); // terrazas escalonadas
          }else if(C.geoType==='industrial'&&hr>.5){
            X(x,y,z,rot,w*.28,hl+ht+5,0,3,Math.max(8,hl*.16),3,cMt); // chimenea tecnológica
          }
        }
        if(C.capital&&district===0&&hr>.66&&hl>35){
          N(x,y,z,rot,0,hl+ht+10,0,w*.9,.8,dep*.9,C.neon);
        }
        if(district===4){
          for(let q=-1;q<=1;q++)X(x,y,z,rot,q*w*.27,hl+2,0,2.5,4,2.5,cMt);
        }else if(hr>.35){
          const roofY=hl+(tall?ht:0)+2;
          X(x,y,z,rot,-w*.22,roofY,0,3,3.5,3,cMt);
          X(x,y,z,rot,w*.2,roofY,0,2.2,2.4,2.2,cDk);
        }
        if(t>.3&&nl<DC){LP[nl*3]=x+Math.cos(rot)*(w*.5+.4);LP[nl*3+1]=y+hl*(.15+.75*hr);LP[nl*3+2]=z-Math.sin(rot)*(w*.5+.4);nl++;}
        nb++;}}
      /* red viaria: calzada, bordillos, línea central, farolas y arbolado en las calles de la manzana */
      if(ns<DC*2-120){const ry=y+.3,W=(lx,lz)=>[CX[j]+lx*ca+lz*sa,CZ[j]-lx*sa+lz*ca];
        for(const q of [-25,225])for(let ax=0;ax<2;ax++){const rr=C.ang+ax*Math.PI/2,P=ax?W(q,0):W(0,q);
          putS(mDS,ns,P[0],ry,P[1],rr,500,.3,14);tmpc.setRGB(.13,.13,.14);mDS.setColorAt(ns++,tmpc);
          putS(mDS,ns,P[0],ry+.35,P[1],rr,500,.1,.5);tmpc.setRGB(.8,.75,.5);mDS.setColorAt(ns++,tmpc);
          for(const sd of [-7.6,7.6]){const Q=ax?W(q+sd,0):W(0,q+sd);putS(mDS,ns,Q[0],ry+.3,Q[1],rr,500,.6,1.2);tmpc.setRGB(.5,.49,.46);mDS.setColorAt(ns++,tmpc);}
          for(let k=-200;k<=200;k+=100){const sd=((k/100+2)&1)?-10:10,L=ax?W(q+sd,k):W(k,q+sd),T=ax?W(q-sd,k+50):W(k+50,q-sd);
            putS(mDS,ns,L[0],ry+.3,L[1],0,.5,9,.5);tmpc.setRGB(.1,.1,.11);mDS.setColorAt(ns++,tmpc);
            if(nl<DC){LP[nl*3]=L[0];LP[nl*3+1]=ry+9.5;LP[nl*3+2]=L[1];nl++;}
            if(nc<DC){putS(mDS,ns,T[0],ry+.3,T[1],0,.7,3.5,.7);tmpc.setRGB(.33,.22,.13);mDS.setColorAt(ns++,tmpc);
              putS(mDC,nc,T[0],ry+3,T[1],0,6+2*hr0(k+j),9,6+2*hr0(k+j));tmpc.setRGB(.12+.1*hr0(j+k*3),.3+.2*hr0(k*7+j),.1);mDC.setColorAt(nc++,tmpc);}}}}}
      fadeFarBatch(nlist.slice(batchStart,batchEnd),buildToken);
      mDR.count=nb;MWS.forEach((m,i)=>m.count=nw[i]);mDT.count=nt;mDS.count=ns;mDC.count=nc;mDX.count=nx;mNEON.count=nn;
      [...MWS,mDR,mDT,mDS,mDC,mDX,mNEON].forEach(m=>{m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true;});
      lg.setDrawRange(0,nl);lg.attributes.position.needsUpdate=true;
      batchStart=batchEnd;
      if(batchStart<nlist.length){requestAnimationFrame(buildUrbanBatch);return;}
      finishUrbanBuild();
    }
    function finishUrbanBuild(){
      if(buildToken!==urbanBuildToken)return;
    /* mobiliario vial extra: luminarias altas y pasos peatonales en cruces */
    for(const j of nlist){
      if((j%3)!==0||nx>89500)continue;
      const C=CITY[CC[j]],ca=Math.cos(C.ang),sa=Math.sin(C.ang),ry=CY[j]+.8;
      const W=(lx,lz)=>[CX[j]+lx*ca+lz*sa,CZ[j]-lx*sa+lz*ca];
      for(const q of [-25,225])for(let ax=0;ax<2;ax++){
        const rr=C.ang+ax*Math.PI/2;
        for(const k of [-150,50,250]){
          const sd=k<0?-9:9,P=ax?W(q+sd,k):W(k,q+sd);
          X(P[0],ry,P[1],rr,0,4.4,0,.28,8.8,.28,cDk);
          X(P[0],ry,P[1],rr,0,9,0,2.4,.35,1.2,cLt);
        }
        for(let stripe=-3;stripe<=3;stripe++){
          const P=ax?W(q+stripe*2.1,0):W(0,q+stripe*2.1);
          X(P[0],ry+.18,P[1],rr,0,0,0,ax?10:.55,.08,ax?.55:10,cLt);
        }
      }
    }
    mDR.count=nb;MWS.forEach((m,i)=>m.count=nw[i]);mDT.count=nt;mDS.count=ns;mDC.count=nc;mDX.count=nx;movers(nlist);[...MWS,mDR,mDT,mDS,mDC,mDX].forEach(m=>{m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true;});
    lg.setDrawRange(0,nl);lg.attributes.position.needsUpdate=true;
    }
    buildUrbanBatch();
  }

  /* ===== interiores explorables: generacion procedural, pisos, habitaciones y colision ===== */
  const intBtn=document.getElementById('int'),intGroup=new THREE.Group();scene.add(intGroup);
  const intMat=(c,rough=0.85)=>new THREE.MeshStandardMaterial({color:c,roughness:rough});
  const im={floor:intMat('#8b7862'),wall:intMat('#d8d0c1'),trim:intMat('#655344'),glass:intMat('#63869a',.25),
    wood:intMat('#68462f'),metal:intMat('#414950'),fabric:intMat('#49677b'),light:intMat('#f7d99a')};
  let inside=false,insideBuilding=null,outsidePos=null,insideFloor=0;
  const interiorColliders=[];
  function ibox(x,y,z,w,h,d,mat,collide=true){
    const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);m.position.set(x,y,z);intGroup.add(m);
    if(collide)interiorColliders.push({x,z,w,d,y0:y-h/2,y1:y+h/2});return m;
  }
  function clearInterior(){while(intGroup.children.length){const o=intGroup.children.pop();if(o.geometry)o.geometry.dispose();}interiorColliders.length=0;}
  function makeInterior(B){
    clearInterior();insideBuilding=B;insideFloor=0;
    const W=Math.max(12,Math.min(25,B.w*.68)),D=Math.max(12,Math.min(25,B.dep*.68)),H=3.5,base=B.y+.25;
    const floors=Math.max(1,Math.min(5,Math.floor(B.hl/4.2)));
    const door=2.2,wall=.28;
    for(let f=0;f<floors;f++){
      const y=base+f*H;
      ibox(0,y-.12,0,W,.24,D,im.floor);
      // paredes perimetrales con abertura frontal de entrada
      ibox(-W/2+wall/2,y+H/2,0,wall,H,D,im.wall);
      ibox(W/2-wall/2,y+H/2,0,wall,H,D,im.wall);
      ibox(0,y+H/2,-D/2+wall/2,W,H,wall,im.wall);
      ibox(-(W/2-door/2),y+H/2,D/2-wall/2,W-door,H,wall,im.wall);
      ibox((W/2-door/2),y+H/2,D/2-wall/2,W-door,H,wall,im.wall);
      // divisiones interiores, pasillo central y marcos de puertas
      ibox(0,y+H/2,-D*.12,wall,H,D*.72,im.wall);
      ibox(-W*.23,y+H/2,D*.12,wall,H,D*.42,im.wall);
      // marcos y ventanas
      for(const side of [-1,1])for(let k=0;k<3;k++){
        const wx=(k-1)*W*.27;
        ibox(wx,y+2.0,side*(D/2-.02),Math.min(2.1,W*.18),1.25,.08,im.glass,false);
        ibox(wx,y+2.68,side*(D/2-.02),Math.min(2.3,W*.2),.12,.16,im.trim,false);
      }
      // muebles: mostrador, mesas, sillas, armarios y camas según tipo de edificio
      if(B.district===0||B.district===1){
        ibox(-W*.24,y+.55,-D*.27,W*.25,.9,.8,im.wood);
        ibox(W*.22,y+.42,-D*.25,1.7,.75,1.2,im.fabric);
        ibox(W*.22,y+.85,-D*.25,1.75,.12,1.25,im.wall,false);
        ibox(-W*.22,y+.45,D*.27,1.8,.9,.65,im.wood);
      }else{
        ibox(-W*.22,y+.5,-D*.25,W*.3,1,.8,im.wood);
        ibox(W*.2,y+.42,-D*.22,1.8,.8,1.3,im.fabric);
        for(let q=-1;q<=1;q++)ibox(q*W*.2,y+.38,D*.28,1.15,.7,.85,im.wood);
      }
      // lámparas de techo y luminarias cálidas
      ibox(0,y+H-.12,0,1.1,.12,1.1,im.light,false);
      if(f<floors-1){
        // escalera compacta y hueco de planta
        for(let n=0;n<8;n++)ibox(-W*.34+n*.48,y+.22+n*.36,D*.18,1.05,.28,2.0,im.wood,true);
        ibox(-W*.34,y+H/2,D*.18,.2,H,2.2,im.trim);
      }
    }
    // techo superior, zócalo y entrada exterior
    ibox(0,base+floors*H,0,W+.5,.3,D+.5,im.trim,false);
    ibox(0,base+1.15,D/2+.16,door,.12,.5,im.wood,false);
    // señal de piso/entrada visual
    const lamp=new THREE.PointLight(0xffd49a,1.5,32);lamp.position.set(0,base+2.8,0);intGroup.add(lamp);
    intGroup.position.set(B.x,B.y,B.z);intGroup.rotation.y=B.rot;
    intGroup.visible=true;
    [mSL,mTW,...Object.values(LM),mCar,mPed,...MWS,mDR,mDT,mDS,mDC,mDX].forEach(m=>m.visible=false);
    pos.set(B.x,B.y+1.65,B.z+D*.35);yaw=B.rot-Math.PI/2;pit=0;walk=true;
    wkb.textContent='✈ Salir a volar';wkb.style.background='rgba(255,190,0,.5)';
    intBtn.textContent='↩ Salir';st.textContent='Interior · '+B.name;
  }
  function leaveInterior(){
    if(!inside)return;inside=false;intGroup.visible=false;clearInterior();
    pos.copy(outsidePos);[mSL,mTW,...Object.values(LM),mCar,mPed,...MWS,mDR,mDT,mDS,mDC,mDX].forEach(m=>m.visible=true);walk=false;wkb.textContent='🚶 Caminar';wkb.style.background='';
    intBtn.textContent='🏠 Explorar';insideBuilding=null;rc=[1e9,1e9];
  }
  function toggleInterior(){
    if(inside){leaveInterior();return;}
    if(!nearBuildings.length){st.textContent='Acércate a un edificio para entrar';return;}
    let best=null,bd=1e9;
    for(const b of nearBuildings){const d=Math.hypot(b.x-pos.x,b.z-pos.z);if(d<bd){bd=d;best=b;}}
    if(!best||bd>95){st.textContent='Acércate a la entrada de un edificio';return;}
    outsidePos=pos.clone();inside=true;makeInterior(best);
    st.textContent='Explorando · '+best.name+' · E para salir';
  }
  intBtn.onclick=toggleInterior;
  addEventListener('keydown',e=>{
    if(e.code==='KeyE'&&!e.repeat)toggleInterior();
    if(e.code==='Escape'&&inside)leaveInterior();
    if(inside&&e.code==='KeyR'&&!e.repeat){insideFloor=Math.min(insideFloor+1,Math.max(0,Math.min(4,Math.floor(insideBuilding.hl/4.2)-1)));pos.y=insideBuilding.y+.25+insideFloor*3.5+1.65;st.textContent='Interior · '+insideBuilding.name+' · Planta '+(insideFloor+1);}
    if(inside&&e.code==='KeyF'&&!e.repeat){insideFloor=Math.max(0,insideFloor-1);pos.y=insideBuilding.y+.25+insideFloor*3.5+1.65;st.textContent='Interior · '+insideBuilding.name+' · Planta '+(insideFloor+1);}
  });

  /* ===== Red rural de Urath: caminos conectados y viviendas dispersas ===== */
  const ruralRoot=new THREE.Group();scene.add(ruralRoot);
  const ruralHousesRoot=new THREE.Group();scene.add(ruralHousesRoot);
  const roadMat=new THREE.MeshStandardMaterial({color:0x393a36,roughness:.98});
  const vergeMat=new THREE.MeshStandardMaterial({color:0x77766b,roughness:1});
  const ruralWall=[0xb9a88b,0x9eaa9a,0xc0b7a5,0x8e989e,0xb7a18a].map(c=>new THREE.MeshStandardMaterial({color:c,roughness:.92}));
  const ruralRoof=[0x594b43,0x6b5145,0x4c5558,0x76634d].map(c=>new THREE.MeshStandardMaterial({color:c,roughness:.9}));
  const ruralDoor=new THREE.MeshStandardMaterial({color:0x49372b,roughness:.85});
  const ruralWindow=new THREE.MeshStandardMaterial({color:0x6c8990,roughness:.3,metalness:.15});
  const ruralLampMat=new THREE.MeshStandardMaterial({color:0xf4c77b,emissive:0x9a6428,emissiveIntensity:.35});
  let ruralLastX=1e12,ruralLastZ=1e12;
  function seeded(a,b){let n=(Math.imul(a|0,374761393)+Math.imul(b|0,668265263))|0;n=Math.imul(n^(n>>>13),1274126177);return ((n^(n>>>16))>>>0)/4294967295;}
  let ruralBatch=[];
  function makeRuralHouse(x,z,scale,rot,style){
    const y=Math.max(0,tH(x,z,1));if(y<1||y>1800)return;
    ruralBatch.push({x,y,z,scale,rot,style});
  }
  function flushRuralHouses(){
    // Geometría compartida + InstancedMesh: miles de piezas se dibujan en pocas llamadas.
    const unitBox=new THREE.BoxGeometry(1,1,1);
    const roofGeo=new THREE.ConeGeometry(.72,.62,4);roofGeo.rotateY(Math.PI/4);
    const parts=[];
    for(let st=0;st<5;st++){
      const w=8+st*1.4,d=7+((st+1)%3),h=4.2+st*.35;
      parts.push({geo:unitBox,mat:ruralWall[st],make:(q)=>({p:[0,h*q.scale/2,0],s:[w*q.scale,h*q.scale,d*q.scale]})});
      parts.push({geo:roofGeo,mat:ruralRoof[st%ruralRoof.length],make:(q)=>({p:[0,(h+Math.min(w,d)*.22)*q.scale,0],s:[Math.max(w,d)*q.scale,Math.min(w,d)*.62*q.scale,Math.max(w,d)*q.scale]})});
      parts.push({geo:unitBox,mat:ruralDoor,make:(q)=>({p:[0,h*.29*q.scale,d*.5*q.scale],s:[w*.17*q.scale,h*.58*q.scale,.16*q.scale]})});
      parts.push({geo:unitBox,mat:ruralWindow,make:(q,side)=>({p:[side*w*.28*q.scale,h*.62*q.scale,d*.5*q.scale],s:[w*.2*q.scale,h*.2*q.scale,.18*q.scale]})});
      parts.push({geo:unitBox,mat:ruralWall[0],make:(q)=>({p:[w*.25*q.scale,(h+1.1)*q.scale,-d*.18*q.scale],s:[.7*q.scale,2.4*q.scale,.7*q.scale]})});
    }
    const dummy=new THREE.Object3D();
    for(let pi=0;pi<parts.length;pi++){
      const part=parts[pi],items=[];
      for(const q of ruralBatch){
        if(Math.floor(seeded(q.x|0,q.z|0)*5)!==Math.floor(q.style))continue;
        const sides=pi%5===3?[-1,1]:[0];
        for(const side of sides){const v=part.make(q,side);dummy.position.set(q.x+Math.cos(q.rot)*v.p[0]+Math.sin(q.rot)*v.p[2],q.y+v.p[1],q.z-Math.sin(q.rot)*v.p[0]+Math.cos(q.rot)*v.p[2]);dummy.rotation.set(0,q.rot,0);dummy.scale.set(...v.s);dummy.updateMatrix();items.push(dummy.matrix.clone());}
      }
      if(!items.length)continue;
      const mesh=new THREE.InstancedMesh(part.geo,part.mat,items.length);
      items.forEach((m,i)=>mesh.setMatrixAt(i,m));mesh.instanceMatrix.needsUpdate=true;mesh.frustumCulled=true;ruralHousesRoot.add(mesh);
    }
    ruralBatch=[];
  }
  function roadBetween(A,B){
    const dx=B.x-A.x,dz=B.z-A.z,len=Math.hypot(dx,dz);
    if(len<1||len>SIZE*.85)return;
    const steps=Math.max(12,Math.ceil(len/650)),verts=[],uv=[],idx=[];
    const nx=-dz/len,nz=dx/len;
    for(let i=0;i<=steps;i++){
      const t=i/steps,x=A.x+dx*t,z=A.z+dz*t;
      const y=Math.max(0,tH(x,z,1))+.7;
      const half= i===0||i===steps ? 5.5 : 6.5;
      verts.push(x+nx*half,y,z+nz*half,x-nx*half,y,z-nz*half);
      uv.push(0,t*len/18,1,t*len/18);
      if(i<steps){const q=i*2;idx.push(q,q+1,q+2,q+1,q+3,q+2);}
    }
    const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(verts,3));geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));geo.setIndex(idx);geo.computeVertexNormals();
    const mesh=new THREE.Mesh(geo,roadMat);mesh.frustumCulled=false;ruralRoot.add(mesh);
    // Bordes de grava para dar lectura de camino rural.
    const edgeGeo=new THREE.BufferGeometry(),ev=[];
    for(let i=0;i<=steps;i++){const t=i/steps,x=A.x+dx*t,z=A.z+dz*t,y=Math.max(0,tH(x,z,1))+.35;
      ev.push(x+nx*8,y,z+nz*8,x+nx*6.7,y,z+nz*6.7,x-nx*6.7,y,z-nz*6.7,x-nx*8,y,z-nz*8);}
    const ei=[];for(let i=0;i<steps;i++){let q=i*4;ei.push(q,q+1,q+4,q+1,q+5,q+4,q+2,q+3,q+6,q+3,q+7,q+6);}
    edgeGeo.setAttribute('position',new THREE.Float32BufferAttribute(ev,3));edgeGeo.setIndex(ei);edgeGeo.computeVertexNormals();ruralRoot.add(new THREE.Mesh(edgeGeo,vergeMat));
  }
  let ruralRoadKey='';
  function buildNearbyRuralRoads(cx,cz){
    const near=CITY.map(C=>({C,d:Math.hypot(C.x-cx,C.z-cz)})).filter(v=>v.d<155000).sort((a,b)=>a.d-b.d).slice(0,6).map(v=>v.C);
    const key=near.map(c=>c.i).sort((a,b)=>a-b).join(',');
    if(key===ruralRoadKey)return;ruralRoadKey=key;
    // Mantener una red pequeña alrededor del jugador; cada tramo tiene un máximo de 55 segmentos.
    const seen=new Set();
    for(const C of near){
      let best=null,bd=Infinity;
      for(const D of CITY){if(C===D)continue;const d=Math.hypot(C.x-D.x,C.z-D.z);if(d<bd){bd=d;best=D;}}
      if(!best||bd>SIZE*.85)continue;
      const k=[C.i,best.i].sort((a,b)=>a-b).join(':');if(seen.has(k))continue;seen.add(k);
      const dx=best.x-C.x,dz=best.z-C.z,len=Math.hypot(dx,dz),steps=Math.min(55,Math.max(8,Math.ceil(len/1800))),nx=-dz/len,nz=dx/len;
      const v=[],ix=[];
      for(let j=0;j<=steps;j++){const t=j/steps,x=C.x+dx*t,z=C.z+dz*t,y=Math.max(0,tH(x,z,1))+.55;v.push(x+nx*5.5,y,z+nz*5.5,x-nx*5.5,y,z-nz*5.5);if(j<steps){let q=j*2;ix.push(q,q+1,q+2,q+1,q+3,q+2);}}
      const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();ruralRoot.add(new THREE.Mesh(g,roadMat));
    }
  }
  let urathPeopleMotion=null,urathPeopleTick=0;
  function regenRural(cx,cz){
    while(ruralHousesRoot.children.length){const o=ruralHousesRoot.children[ruralHousesRoot.children.length-1];ruralHousesRoot.remove(o);}
    ruralBatch=[];
    const near=CITY.map(C=>({C,d:Math.hypot(C.x-cx,C.z-cz)})).filter(v=>v.d<155000).sort((a,b)=>a.d-b.d).slice(0,6).map(v=>v.C);
    const VIL=[];
    for(const C of near){
      // Aldeas rurales agrupadas: pequeñas comunidades repartidas alrededor de cada ciudad.
      const count=Math.min(20,Math.max(10,Math.floor(C.R/420)));
      for(let n=0;n<count;n++){
        const a=seeded(C.i*97+n,31)*Math.PI*2;
        const rad=C.R*1.12+1200+seeded(n,C.i*11)*Math.min(8500,C.R*1.4);
        const x=C.x+Math.cos(a)*rad,z=C.z+Math.sin(a)*rad,ground=tH(x,z,1);
        if(ground<5||ground>1500)continue;
        // Cada asentamiento contiene varias casas cercanas, en vez de viviendas aisladas.
        const homes=85+Math.floor(seeded(n+5,C.i)*50);VIL.push([x,z,ground,C,n]);
        const villageRot=seeded(C.i+n,91)*Math.PI*2;
        for(let k=0;k<homes;k++){
          const spread=40+Math.sqrt(seeded(k+31,n+C.i))*270;
          const ang=villageRot+k*2.399963;
          const ox=Math.cos(ang)*spread,oz=Math.sin(ang)*spread;
          makeRuralHouse(x+ox,z+oz,1.3+seeded(k+101,n)*.9,villageRot+(seeded(k,n)*.8-.4),Math.floor(seeded(n,k+C.i)*5));
        }
      }
    }

    try{const SY1=['Val','Mor','Bel','Kor','Tren','Alt','Sol','Rin','Dun','Lor','Pen','Cas','Vel','Mar','Nor','Ast','Bru','Fen','Gal','Hol'],SY2=['burg','dorf','ville','mont','por','ia','ford','stan','heim','ara','ona','el','wick','ton','bel'];
      (window.__villLB||[]).forEach(it=>{const i=LB.indexOf(it);if(i>=0)LB.splice(i,1);scene.remove(it.s);if(it.s.material.map)it.s.material.map.dispose();it.s.material.dispose();});
      window.__villLB=VIL.slice(0,70).map(([x,z,g,C,n])=>{const nm=SY1[Math.floor(seeded(C.i*7+n,3)*SY1.length)]+SY2[Math.floor(seeded(n*5+C.i,9)*SY2.length)];const it={s:mkLabel(nm,[255,244,210],false),x,z,y:g+260,big:0};LB.push(it);return it;});}catch(e){}
    flushRuralHouses();
    // Pequeños habitantes visibles alrededor de las aldeas; figuras estáticas e instanciadas.
    if(!window.__urathVillagerRoot){
      window.__urathVillagerRoot=new THREE.Group();scene.add(window.__urathVillagerRoot);
      window.__urathVillagerBodyGeo=new THREE.CylinderGeometry(.24,.3,1.05,6);
      window.__urathVillagerHeadGeo=new THREE.SphereGeometry(.22,7,5);
      window.__urathVillagerBodyMat=new THREE.MeshStandardMaterial({color:0x657b83,roughness:1});
      window.__urathVillagerHeadMat=new THREE.MeshStandardMaterial({color:0xc49a78,roughness:1});
    }
    const vr=window.__urathVillagerRoot;while(vr.children.length)vr.remove(vr.children[vr.children.length-1]);
    const people=[];
    for(const C of near){
      const villages=Math.min(15,Math.max(8,Math.floor(C.R/520)));
      for(let n=0;n<villages;n++){
        const a=seeded(C.i*97+n,31)*Math.PI*2;
        const rad=C.R*1.12+1200+seeded(n,C.i*11)*Math.min(8500,C.R*1.4);
        const vx=C.x+Math.cos(a)*rad,vz=C.z+Math.sin(a)*rad;
        if(tH(vx,vz,1)<5||tH(vx,vz,1)>1500)continue;
        const count=18+Math.floor(seeded(n+71,C.i)*10);
        for(let j=0;j<count;j++){
          const ang=seeded(j+301,n+C.i)*Math.PI*2,rr=30+seeded(j+401,n)*300;
          const x=vx+Math.cos(ang)*rr,z=vz+Math.sin(ang)*rr,y=Math.max(0,tH(x,z,1));
          people.push({x,y,z,homeX:x,homeZ:z,turn:ang,phase:seeded(j+91,n+17)*Math.PI*2,pace:.35+seeded(j+33,n+7)*.35,shirt:(j+n)%4});
        }
      }
    }
    // Residentes urbanos adicionales alrededor de plazas, mercados y manzanas.
    for(const C of near){
      const urbanCount=42+Math.floor(seeded(C.i,707)*24);
      for(let j=0;j<urbanCount;j++){
        const a=seeded(j+911,C.i+13)*Math.PI*2;
        const rr=C.R*(.35+seeded(j+991,C.i+29)*1.9);
        const x=C.x+Math.cos(a)*rr,z=C.z+Math.sin(a)*rr,y=Math.max(0,tH(x,z,1));
        if(y<4||y>1800)continue;
        people.push({x,y,z,homeX:x,homeZ:z,turn:a,phase:seeded(j+17,C.i+41)*Math.PI*2,pace:.45+seeded(j+33,C.i+7)*.55,shirt:(j+C.i)%6});
      }
    }
    if(people.length){
      const bodies=new THREE.InstancedMesh(window.__urathVillagerBodyGeo,window.__urathVillagerBodyMat,people.length);
      const heads=new THREE.InstancedMesh(window.__urathVillagerHeadGeo,window.__urathVillagerHeadMat,people.length);
      const d=new THREE.Object3D();
      people.forEach((q,i)=>{
        d.position.set(q.x,q.y+.78,q.z);d.rotation.set(0,q.turn,0);d.scale.set(1,1,1);d.updateMatrix();bodies.setMatrixAt(i,d.matrix);
        d.position.set(q.x,q.y+1.43,q.z);d.scale.set(1,1,1);d.updateMatrix();heads.setMatrixAt(i,d.matrix);
      });
      bodies.instanceMatrix.needsUpdate=true;heads.instanceMatrix.needsUpdate=true;vr.add(bodies,heads);urathPeopleMotion={bodies,heads,people};
    }
  }

  /* Fauna local ligera: modelos low-poly instanciados y solo alrededor del jugador. */
  const wildlifeRoot=new THREE.Group();scene.add(wildlifeRoot);
  const animalKinds=[
    {id:'wolf',body:0x777d82,head:0x666d73,bodyScale:[.95,.48,.43],headScale:[.34,.34,.32],leg:.62,bio:['tundra','maple','mountain','forest']},
    {id:'cow',body:0xe5e0d5,head:0x8d6954,bodyScale:[1.05,.62,.58],headScale:[.38,.38,.36],leg:.72,bio:['plain','forest']},
    {id:'sheep',body:0xd8d0bd,head:0x625b55,bodyScale:[.78,.58,.56],headScale:[.29,.31,.29],leg:.55,bio:['plain','mountain']},
    {id:'deer',body:0xa5703f,head:0x8f5f35,bodyScale:[.95,.5,.4],headScale:[.3,.34,.28],leg:1,bio:['forest','maple','plain','tundra']},
    {id:'bear',body:0x4b3829,head:0x3e2e22,bodyScale:[1.1,.7,.62],headScale:[.42,.4,.38],leg:.5,bio:['forest','maple','mountain']},
    {id:'polar',body:0xf1f3f4,head:0xe3e6e8,bodyScale:[1.35,.75,.7],headScale:[.46,.42,.4],leg:.55,bio:['tundra']},
    {id:'tiger',body:0xd9822b,head:0xc4701f,bodyScale:[1.1,.46,.42],headScale:[.36,.34,.34],leg:.6,bio:['jungle']},
    {id:'elephant',body:0x8b8c8d,head:0x7d7e80,bodyScale:[1.9,1.5,1.2],headScale:[.8,.8,.7],leg:1.6,bio:['jungle','savanna']},
    {id:'lion',body:0xd2a95b,head:0xa8793a,bodyScale:[1.05,.52,.46],headScale:[.4,.4,.36],leg:.62,bio:['savanna']},
    {id:'zebra',body:0xe9e9e4,head:0x2c2c2c,bodyScale:[1.05,.6,.5],headScale:[.36,.38,.32],leg:.9,bio:['savanna','plain']},
    {id:'camel',body:0xc7a169,head:0xb18d58,bodyScale:[1.2,.8,.5],headScale:[.34,.4,.3],leg:1.3,bio:['desert']},
    {id:'boar',body:0x5f4a3b,head:0x4a392d,bodyScale:[.8,.45,.42],headScale:[.32,.3,.3],leg:.35,bio:['jungle','forest','maple']},
    {id:'goat',body:0xe8e4dc,head:0xcfc8bb,bodyScale:[.7,.45,.36],headScale:[.26,.28,.24],leg:.6,bio:['mountain','desert']},
    {id:'whale',body:0x3d5870,head:0x34495c,bodyScale:[9,2.6,2.8],headScale:[2.4,2,2.2],leg:-2.4,bio:['ocean']},
    {id:'dolphin',body:0x7f95a6,head:0x6f8596,bodyScale:[1.6,.38,.35],headScale:[.5,.28,.26],leg:-.3,bio:['ocean']}
  ];
  const animalGeo=new THREE.SphereGeometry(1,8,6),legGeo=new THREE.CylinderGeometry(.12,.16,1,5);
  const animalSets=animalKinds.map(kind=>{
    const count=14;
    const body=new THREE.InstancedMesh(animalGeo,new THREE.MeshStandardMaterial({color:kind.body,roughness:1}),count);
    const head=new THREE.InstancedMesh(animalGeo,new THREE.MeshStandardMaterial({color:kind.head,roughness:1}),count);
    const legs=new THREE.InstancedMesh(legGeo,new THREE.MeshStandardMaterial({color:kind.id==='cow'?0x55483d:kind.id==='wolf'?0x45494d:0x625b55,roughness:1}),count*4);
    body.frustumCulled=false;head.frustumCulled=false;legs.frustumCulled=false;
    wildlifeRoot.add(body,head,legs);
    return {kind,count,body,head,legs,agents:[]};
  });
  let wildlifeLastX=1e12,wildlifeLastZ=1e12,wildlifeTick=0;
  function biomeAt(x,z){
    if(bl(pS,x,z)*.5-32<.15)return 'ocean';const g=k=>bl(k,x,z)/255;
    if(g(pD)>.45)return 'desert';if(g(pT)>.35||Math.abs(z)/(SIZE/2)>.82)return 'tundra';
    if(g(pJ)>.3||g(pW)>.3)return 'jungle';if(g(pV)>.3)return 'savanna';if(g(pM)>.3)return 'maple';
    if(Math.max(g(pK),g(pN))>.5)return 'mountain';if(g(pTB)>.3)return 'forest';return 'plain';
  }
  function rebuildWildlife(cx,cz){
    for(let si=0;si<animalSets.length;si++){
      const set=animalSets[si],bio=set.kind.bio;set.agents=[];
      for(let i=0;i<set.count;i++){
        let ag=null;
        for(let tr=0;tr<10&&!ag;tr++){
          const a=seeded((cx/100|0)+i*37+tr*101,si*991+(cz/100|0))*Math.PI*2,r=700+seeded(i+si*17+tr*13,(cx/100|0)+tr)*5400;
          const x=cx+Math.cos(a)*r,z=cz+Math.sin(a)*r,b=biomeAt(x,z);
          if(!bio.includes(b))continue;
          const y=tH(x,z,1);if(b!=='ocean'&&(y<2||y>2100))continue;
          if(CITY.some(C=>Math.hypot(x-C.x,z-C.z)<C.R*2.2))continue;
          ag={x,z,homeX:x,homeZ:z,sea:b==='ocean',phase:seeded(i+5,si+31)*Math.PI*2,dir:a,speed:.35+seeded(i,si+70)*.65};
        }
        set.agents.push(ag||{hide:true});
      }
    }
    wildlifeLastX=cx;wildlifeLastZ=cz;
    updateWildlife(0);
  }
  const animalDummy=new THREE.Object3D();
  function updateWildlife(dt){const preys=animalSets.filter(s=>['deer','zebra','cow','sheep'].includes(s.kind.id));
    for(const set of animalSets){
      const k=set.kind;
      for(let i=0;i<set.count;i++){
        const a=set.agents[i];if(!a)continue;if(a.hide){animalDummy.position.set(0,-9e4,0);animalDummy.scale.set(.001,.001,.001);animalDummy.rotation.set(0,0,0);animalDummy.updateMatrix();set.body.setMatrixAt(i,animalDummy.matrix);set.head.setMatrixAt(i,animalDummy.matrix);for(let l=0;l<4;l++)set.legs.setMatrixAt(i*4+l,animalDummy.matrix);continue;}
        const t=U.uTime.value+a.phase;
        a.dir+=Math.sin(t*.23)*dt*.12;
        const wander=Math.sin(t*.19)*95;
        let x=a.homeX+Math.cos(a.dir)*wander+Math.cos(t*.11)*65;
        let z=a.homeZ+Math.sin(a.dir)*wander+Math.sin(t*.13)*65;{const mg=['deer','zebra','elephant','boar'].includes(k.id)?w7mig():0;x+=.8*mg;z+=.6*mg;if(['wolf','lion','tiger','bear','polar'].includes(k.id)&&preys.length){const ps=preys[i%preys.length],pa=ps.agents[i%Math.max(1,ps.count)];if(pa&&!pa.hide&&Math.hypot(pa.homeX-a.homeX,pa.homeZ-a.homeZ)<3000){const c=(Math.sin(t*.15)+1)/2*.85;x+=(pa.homeX-x)*c;z+=(pa.homeZ-z)*c;}}}
        const y=a.sea?U.uLvl.value:Math.max(0,tH(x,z,1));
        const bob=Math.sin(t*3.2)*.035;
        animalDummy.position.set(x,y+k.leg+(.55)+bob,z);animalDummy.rotation.set(0,-a.dir,0);animalDummy.scale.set(...k.bodyScale);animalDummy.updateMatrix();set.body.setMatrixAt(i,animalDummy.matrix);
        animalDummy.position.set(x+Math.cos(a.dir)*k.bodyScale[0]*.82,y+k.leg+.55+k.bodyScale[1]*.55+bob,z+Math.sin(a.dir)*k.bodyScale[0]*.82);animalDummy.rotation.set(0,-a.dir,0);animalDummy.scale.set(...k.headScale);animalDummy.updateMatrix();set.head.setMatrixAt(i,animalDummy.matrix);
        for(let leg=0;leg<4;leg++){
          const side=leg<2?-1:1,front=leg%2===0?1:-1;
          const swing=Math.sin(t*4+(leg%2)*Math.PI)*.12;
          animalDummy.position.set(x+Math.cos(a.dir)*front*.48+Math.cos(a.dir+Math.PI/2)*side*.28,y+k.leg*.48,z+Math.sin(a.dir)*front*.48+Math.sin(a.dir+Math.PI/2)*side*.28);
          animalDummy.rotation.set(0,-a.dir,0);animalDummy.scale.set(k.leg<0?0:.8,Math.abs(k.leg),k.leg<0?0:.8);animalDummy.updateMatrix();set.legs.setMatrixAt(i*4+leg,animalDummy.matrix);
        }
      }
      set.body.instanceMatrix.needsUpdate=true;set.head.instanceMatrix.needsUpdate=true;set.legs.instanceMatrix.needsUpdate=true;
    }
  }

  function updateUrathPeople(dt){
    if(!urathPeopleMotion)return;
    urathPeopleTick+=dt;if(urathPeopleTick<.12)return;
    const step=urathPeopleTick;urathPeopleTick=0;const t=U.uTime.value,d=new THREE.Object3D();
    const {bodies,heads,people}=urathPeopleMotion;
    people.forEach((q,i)=>{
      const a=t*q.pace+q.phase,rad=18+Math.sin(a*.31)*12;
      const x=q.homeX+Math.cos(a*.22)*rad,z=q.homeZ+Math.sin(a*.22)*rad;
      const y=Math.max(0,tH(x,z,1)),bob=Math.abs(Math.sin(a*2.8))*.12;
      d.position.set(x,y+.78+bob,z);d.rotation.set(0,a*.22+Math.PI/2,0);d.scale.set(1,1,1);d.updateMatrix();bodies.setMatrixAt(i,d.matrix);
      d.position.set(x,y+1.43+bob,z);d.rotation.set(0,a*.22+Math.PI/2,0);d.updateMatrix();heads.setMatrixAt(i,d.matrix);
    });
    bodies.instanceMatrix.needsUpdate=true;heads.instanceMatrix.needsUpdate=true;
  }

  const pos=new THREE.Vector3();
  regenRural(pos.x,pos.z);

  /* ===== Urath V4: servicios urbanos, aldeas visitables y tráfico marítimo ===== */
  const urathCivicRoot=new THREE.Group();scene.add(urathCivicRoot);
  const urathShipRoot=new THREE.Group();scene.add(urathShipRoot);
  const urathVillageMarkers=[];
  const urathShipAgents=[];
  const urathCivicMat={
    hospital:new THREE.MeshStandardMaterial({color:0xe8e7df,roughness:.9}),
    school:new THREE.MeshStandardMaterial({color:0xc8b58c,roughness:.95}),
    market:new THREE.MeshStandardMaterial({color:0xb8a17b,roughness:.95}),
    civic:new THREE.MeshStandardMaterial({color:0x9a9b98,roughness:.9}),
    residential:new THREE.MeshStandardMaterial({color:0xd0bda0,roughness:.95}),
    shop:new THREE.MeshStandardMaterial({color:0xc58e62,roughness:.92}),
    station:new THREE.MeshStandardMaterial({color:0x8c9b9d,roughness:.9}),
    police:new THREE.MeshStandardMaterial({color:0x71889b,roughness:.9}),
    fire:new THREE.MeshStandardMaterial({color:0xb84b3e,roughness:.9}),
    clinic:new THREE.MeshStandardMaterial({color:0xe2e4dc,roughness:.9}),
    depot:new THREE.MeshStandardMaterial({color:0x777b80,roughness:.9}),
    park:new THREE.MeshStandardMaterial({color:0x668052,roughness:1}),
    roof:new THREE.MeshStandardMaterial({color:0x514b46,roughness:1}),
    glass:new THREE.MeshStandardMaterial({color:0x76a9b8,metalness:.12,roughness:.35})
  };
  const urathBox=new THREE.BoxGeometry(1,1,1);
  const urathCivicDetails=new THREE.Group();urathCivicRoot.add(urathCivicDetails);
  function addCivicBuilding(x,z,type,scale=1){
    const y=Math.max(0,tH(x,z,1));if(y<2||y>1800)return;
    const g=new THREE.Group();g.position.set(x,y,z);
    const dims={
      hospital:[42,17,34],school:[34,12,30],market:[30,9,25],civic:[28,14,26],
      residential:[19,12,18],shop:[17,8,15],station:[38,11,22],park:[24,1.2,24],police:[30,13,24],fire:[34,15,25],clinic:[32,12,27],depot:[45,13,32]
    }[type]||[28,14,26];
    const [w0,h0,d0]=dims,w=w0*scale,h=h0*scale,d=d0*scale;
    const mat=urathCivicMat[type]||urathCivicMat.civic;
    const base=new THREE.Mesh(urathBox,mat);base.scale.set(w,h,d);base.position.y=h/2;g.add(base);
    const roof=new THREE.Mesh(urathBox,urathCivicMat.roof);roof.scale.set(w*1.06,1.8*scale,d*1.06);roof.position.y=h+scale;g.add(roof);
    if(type==='hospital'){
      const sign=new THREE.Mesh(urathBox,new THREE.MeshStandardMaterial({color:0xb52f35}));sign.scale.set(w*.34,2*scale,.7*scale);sign.position.set(0,h*.78,d/2+.45);g.add(sign);
      const v=new THREE.Mesh(urathBox,new THREE.MeshStandardMaterial({color:0xffffff}));v.scale.set(1.1*scale,5*scale,.9*scale);v.position.set(0,h*.78,d/2+.9);g.add(v);
      const hh=v.clone();hh.rotation.z=Math.PI/2;g.add(hh);
    } else {
      for(let i=-1;i<=1;i++){
        const win=new THREE.Mesh(urathBox,urathCivicMat.glass);win.scale.set(w*.13,2.2*scale,.35*scale);win.position.set(i*w*.27,h*.58,d/2+.2);g.add(win);
      }
    }
    urathCivicDetails.add(g);
  }
  const urathPortMaterial={
    dock:new THREE.MeshStandardMaterial({color:0x665849,roughness:.92}),
    edge:new THREE.MeshStandardMaterial({color:0x343d45,roughness:.8}),
    roof:new THREE.MeshStandardMaterial({color:0x596b78,roughness:.82}),
    crane:new THREE.MeshStandardMaterial({color:0xd6a33c,roughness:.7}),
    light:new THREE.MeshStandardMaterial({color:0xffd98a,emissive:0x9b5b16,emissiveIntensity:.55})
  };
  var PORT_LEN=3200,PORT_W=420,PC=new Map();
  /* Puertos: se busca la línea de costa real de cada ciudad (bisección tierra/agua) y solo se acepta mar abierto */
  function cityPorts(C){
    if(PC.has(C))return PC.get(C);
    const cand=[],base=C.ang||0;
    for(let j=0;j<36;j++){
      const a=Math.PI*2*j/36+base*.13,ca=Math.cos(a),sa=Math.sin(a);let rl=-1,rw=-1;
      for(let r=Math.max(900,C.R*.9);r<=70000;r+=1000){const h=tH(C.x+ca*r,C.z+sa*r,0);if(h>1){rl=r;continue;}if(h<-1&&rl>0){rw=r;break;}if(h<-1&&rl<0)break;}
      if(rw<0)continue;
      let lo=rl,hi=rw;for(let k=0;k<12;k++){const m=(lo+hi)/2;if(tH(C.x+ca*m,C.z+sa*m,0)>0)lo=m;else hi=m;}
      const sx=C.x+ca*lo,sz=C.z+sa*lo;let open=true;
      for(let d=800;d<=4800;d+=800)if(tH(sx+ca*d,sz+sa*d,0)>-3){open=false;break;}
      if(open)cand.push({a,sx,sz,dist:lo});
    }
    cand.sort((p,q)=>p.dist-q.dist);const out=[];
    for(const q of cand){
      if(out.length>=2)break;if(out.some(P=>Math.abs(angDiff(q.a,P.a))<.9))continue;
      const ca=Math.cos(q.a),sa=Math.sin(q.a);let ap=null;
      for(const d of [2800,1500,700]){const x=q.sx+ca*(PORT_LEN+d),z=q.sz+sa*(PORT_LEN+d);if(tH(x,z,0)<-3){ap={x,z};break;}}
      if(!ap)continue;
      const P={x:q.sx,z:q.sz,a:q.a,city:C,berths:[],appr:ap};
      [-1,1].forEach(sd=>[1000,2000].forEach(al=>P.berths.push({al,side:sd,busy:false})));out.push(P);
    }
    PC.set(C,out);return out;
  }
  function angDiff(a,b){return Math.atan2(Math.sin(a-b),Math.cos(a-b));}
  function addUrathCityPorts(C){
    const M=urathPortMaterial,white=new THREE.MeshStandardMaterial({color:0xe9e6dc,roughness:.8});
    cityPorts(C).forEach((P,pi)=>{
      const g=new THREE.Group(),a=P.a,ca=Math.cos(a),sa=Math.sin(a);
      const add=(geo,mat,al,pe,y,rot)=>{const m=new THREE.Mesh(geo,mat);m.position.set(ca*al-sa*pe,y,sa*al+ca*pe);m.rotation.y=-a+(rot||0);g.add(m);return m;};
      add(new THREE.BoxGeometry(PORT_LEN,40,PORT_W),M.dock,PORT_LEN*.45,0,-6);
      [-1,1].forEach(sd=>add(new THREE.BoxGeometry(PORT_LEN,8,36),M.edge,PORT_LEN*.45,sd*(PORT_W/2-18),16));
      add(new THREE.BoxGeometry(1500,36,1700),M.dock,-650,0,-4);
      for(let k=0;k<8;k++){const sd=k%2?1:-1,al=-250-Math.floor(k/2)*330;add(new THREE.BoxGeometry(300,95,230),M.roof,al,sd*430,40);add(new THREE.BoxGeometry(315,26,245),M.edge,al,sd*430,100);}
      for(let k=0;k<5;k++){const al=PORT_LEN*(.14+.19*k),sd=k%2?1:-1;add(new THREE.BoxGeometry(46,380,46),M.crane,al,sd*(PORT_W/2+30),200);add(new THREE.BoxGeometry(46,46,420),M.crane,al,sd*(PORT_W/2+90),385);}
      for(let k=0;k<22;k++){const sd=k<11?-1:1,al=-1100+(k%11)*130,col=[0x9d4d3e,0x315e83,0xb28a42,0x47765a][(k+pi)%4];add(new THREE.BoxGeometry(150,50,60),new THREE.MeshStandardMaterial({color:col,roughness:.86}),al,sd*(650+(k%3)*60),39+(k%2)*50);}
      for(let k=0;k<6;k++)[-1,1].forEach(sd=>add(new THREE.SphereGeometry(14,7,5),M.light,400+k*480,sd*(PORT_W/2-10),40));
      add(new THREE.CylinderGeometry(35,50,330,10),white,PORT_LEN*.96,0,160);add(new THREE.SphereGeometry(36,8,6),M.light,PORT_LEN*.96,0,345);
      add(new THREE.CylinderGeometry(13,13,520,7),M.edge,-200,900,260);
      const fl=add(new THREE.PlaneGeometry(250,145),kingdomFlagMaterial(META.K[(C.k-1)]||META.K[0]),-200,900,490);
      g.position.set(P.x,0,P.z);urathCivicDetails.add(g);
    });
  }

  function rebuildCivicDistricts(cx,cz){
    while(urathCivicDetails.children.length)urathCivicDetails.remove(urathCivicDetails.children[0]);
    urathVillageMarkers.length=0;
    const nearby=CITY.map(C=>({C,d:Math.hypot(C.x-cx,C.z-cz)})).filter(v=>v.d<140000).sort((a,b)=>a.d-b.d).slice(0,10);
    for(const {C} of nearby){
      const rot=C.ang||0,dist=C.R*.72+420;
      // Dos puertos físicos por ciudad: se buscan dos tramos de costa reales
      // y se construyen muelles orientados hacia el agua.
      addUrathCityPorts(C);
      const types=['hospital','school','market','civic','police','fire','clinic','depot'];
      types.forEach((type,i)=>{
        const a=rot+i*Math.PI/4,rad=dist+(i%2)*C.R*.22;
        addCivicBuilding(C.x+Math.cos(a)*rad,C.z+Math.sin(a)*rad,type,Math.min(1.55,1.02+C.scale*.22));
      });
      // Malla de avenidas urbanas: calles asentadas sobre el relieve, con cruces y manzanas.
      for(let axis=0;axis<2;axis++)for(let lane=-3;lane<=3;lane++){
        const offset=lane*C.R*.34,half=C.R*2.15;
        const A=axis===0?{x:C.x-half,z:C.z+offset}:{x:C.x+offset,z:C.z-half};
        const B=axis===0?{x:C.x+half,z:C.z+offset}:{x:C.x+offset,z:C.z+half};
        roadBetween(A,B);
      }
      // Barrios mixtos: viviendas, comercios y transporte para que la ciudad no sea solo bloques oscuros.
      for(let b=0;b<36;b++){
        const a=rot+b*2.399963+seeded(C.i,b)*.45;
        const rad=C.R*(1.05+seeded(b+40,C.i)*1.05);
        const kind=['residential','residential','shop','station','park','police','clinic'][b%7];
        addCivicBuilding(C.x+Math.cos(a)*rad,C.z+Math.sin(a)*rad,kind,.72+seeded(b+90,C.i)*.42);
      }
      // Tres aldeas físicas por ciudad cercana, cada una con plaza y servicios.
      for(let vn=0;vn<5;vn++){
        const va=seeded(C.i*97+vn,31)*Math.PI*2;
        const vrad=C.R*1.12+1200+seeded(vn,C.i*11)*Math.min(8500,C.R*1.4);
        const vx=C.x+Math.cos(va)*vrad,vz=C.z+Math.sin(va)*vrad,vy=tH(vx,vz,1);
        if(vy>4&&vy<1450){
          addCivicBuilding(vx+115,vz-35,'school',.48);
          addCivicBuilding(vx-120,vz+25,'hospital',.42);
          addCivicBuilding(vx+15,vz+135,'market',.5);
          addCivicBuilding(vx-35,vz-145,'civic',.48);
          for(let n2=0;n2<10;n2++){const aa=n2*2.399963+vn,rr2=190+n2*28;addCivicBuilding(vx+Math.cos(aa)*rr2,vz+Math.sin(aa)*rr2,['residential','shop','residential','clinic','residential'][n2%5],.5+seeded(n2,vn+C.i)*.3);}
          if((vn%3)!==1){
            const bPole=new THREE.Mesh(new THREE.CylinderGeometry(.65,.65,10,5),urathCivicMat.roof);
            bPole.position.set(vx-35,vy+16,vz-145);urathCivicRoot.add(bPole);
            const bFlag=new THREE.Mesh(new THREE.PlaneGeometry(6,3.4),kingdomFlagMaterial(META.K[C.k-1]));
            bFlag.position.set(vx-32,vy+19,vz-145);urathCivicRoot.add(bFlag);
          }
          const plaza=new THREE.Mesh(new THREE.CylinderGeometry(34,38,.8,12),new THREE.MeshStandardMaterial({color:0xaaa18d,roughness:1}));
          plaza.position.set(vx,vy+.45,vz);urathCivicDetails.add(plaza);
          const marker=new THREE.Group();marker.position.set(vx,vy+2,vz);
          const pole=new THREE.Mesh(new THREE.CylinderGeometry(1.2,1.2,15,6),urathCivicMat.roof);pole.position.y=7.5;marker.add(pole);
          const flag=new THREE.Mesh(new THREE.PlaneGeometry(8,4.5),kingdomFlagMaterial(META.K[C.k-1]));
          flag.position.set(4,12,0);marker.add(flag);urathCivicRoot.add(marker);
          urathVillageMarkers.push({x:vx,z:vz,y:vy,city:C,marker,name:'Aldea '+(vn+1)+' de '+C.name});
        }
      }
    }
  }

  /* Banderas basadas en los sprites de WorldBox y en los IDs de META.K.
     Los atlas proceden de la lámina Classic Civs: cuatro grupos raciales,
     ocho emblemas y ocho siluetas por grupo. */
  const WB_ICON_ATLAS_DATA=window.WORLD.WB_ICON_ATLAS_DATA;
  const WB_BG_ATLAS_DATA=window.WORLD.WB_BG_ATLAS_DATA;
  const wbIconAtlas=new Image(),wbBgAtlas=new Image();
  wbIconAtlas.src=WB_ICON_ATLAS_DATA;wbBgAtlas.src=WB_BG_ATLAS_DATA;
  const kingdomFlagCache=new Map();
  const WB_RACE_BY_NAME={
    'Imperio Elfico de Adda':1,
    'Republica Orca Guerrera Te Nap':2
  };
  function wbRaceIndex(name){
    if(Object.prototype.hasOwnProperty.call(WB_RACE_BY_NAME,name))return WB_RACE_BY_NAME[name];
    if(/\b(enan[oa]s?|dwarf)\b/i.test(name))return 3;
    if(/\b(el[fá]ic[oa]s?|elf)\b/i.test(name))return 1;
    if(/\b(orco|orca|orc)\b/i.test(name))return 2;
    return 0; // humano como grupo neutral cuando el save no registra la raza del reino
  }
  const WB_COUNTRY_FLAG_DATA = window.WORLD.WB_COUNTRY_FLAG_DATA;

  const WB_COUNTRY_FLAG_IMAGES = Object.create(null);
  // Los canvas del selector se conservan para redibujarlos cuando terminen de cargar los PNG.
  const wbCountryListCanvases = [];
  let wbCountryFlagLoaded = 0;
  const wbCountryFlagCount = Object.keys(WB_COUNTRY_FLAG_DATA).length;
  function wbNormalizeFlagName(value){
    return String(value||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
  }
  for(const [key,data] of Object.entries(WB_COUNTRY_FLAG_DATA)){
    const img=new Image();
    WB_COUNTRY_FLAG_IMAGES[key]=img;
    img.onload=()=>{
      wbCountryFlagLoaded++;
      if(wbCountryFlagLoaded===wbCountryFlagCount)wbRefreshFlagAtlas();
    };
    img.src='data:image/png;base64,'+data;
  }

  function wbDrawFlag(canvas,nation){
    const g=canvas.getContext('2d');
    g.clearRect(0,0,canvas.width,canvas.height);
    const name=String(nation&&nation[0]||'');
    const exact=WB_COUNTRY_FLAG_IMAGES[wbNormalizeFlagName(name)];
    if(exact&&exact.complete&&exact.naturalWidth){
      const maxW=142,maxH=140;
      const scale=Math.min(maxW/exact.naturalWidth,maxH/exact.naturalHeight);
      const w=exact.naturalWidth*scale,h=exact.naturalHeight*scale;
      g.imageSmoothingEnabled=false;
      g.drawImage(exact,(canvas.width-w)/2,(canvas.height-h)/2,w,h);
      return;
    }
    // Respaldo con los sprites originales si falta una captura para un reino.
    const rgb=[1,2,3].map(i=>Math.max(0,Math.min(255,Number(nation[i])||0)));
    const base=`rgb(${rgb.join(',')})`;
    const bgRaw=Number(nation[7]);
    const bg=Number.isFinite(bgRaw)&&bgRaw>=0?Math.min(7,Math.floor(bgRaw)):0;
    const iconRaw=Number(nation[8]);
    const icon=Number.isFinite(iconRaw)&&iconRaw>=0?Math.min(7,Math.floor(iconRaw)):0;
    const race=wbRaceIndex(name);
    g.fillStyle=base;g.fillRect(0,0,canvas.width,canvas.height);
    if(wbBgAtlas.complete&&wbBgAtlas.naturalWidth){
      g.globalCompositeOperation='multiply';
      g.drawImage(wbBgAtlas,bg*128,race*128,128,128,24,5,208,134);
      g.globalCompositeOperation='source-over';
    }
    if(wbIconAtlas.complete&&wbIconAtlas.naturalWidth){
      g.drawImage(wbIconAtlas,icon*128,race*128,128,128,75,21,106,102);
    }
  }
  function kingdomFlagMaterial(nation){
    if(!nation)return new THREE.MeshStandardMaterial({color:0xb5a16b,side:THREE.DoubleSide});
    const name=String(nation[0]||'');
    const key=[name,nation[1],nation[2],nation[3],nation[6],nation[7],nation[8]].join('|');
    if(kingdomFlagCache.has(key))return kingdomFlagCache.get(key);
    const c=document.createElement('canvas');c.width=256;c.height=144;
    wbDrawFlag(c,nation);
    const tex=new THREE.CanvasTexture(c);tex.encoding=THREE.sRGBEncoding;tex.anisotropy=2;
    const mat=new THREE.MeshStandardMaterial({map:tex,roughness:.82,side:THREE.DoubleSide});
    mat.userData.wbNation=nation;
    kingdomFlagCache.set(key,mat);return mat;
  }
  function wbRefreshFlagAtlas(){
    // Actualiza banderas 3D y también las miniaturas del selector de países.
    for(const mat of kingdomFlagCache.values()){
      const canvas=mat.map&&mat.map.image;
      if(canvas&&canvas.getContext){wbDrawFlag(canvas,mat.userData.wbNation);mat.map.needsUpdate=true;}
    }
    for(const item of wbCountryListCanvases){
      if(item&&item.canvas&&item.nation)wbDrawFlag(item.canvas,item.nation);
    }
  }
  wbIconAtlas.onload=wbRefreshFlagAtlas;wbBgAtlas.onload=wbRefreshFlagAtlas;

  function rebuildUrathShips(cx,cz){
    while(urathShipRoot.children.length)urathShipRoot.remove(urathShipRoot.children[0]);
    urathShipAgents.length=0;
    urathPorts=shipPortsNear(cx,cz);urathPorts.forEach(P=>P.berths.forEach(b=>b.busy=false));
    const routes=[];
    for(let i=0;i<16;i++){
      const a=seeded((cx/900|0)+i*43,(cz/900|0)+771)*Math.PI*2;
      const r=12000+seeded(i+91,(cz/500|0))*42000;
      let x=cx+Math.cos(a)*r,z=cz+Math.sin(a)*r;
      if(tH(x,z,0)>-1){x=cx+Math.cos(a)*56000;z=cz+Math.sin(a)*56000;}
      if(tH(x,z,0)>-1)continue;
      const roll=seeded(i+211,Math.floor(cx/7000)+Math.floor(cz/7000)*13);
      const type=roll<.34?'cargo':roll<.46?'tanker':roll<.68?'destroyer':roll<.78?'battleship':roll<.92?'carrier':'escort';
      routes.push({x,z,a,speed:type==='cargo'||type==='tanker'?55+roll*18:type==='carrier'?34+roll*12:type==='battleship'?42+roll*10:75+roll*35,phase:seeded(i+7,31)*Math.PI*2,type});
    }
    urathPorts.slice().sort((p,q)=>Math.hypot(p.appr.x-cx,p.appr.z-cz)-Math.hypot(q.appr.x-cx,q.appr.z-cz)).slice(0,6).forEach((P,k)=>{
      const bx=P.appr.x+Math.cos(P.a)*(2500+k*900),bz=P.appr.z+Math.sin(P.a)*(2500+k*900);
      if(tH(bx,bz,0)<-3)routes.push({x:bx,z:bz,a:P.a+Math.PI,speed:40+k*6,phase:k+.5,type:k%3===0?'tanker':k%3===1?'cargo':'escort'});});
    const hullMat=new THREE.MeshStandardMaterial({color:0x344553,roughness:.7,metalness:.22});
    const cargoMat=new THREE.MeshStandardMaterial({color:0x9a7047,roughness:.82});
    const deckMat=new THREE.MeshStandardMaterial({color:0x8b969b,roughness:.88});
    const militaryMat=new THREE.MeshStandardMaterial({color:0x46565d,roughness:.68,metalness:.25});
    const aircraftMat=new THREE.MeshStandardMaterial({color:0xb8c4c8,roughness:.65,metalness:.2});
    function addFlag(ship,nation,x,y,z,w=22,h=13){
      const pole=new THREE.Mesh(new THREE.CylinderGeometry(.8,.8,h*2,6),deckMat);pole.position.set(x,y+h,z);ship.add(pole);
      const flag=new THREE.Mesh(new THREE.PlaneGeometry(w,h),kingdomFlagMaterial(nation));flag.position.set(x+w*.48,y+h*1.55,z+.8);ship.add(flag);
    }
    function addPlane(group,x,z,scale=1){
      const p=new THREE.Group();
      const body=new THREE.Mesh(new THREE.BoxGeometry(34*scale,7*scale,9*scale),aircraftMat);p.add(body);
      const wing=new THREE.Mesh(new THREE.BoxGeometry(12*scale,2*scale,48*scale),aircraftMat);wing.position.set(-2*scale,1*scale,0);p.add(wing);
      const tail=new THREE.Mesh(new THREE.BoxGeometry(10*scale,2*scale,18*scale),aircraftMat);tail.position.set(-13*scale,3*scale,0);p.add(tail);
      p.position.set(x,14*scale,z);group.add(p);
    }
    routes.forEach((q,i)=>{
      const ship=new THREE.Group();
      const isCargo=q.type==='cargo'||q.type==='tanker',isCarrier=q.type==='carrier',isWar=q.type==='destroyer'||q.type==='battleship'||q.type==='escort';
      const L=isCarrier?620:isCargo?(q.type==='tanker'?470:430):q.type==='battleship'?390:q.type==='destroyer'?300:230,W=isCarrier?105:isCargo?82:q.type==='battleship'?72:isWar?58:45,H=isCarrier?48:32;
      const hull=new THREE.Mesh(new THREE.BoxGeometry(L,H,W),hullMat);hull.position.y=H*.48;ship.add(hull);
      const deck=new THREE.Mesh(new THREE.BoxGeometry(isCarrier?L*.94:L*.62,14,W*.88),isCarrier?militaryMat:deckMat);deck.position.set(isCarrier?0:-L*.08,H+7,0);ship.add(deck);
      const bridge=new THREE.Mesh(new THREE.BoxGeometry(isCarrier?42:34,isCarrier?46:38,isCarrier?48:38),deckMat);bridge.position.set(-L*.31,H+30,0);ship.add(bridge);
      const mast=new THREE.Mesh(new THREE.CylinderGeometry(2,2,isCarrier?58:42,6),deckMat);mast.position.set(-L*.31,H+72,0);ship.add(mast);
      if(isCargo){
        // Buque mercante de gran capacidad con varias filas de contenedores.
        for(let row=0;row<3;row++)for(let col=0;col<3;col++){
          const box=new THREE.Mesh(new THREE.BoxGeometry(78,38,27),new THREE.MeshStandardMaterial({color:[0x9d4d3e,0x315e83,0xb28a42,0x47765a][(row+col+i)%4],roughness:.86}));
          box.position.set(-L*.18+col*88,H+34+row*40,-25+Math.floor(col%2)*50);ship.add(box);
        }
        if(q.type==='tanker'){
          for(let n=0;n<4;n++){const tank=new THREE.Mesh(new THREE.CylinderGeometry(25,25,74,12),new THREE.MeshStandardMaterial({color:0x9c9b8c,roughness:.78}));tank.rotation.z=Math.PI/2;tank.scale.set(1,1.0,1.0);tank.position.set(-L*.22+n*82,H+48,0);ship.add(tank);}
        } else {
          const crane=new THREE.Mesh(new THREE.BoxGeometry(10,100,10),cargoMat);crane.position.set(L*.28,H+60,0);ship.add(crane);
        }
      } else if(isCarrier){
        // Portaaviones con pista corrida, isla lateral, aviones y helicópteros.
        const runway=new THREE.Mesh(new THREE.BoxGeometry(L*.91,4,W*.52),new THREE.MeshStandardMaterial({color:0x27343b,roughness:.9}));runway.position.set(0,H+16,0);ship.add(runway);
        for(let n=0;n<5;n++){
          const stripe=new THREE.Mesh(new THREE.BoxGeometry(5,2,W*.42),new THREE.MeshStandardMaterial({color:0xe1e3d8}));stripe.position.set(-L*.38+n*L*.18,H+19,0);ship.add(stripe);
        }
        for(let n=0;n<6;n++)addPlane(ship,-L*.25+(n%3)*105,-25+Math.floor(n/3)*48,.72);
        const heli=new THREE.Group();const hb=new THREE.Mesh(new THREE.BoxGeometry(34,12,14),aircraftMat);heli.add(hb);const rotor=new THREE.Mesh(new THREE.BoxGeometry(5,2,70),militaryMat);rotor.position.y=11;heli.add(rotor);heli.position.set(L*.27,H+40,28);ship.add(heli);
      } else {
        // Buques de guerra con torretas y cañones; escoltas más pequeños.
        const guns=q.type==='battleship'?3:q.type==='escort'?1:2;
        for(let n=0;n<guns;n++){
          const turret=new THREE.Mesh(new THREE.CylinderGeometry(q.type==='battleship'?22:17,q.type==='battleship'?25:20,13,10),militaryMat);turret.position.set(L*.28-n*L*.3,H+22,0);ship.add(turret);
          const barrel=new THREE.Mesh(new THREE.BoxGeometry(q.type==='battleship'?58:42,5,5),militaryMat);barrel.position.set(L*.28-n*L*.3,H+31,0);ship.add(barrel);
        }
      }
      const shipCity=CITY.reduce((best,C)=>Math.hypot(C.x-q.x,C.z-q.z)<Math.hypot(best.x-q.x,best.z-q.z)?C:best,CITY[0]);
      const nation=META.K[(shipCity.k-1)]||META.K[0];
      addFlag(ship,nation,-L*.31,H+95,0,isCarrier?34:24,isCarrier?20:14);
      ship.position.set(q.x,5,q.z);ship.rotation.y=-q.a;ship.scale.setScalar(2.5);urathShipRoot.add(ship);
      const escorts=[];
      if(isCarrier){
        for(let e=0;e<3;e++){
          const escort=new THREE.Group();
          const eh=new THREE.Mesh(new THREE.BoxGeometry(210,24,42),hullMat);eh.position.y=12;escort.add(eh);
          const ed=new THREE.Mesh(new THREE.BoxGeometry(90,12,32),militaryMat);ed.position.set(-15,30,0);escort.add(ed);
          const en=new THREE.Mesh(new THREE.BoxGeometry(22,22,22),deckMat);en.position.set(-45,46,0);escort.add(en);
          addFlag(escort,nation,-45,60,0,18,11);escort.scale.setScalar(2.5);urathShipRoot.add(escort);escorts.push({group:escort,side:e-1});
        }
      }
      urathShipAgents.push({ship,...q,homeX:q.x,homeZ:q.z,L:L*2.5,W:W*2.5,escorts,nation,hd:q.a,v:q.speed*.6,state:"sail",port:null,last:null,berth:null,stage:0,timer:0,wp:null,draft:H*.3*2.5});
    });
  }
  var urathPorts=[];
  function shipPortsNear(cx,cz){const L=[];for(const C of CITY)if(Math.hypot(C.x-cx,C.z-cz)<140000)L.push(...cityPorts(C));return L;}
  let urathShipPick=0;
  const shipJumpBtn=document.getElementById('shipJump');
  if(shipJumpBtn)shipJumpBtn.onclick=()=>{
    if(!urathShipAgents.length){st.textContent='No hay barcos cargados en esta zona';return;}
    const q=urathShipAgents[urathShipPick%urathShipAgents.length];urathShipPick++;
    pos.set(q.ship.position.x+2300,Math.max(450,q.ship.position.y+1000),q.ship.position.z+2300);
    yaw=Math.atan2(q.ship.position.z-pos.z,q.ship.position.x-pos.x);
    pit=-.24;rc=[1e9,1e9];
    st.textContent='Teletransporte: barco '+urathShipPick+' · '+Math.round(Math.hypot(pos.x-q.ship.position.x,pos.z-q.ship.position.z))+' m';
    if(typeof syncLocalWorld==='function')syncLocalWorld(true);
  };
  function nearbyCountryIndex(i){return (i*7+Math.floor(Math.abs(pos.x+pos.z)/100000))%Math.max(1,META.K.length);}
  let civicLastX=1e12,civicLastZ=1e12,shipLastX=1e12,shipLastZ=1e12,urathShipClock=0;
  function floatShip(g,x,z,hd,L,W,dr,t){
    const c=Math.cos(hd),s=Math.sin(hd),h=waveH;
    const hb=h(x+c*L*.4,z+s*L*.4,t),hs=h(x-c*L*.4,z-s*L*.4,t),hp=h(x-s*W*.45,z+c*W*.45,t),hn=h(x+s*W*.45,z-c*W*.45,t);
    g.position.set(x,U.uLvl.value+(hb+hs+hp+hn)/4-dr,z);
    g.rotation.set(Math.atan2(hn-hp,W*.9),-hd,Math.atan2(hb-hs,L*.8),'YXZ');
  }
  const seaAt=(x,z)=>tH(x,z,0)<-2.5,portPt=(P,al,pe)=>[P.x+Math.cos(P.a)*al-Math.sin(P.a)*pe,P.z+Math.sin(P.a)*al+Math.cos(P.a)*pe];
  function pickPort(q){let b=null,bd=9e4;for(const P of urathPorts){if(P===q.last)continue;const d=Math.hypot(P.appr.x-q.x,P.appr.z-q.z);if(d<bd){bd=d;b=P;}}return b;}
  function updateUrathShips(dt){
    urathShipClock+=dt;const t=U.uTime.value,cs=Math.cos,sn=Math.sin;
    for(const q of urathShipAgents){
      let vt=q.speed,des=q.hd,P=q.port;
      if(q.state==='sail'){
        if(!P)q.port=P=pickPort(q);let tx,tz;
        if(P){tx=P.appr.x;tz=P.appr.z;const d=Math.hypot(tx-q.x,tz-q.z);vt=Math.min(vt,Math.max(5,d*.04));
          if(d<1100){const b=P.berths.find(b=>!b.busy);if(b){b.busy=true;q.berth=b;q.state='dock';q.stage=0;}else vt=2;}}
        else{if(!q.wp||Math.hypot(q.wp[0]-q.x,q.wp[1]-q.z)<1500){const a=q.hd+(seeded(++q.timer,(q.phase*97)|0)-.5)*2;q.wp=[q.x+cs(a)*9000,q.z+sn(a)*9000];}tx=q.wp[0];tz=q.wp[1];}
        des=Math.atan2(tz-q.z,tx-q.x);
        const D=Math.max(1400,Math.abs(q.v)*35);
        if(!seaAt(q.x+cs(q.hd)*D,q.z+sn(q.hd)*D)||!seaAt(q.x+cs(q.hd)*D*.5,q.z+sn(q.hd)*D*.5)){
          const l=seaAt(q.x+cs(q.hd-.7)*D,q.z+sn(q.hd-.7)*D),r=seaAt(q.x+cs(q.hd+.7)*D,q.z+sn(q.hd+.7)*D);
          des=q.hd+(l&&!r?-1:r&&!l?1:(q.phase>3?1:-1));vt=Math.min(vt,q.speed*.6);q.wp=null;}
      }else if(q.state==='dock'){
        const b=q.berth,so=b.side*(PORT_W/2+q.W/2+20),tg=q.stage===0?portPt(P,PORT_LEN*.95+q.L*.6+300,so):portPt(P,b.al,so),d=Math.hypot(tg[0]-q.x,tg[1]-q.z);
        des=q.stage===1&&d<q.L?P.a+Math.PI:Math.atan2(tg[1]-q.z,tg[0]-q.x);
        vt=q.stage===0?Math.min(q.speed*.5,Math.max(4,d*.05)):Math.min(q.speed*.4,Math.max(1.2,d*.06));
        if(q.stage===0&&d<250)q.stage=1;
        if(q.stage===1&&d<14){q.state='moored';q.timer=45+seeded((q.phase*13)|0,7)*70;q.v=0;}
      }else if(q.state==='moored'){
        const b=q.berth,so=b.side*(PORT_W/2+q.W/2+20),tg=portPt(P,b.al,so),k=Math.min(1,dt);
        q.x+=(tg[0]-q.x)*k;q.z+=(tg[1]-q.z)*k;q.hd+=angDiff(P.a+Math.PI,q.hd)*k;q.v=0;
        if((q.timer-=dt)<0)q.state='undock';
      }else{
        des=P.a+Math.PI;vt=-4;
        if((q.x-P.x)*cs(P.a)+(q.z-P.z)*sn(P.a)>PORT_LEN*.95+q.L*.6+300){q.berth.busy=false;q.last=P;q.port=null;q.state='sail';q.v=2;}
      }
      if(q.state!=='moored'){
        const mt=(.03+.1*Math.min(1,Math.abs(q.v)/12))*dt;q.hd+=clamp(angDiff(des,q.hd)*.5*dt,-mt,mt);
        q.v+=clamp(vt-q.v,-1.4*dt,.5*dt);
        const nx=q.x+cs(q.hd)*q.v*dt,nz=q.z+sn(q.hd)*q.v*dt;
        if(q.state!=='sail'||seaAt(nx,nz)){q.x=nx;q.z=nz;}else q.v*=.9;
      }
      floatShip(q.ship,q.x,q.z,q.hd,q.L,q.W,q.draft,t);
      if(q.escorts&&q.escorts.length)for(const e of q.escorts){const c=cs(q.hd),s=sn(q.hd),back=-q.L*.72,side=e.side*q.W*1.35;floatShip(e.group,q.x+c*back-s*side,q.z+s*back+c*side,q.hd,210*2.5,42*2.5,6,t);}
    }
  }
  // Directorio global: hasta tres pueblos rurales por cada ciudad original.
  // Las coordenadas usan la misma semilla que regenRural para materializar las casas.
  const URATH_ALL_VILLAGES=[];
  for(const C of CITY){
    for(let vn=0;vn<5;vn++){
      const va=seeded(C.i*97+vn,31)*Math.PI*2;
      const vrad=C.R*1.12+1200+seeded(vn,C.i*11)*Math.min(8500,C.R*1.4);
      const vx=C.x+Math.cos(va)*vrad,vz=C.z+Math.sin(va)*vrad,vy=tH(vx,vz,1);
      if(vy>4&&vy<1450)URATH_ALL_VILLAGES.push({x:vx,y:vy,z:vz,name:'Aldea '+(vn+1)+' de '+C.name});
    }
  }
  let urathVillageVisitIndex=-1;
  function visitNextUrathVillage(){
    if(!URATH_ALL_VILLAGES.length)return;
    urathVillageVisitIndex=(urathVillageVisitIndex+1)%URATH_ALL_VILLAGES.length;
    const v=URATH_ALL_VILLAGES[urathVillageVisitIndex];
    if(inside){inside=false;insideBuilding=null;}
    pos.set(v.x+95,Math.max(12,v.y+12),v.z+95);
    yaw=-Math.PI*.75;pit=-.12;
    ruralLastX=1e12;ruralLastZ=1e12;wildlifeLastX=1e12;wildlifeLastZ=1e12;
    civicLastX=1e12;civicLastZ=1e12;shipLastX=1e12;shipLastZ=1e12;
    regenRural(pos.x,pos.z);rebuildWildlife(pos.x,pos.z);
    rebuildCivicDistricts(pos.x,pos.z);civicLastX=pos.x;civicLastZ=pos.z;
    rebuildUrathShips(pos.x,pos.z);shipLastX=pos.x;shipLastZ=pos.z;
    villageVisitBtn.textContent='🏡 '+(urathVillageVisitIndex+1)+'/'+URATH_ALL_VILLAGES.length+' · '+v.name;
  }
  const villageVisitBtn=document.createElement('button');
  villageVisitBtn.className='chip';villageVisitBtn.textContent='🏡 Visitar pueblo (1/'+URATH_ALL_VILLAGES.length+')';
  villageVisitBtn.style.pointerEvents='auto';villageVisitBtn.title='Cada pulsación te lleva al siguiente pueblo rural del mundo';
  document.querySelector('.bot').appendChild(villageVisitBtn);
  villageVisitBtn.addEventListener('click',visitNextUrathVillage);
  rebuildCivicDistricts(pos.x,pos.z);civicLastX=pos.x;civicLastZ=pos.z;
  rebuildUrathShips(pos.x,pos.z);shipLastX=pos.x;shipLastZ=pos.z;

  
  /* resplandor nocturno de cada ciudad */
  const gtx=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'rgba(255,225,150,1)');r.addColorStop(.25,'rgba(255,190,90,.55)');r.addColorStop(1,'rgba(255,160,60,0)');g.fillStyle=r;g.fillRect(0,0,64,64);return new THREE.CanvasTexture(c);})();
  const CG=CITY.map(C=>{const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:gtx,transparent:true,depthWrite:false,depthTest:false,blending:THREE.AdditiveBlending,fog:false}));sp.frustumCulled=false;sp.renderOrder=15;scene.add(sp);return{s:sp,x:C.x,z:C.z,y:Math.max(tH(C.x,C.z,0),0)+200,r:C.R*.8};});
  function updGlow(){const n=U.uNight.value;pts.material.opacity=n;fpts.material.opacity=n;fpts.visible=n>.03;for(const g of CG){if(n<.03){g.s.visible=false;continue;}const d=Math.hypot(g.x-pos.x,g.y-pos.y,g.z-pos.z),sz=Math.max(g.r*2.2,d*.03);g.s.visible=true;g.s.position.set(g.x,g.y,g.z);g.s.scale.set(sz,sz,1);g.s.material.opacity=n*(.25+.5*sm(3000,20000,d));}}
  function mkLabel(text,rgb,big){const sp=new THREE.Sprite(new THREE.SpriteMaterial({transparent:true,depthTest:false,fog:false}));sp.userData.L=[text,rgb,big];sp.renderOrder=20;sp.frustumCulled=false;sp.visible=false;scene.add(sp);return sp;}
  function bakeLabel(sp){const[text,rgb,big]=sp.userData.L,W=big?1280:1024,k=W/2048,c2=document.createElement('canvas');c2.width=W;c2.height=W/8;const g=c2.getContext('2d');
    const parts=text.split(' · '),l1=parts[0],l2=parts.slice(1).join(' · ');g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';
    const fit=(t,sz,wt)=>{let q=sz*k;g.font=wt+' '+q+'px system-ui,sans-serif';while(g.measureText(t).width>1960*k&&q>14*k){q-=2;g.font=wt+' '+q+'px system-ui,sans-serif';}return q;};
    const col=big?'rgb('+rgb.map(v=>Math.round(v+(255-v)*.35)).join(',')+')':'#fff';
    const draw=(t,y,sz,wt,fc)=>{if(!t)return;const q=fit(t,sz,wt);g.lineWidth=Math.max(4,q*.2);g.strokeStyle='rgba(0,0,0,.9)';g.strokeText(t,W/2,y*k);g.fillStyle=fc;g.fillText(t,W/2,y*k);};
    if(l2){draw(l1,big?92:100,big?112:96,'bold',col);draw(l2,big?200:208,big?66:60,'600','#fff');}else draw(l1,128,big?112:96,'bold',col);
    const tx=new THREE.CanvasTexture(c2);tx.anisotropy=4;sp.material.map=tx;sp.material.needsUpdate=true;sp.userData.baked=1;}
  const LB=[],capSet=new Set(META.K.map(k=>k[4]));
  const fpop=v=>v>=1e12?(v/1e12).toFixed(2)+' billones':Math.round(v/1e9)+' mil M';const CURK=["Burlita", "Zaphir", "Kaelor", "Mirel", "Soltra", "Varnok", "", "Xeuro", "Thurin", "Ondrik", "Nautir", "Pelar", "Greval", "Qirath", "", "Balkor", "Balkor", "Balkor", "Durein", "Balkor/Glorin", "Myskor", "Minthar", "Szecor", "Feso", "Lovari", "Bokren", "Haltir", "", "Voltren", "Balkor", "Grokh", "Hakol", "", "Selkor", "Burlita", "Syral", "", "Burlita", "Umir", "Eosir", "Lorath", "Burlita", "Myskor", "Myskor", "Myskor", "Myskor", "Silven", "Balkor", "Myskor", "", "", "Nautir", "", "Ellion", "Burlita", "", "", "Envar", "", "Pomarik", ""],POPK=[1112889748890, 15304103083, 54355952329, 19086151546, 142574431593, 106688948503, 9499098465, 265007256256, 51365495404, 58138000792, 19877743085, 27969567703, 52508905405, 189278332380, 28409340780, 80830291570, 58841637715, 38787985400, 74937332337, 8971370773, 52420950789, 87866660803, 179779233915, 15040239237, 35621619244, 26914112318, 27090021549, 12753419236, 45208672325, 10818417696, 34830027706, 18294560007, 9059325388, 22164563085, 22252517701, 118650776199, 11434100004, 55499362329, 25330929240, 31663661551, 6068868464, 8091824618, 15392057698, 98860987730, 37644575399, 17151150007, 9675007696, 64558687717, 8795461542, 175909231, 6508641541, 20669334623, 9147280004, 180219006992, 5629095387, 6684550772, 49254584634, 20229561546, 4925458463, 172127182374, 175909231];
  META.K.forEach((k,ki)=>{if(k[4]<0)return;const c=META.C[k[4]],w=t2w(c[1],c[2]);LB.push({s:mkLabel(k[0]+' · cap. '+c[0]+(CURK[ki]?' · '+CURK[ki]:'')+' · '+fpop(POPK[ki]),k.slice(1,4),true),x:w[0],z:w[1],y:Math.max(tH(w[0],w[1],0),0)+500,big:1});});
  META.C.forEach((c,i)=>{if(capSet.has(i))return;const w=t2w(c[1],c[2]);LB.push({s:mkLabel(c[0]+' · '+(POPX[i]>=1e12?(POPX[i]/1e12).toFixed(2)+' billones':Math.round(POPX[i]/1e9)+' mil M'),[255,255,255],false),x:w[0],z:w[1],y:Math.max(tH(w[0],w[1],0),0)+250,big:0});});
  function updLabels(){for(const l of LB){const dx=l.x-pos.x,dy=l.y-pos.y,dz=l.z-pos.z,d=Math.hypot(dx,dy,dz),ok=l.geo?(geoVisibility[l.geo]&&d>80&&d<(l.geoMax||4.4e6)):(l.big?(d>80&&d<2800000):(d>80&&d<900000));l.s.visible=ok;if(!ok)continue;if(!l.s.userData.baked)bakeLabel(l.s);l.s.position.set(l.x,l.y,l.z);const h=l.geo?clamp(d*.012*(l.geoScale||1),700,26000):(clamp(d*(l.big?.055:.042),70,l.big?12000:6500));l.s.scale.set(h*12.2,h*1.55,1);}}

  /* ===== Atlas geográfico: etiquetas ancladas al mapa y controles ===== */
  const geoVisibility={continentes:true,cordilleras:true,rios:true,lagos:true,mares:true,estrechos:true};
  const geoNames={continentes:[],cordilleras:[],rios:[],lagos:[],mares:[],estrechos:[]};
  const geoPoint=(name,cat,cityName,dx=0,dz=0,opts={})=>{
    const c=META.C.find(q=>q[0].toLowerCase()===cityName.toLowerCase());
    if(!c)return;
    const w=t2w(c[1]+dx,c[2]+dz),sea=opts.sea===true;
    const y=sea?U.uLvl.value+Math.max(1800,Math.abs(U.uLvl.value)*.002):Math.max(0,tH(w[0],w[1],0))+Math.max(900,opts.lift||0);
    const sp=mkLabel(name,opts.rgb||[232,244,255],true);
    const item={s:sp,x:w[0],z:w[1],y,big:1,geo:cat,geoMax:opts.max||4.4e6,geoScale:opts.scale||1};
    LB.push(item);geoNames[cat].push(item);
  };
  const geoXY=(name,cat,x,y,opts={})=>{
    const w=t2w(x,y),sea=opts.sea===true;
    const yy=sea?U.uLvl.value+Math.max(1800,Math.abs(U.uLvl.value)*.002):Math.max(0,tH(w[0],w[1],0))+Math.max(900,opts.lift||0);
    const sp=mkLabel(name,opts.rgb||[232,244,255],true);
    const item={s:sp,x:w[0],z:w[1],y:yy,big:1,geo:cat,geoMax:opts.max||4.4e6,geoScale:opts.scale||1};
    LB.push(item);geoNames[cat].push(item);
  };
  // Continentes: centros aproximados calculados sobre ciudades del propio atlas.
  geoXY('CONTINENTE BÚLGARO','continentes',430,110,{scale:1.35});
  geoXY('LAS CARLOTAS','continentes',109,94,{scale:1.35});
  geoXY('FREYRE','continentes',305,55,{scale:1.3});
  geoXY('NEWROQUEN','continentes',390,350,{scale:1.35});
  geoXY('ORION','continentes',205,330,{scale:1.3});
  geoXY('LOS BALKANES','continentes',114,453,{scale:1.35});
  // Cordilleras y sistemas montañosos citados en el atlas.
  geoXY('CORDILLERA DE ARICIA','cordilleras',201,293,{lift:1600,scale:1.05});
  geoXY('CORDILLERA DE NOWIC','cordilleras',39,52,{lift:1700,scale:1.05});
  geoXY('CORDILLERA DE TRALK','cordilleras',40,34,{lift:1750,scale:1});
  geoXY('CORDILLERA DE ALRAL TRAL','cordilleras',105,464,{lift:1800,scale:1.1});
  geoXY('CORDILLERA DE MONTCORTIA','cordilleras',412,93,{lift:1800,scale:1.1});
  geoXY('CORDILLERAS BENGALA','cordilleras',50,61,{lift:1800,scale:1.05});
  geoXY('CORDILLERAS DE LOS ARAPLETOS','cordilleras',345,333,{lift:1900,scale:1.05});
  geoXY('CORDILLERA DE BULKANIA','cordilleras',207,279,{lift:1700,scale:1});
  geoXY('CORDILLERAS AGʻRAK STRARĶ','cordilleras',119,464,{lift:1900,scale:1});
  // Ríos: ubicaciones de referencia ligadas a los valles y ciudades del atlas.
  geoPoint('RÍO MONTCORTIA','rios','Montcort',-15,18,{lift:500,scale:.95});
  geoPoint('RÍO MELI-SE','rios','Meli',-12,8,{lift:450,scale:.95});
  geoPoint('RÍO ARMALDE','rios','Champ',-8,15,{lift:500,scale:.95});
  geoPoint('RÍO AVIAN','rios','Veriville',14,5,{lift:450,scale:.9});
  geoPoint('RÍO NOWIC','rios','Nowic',-10,12,{lift:450,scale:.9});
  geoPoint('RÍO CILDORPH','rios','Portuirima',12,9,{lift:450,scale:.9});
  // Lagos principales: nombres históricos y referencias geográficas conocidas.
  geoXY('LAGO ẞANTA MADŔE','lagos',474,84,{sea:true,scale:.95});
  geoPoint('LAGO PORTAMINA','lagos','Champ',14,-8,{sea:true,scale:.9});
  geoPoint('LAGO OMYD COEAS','lagos','Omyd Coeas',0,0,{sea:true,scale:.9});
  // Mares y pasos marítimos. Las posiciones se fijan entre los territorios indicados.
  geoXY('MAR MORADO','mares',286,122,{sea:true,scale:1.15});
  geoXY('MAR AMARILLO','mares',284,192,{sea:true,scale:1.15});
  geoXY('MAR ROJO','mares',150,386,{sea:true,scale:1.15});
  geoXY('MAR AZUL','mares',352,458,{sea:true,scale:1.1});
  geoXY('MAR BERIDIO','mares',425,330,{sea:true,scale:1.15});
  geoXY('MAR ESTORINO','mares',276,275,{sea:true,scale:1.05});
  geoXY('MAR DE AJAV','mares',55,286,{sea:true,scale:1.05});
  geoXY('PASO DE VERDAIN','estrechos',435,212,{sea:true,scale:1});
  geoXY('ESTRECHO DE ARMUZ','estrechos',225,125,{sea:true,scale:1});

  const geoBtn=document.createElement('button');geoBtn.textContent='🌍 Etiquetas geográficas';
  geoBtn.style.cssText='position:fixed;z-index:10022;left:12px;top:170px;padding:9px 12px;border:1px solid #79cfff;border-radius:9px;background:#071522;color:#d8f5ff;font-weight:700;box-shadow:0 0 14px #00aaff44;cursor:pointer;';document.body.appendChild(geoBtn);
  const geoPanel=document.createElement('div');geoPanel.style.cssText='display:none;position:fixed;z-index:10023;left:12px;top:216px;width:min(290px,calc(100vw - 32px));max-height:70vh;overflow:auto;padding:12px 14px;border:1px solid #5ca8c7;border-radius:12px;background:rgba(5,17,31,.97);color:#e9f7ff;font:13px system-ui;box-shadow:0 10px 30px #0009;';
  geoPanel.innerHTML='<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><b style="font-size:15px;color:#8deaff">Atlas geográfico</b><button id="geoClose" style="background:#172638;color:#fff;border:1px solid #557;border-radius:6px;padding:4px 8px">✕</button></div><div style="color:#9db8c9;margin-bottom:9px">Mostrar u ocultar nombres del mapa</div>'+Object.entries({continentes:'🌍 Continentes',cordilleras:'⛰ Cordilleras',rios:'〰 Ríos',lagos:'◉ Lagos',mares:'🌊 Mares',estrechos:'↔ Estrechos y pasos'}).map(([k,v])=>`<label style="display:flex;align-items:center;gap:9px;padding:8px 2px;border-top:1px solid #ffffff18"><input type="checkbox" data-geocat="${k}" checked style="accent-color:#56d8ff;width:17px;height:17px">${v}</label>`).join('')+'<div style="display:flex;gap:7px;margin-top:10px"><button id="geoAll" style="flex:1;padding:7px;border-radius:7px;border:1px solid #5ca8c7;background:#123047;color:white">Mostrar todo</button><button id="geoNone" style="flex:1;padding:7px;border-radius:7px;border:1px solid #5ca8c7;background:#172638;color:white">Ocultar todo</button></div>';
  document.body.appendChild(geoPanel);
  geoBtn.onclick=()=>geoPanel.style.display=geoPanel.style.display==='none'?'block':'none';
  geoPanel.querySelector('#geoClose').onclick=()=>geoPanel.style.display='none';
  const geoApply=()=>{geoPanel.querySelectorAll('[data-geocat]').forEach(c=>{geoVisibility[c.dataset.geocat]=c.checked;});};
  geoPanel.querySelectorAll('[data-geocat]').forEach(c=>c.addEventListener('change',geoApply));
  geoPanel.querySelector('#geoAll').onclick=()=>{geoPanel.querySelectorAll('[data-geocat]').forEach(c=>c.checked=true);geoApply();};
  geoPanel.querySelector('#geoNone').onclick=()=>{geoPanel.querySelectorAll('[data-geocat]').forEach(c=>c.checked=false);geoApply();};

  const WV=[[.8,.6,.05,.7,1.55],[-.4,.9,.09,.94,.88],[.95,-.3,.17,1.3,.44],[-.7,-.7,.33,1.8,.22],[.2,.98,.7,2.6,.08]];
  function waveH(x,z,t){let h=0;for(const w of WV)h+=Math.sin((x*w[0]+z*w[1])*w[2]+t*w[3])*w[4];return h*U.uSea.value;}
  /* océano */
  const wm=new THREE.ShaderMaterial({uniforms:TU,transparent:true,depthWrite:false,
  vertexShader:`varying vec3 vW;void main(){vW=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`,
  fragmentShader:COMMON+TERR+`
  varying vec3 vW;
  uniform vec2 uTsunamiCenter;
  uniform float uTsunamiAge;
  uniform float uTsunamiActive;
  float tsunamiWave(vec2 p){
    if(uTsunamiActive<.5)return 0.;
    float d=distance(p,uTsunamiCenter);
    float r=max(0.,uTsunamiAge)*310.;
    float crest=exp(-pow((d-r)/850.,2.))*30.;
    float r2=max(0.,uTsunamiAge-22.)*310.;
    float crest2=exp(-pow((d-r2)/1050.,2.))*15.;
    return (crest+crest2)*clamp(1.-uTsunamiAge/42.,0.,1.);
  }
  float wave(vec2 p){float t=uTime,h=0.;`+WV.map(w=>`h+=sin(dot(p,vec2(${w[0]},${w[1]}))*${w[2]}+t*${w[3]})*${w[4]};`).join('')+`return h*uSea+tsunamiWave(p);}
  void main(){
    vec3 V=normalize(cameraPosition-vW);float dist=length(cameraPosition-vW);vec2 p=vW.xz;
    float h0=wave(p),e=.5;
    float dx=(wave(p+vec2(e,0.))-h0)/e,dz=(wave(p+vec2(0.,e))-h0)/e;
    float att=1.-smoothstep(300.,6000.,dist)*.8;
    vec3 n=normalize(vec3(-dx*att,1.,-dz*att));
    float th=tH(p,0.);float depth=max(uLvl-th,0.);float dw=depth+h0*.3;
    vec3 shallow=pow(vec3(.25,.82,.78),vec3(2.2)),deep=pow(vec3(.03,.2,.4),vec3(2.2));
    float la=clamp(uSunDir.y*1.3+.3,.3,1.);
    vec3 c=mix(shallow,deep,1.-exp(-depth*.06));
    vec3 R=reflect(-V,n);R.y=abs(R.y);
    float F=.02+.98*pow(1.-max(dot(n,V),0.),5.);
    c=mix(c*la,skyBase(R),F);c=mix(c,Lc(.32,.23,.12)*la,step(0.,th)*.6*(1.-F));
    c+=uSunCol*pow(max(dot(R,uSunDir),0.),400.)*6.;
    float fn=noise(vec3(p*.08,uTime*.15));
    float near=1.-smoothstep(600.,5000.,dist);
    float edge=1.-smoothstep(.1,2.5,dw+fn*.8-.2);
    float foam=clamp(edge*(.55+.45*sin(dw*3.-uTime*1.2+fn*5.))+smoothstep(1.3,2.3,h0+fn*.5)*(.25+.4*uSea)*near,0.,1.);
    c=mix(c,vec3(.9)*la,foam*.85);
    float a=max(max(mix(.3,1.,1.-exp(-depth*.35)),F),foam);
    float f=1.-exp(-dist*uFog);
    c=mix(c,skyBase(normalize(vec3(-V.x,0.,-V.z))),f);a=mix(a,1.,f);
    gl_FragColor=vec4(c,a);
    `+FIN+`}`});
  const water=new THREE.Mesh(new THREE.PlaneGeometry(8e6,8e6,60,60).rotateX(-Math.PI/2),wm);
  water.renderOrder=1;water.frustumCulled=false;scene.add(water);

  /* ---------- Vistas y vuelo ---------- */
  const mw=(a,b)=>[((a+.5+PAD)/G-.5)*SIZE,((b+.5+PAD)/G-.5)*SIZE];
  const VW=[['Caldera',mw(232,215),200000,3500,2.6],['Mundo',[0,0],1.6e6,1.5e6,-Math.PI/2],['Desierto',mw(430,245),90000,2500,.6],['Nieve',mw(100,60),160000,4000,1.2],['Volcán',mw(300,290),70000,2500,-.5]];
  let yaw=0,pit=0,vi=0,spd=2;const SPD=[0,300,1500,6000,25000,100000];
  const vb=document.getElementById('vw');
  function goView(i){const v=VW[i],t=v[1];pos.set(t[0]+v[2]*Math.cos(v[4]),v[3],t[1]+v[2]*Math.sin(v[4]));yaw=Math.atan2(t[1]-pos.z,t[0]-pos.x);pit=Math.atan2(100-v[3],v[2]);vb.textContent='🗺 '+v[0];rc=[1e9,1e9];}
  goView(0);
  rebuildWildlife(pos.x,pos.z);
  const sb=document.getElementById('spd'),st=document.getElementById('st');
  let walk=false,wi=1;const WALK=[0,4,10,25,70,-5];
  // Joystick analógico: arriba/abajo avanza y retrocede; izquierda/derecha desplaza lateralmente.
  let joyX=0,joyY=0,joyPointer=null;
  const joy=document.getElementById('moveJoy'),joyKnob=document.getElementById('joyKnob');
  function setJoy(e){
    const r=joy.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;
    const max=r.width*.34,dx=e.clientX-cx,dy=e.clientY-cy,len=Math.hypot(dx,dy),k=len>max?max/len:1;
    const x=dx*k,y=dy*k;
    joyX=clamp(x/max,-1,1);joyY=clamp(-y/max,-1,1);
    joyKnob.style.transform=`translate(calc(-50% + ${x}px),calc(-50% + ${y}px))`;
  }
  function releaseJoy(){joyPointer=null;joyX=0;joyY=0;joyKnob.style.transform='translate(-50%,-50%)';}
  joy.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();joyPointer=e.pointerId;joy.setPointerCapture(e.pointerId);setJoy(e);});
  joy.addEventListener('pointermove',e=>{if(joyPointer!==e.pointerId)return;e.preventDefault();setJoy(e);});
  joy.addEventListener('pointerup',e=>{if(joyPointer===e.pointerId)releaseJoy();});
  joy.addEventListener('pointercancel',releaseJoy);
  joy.addEventListener('lostpointercapture',releaseJoy);
const sl=()=>{sb.textContent=walk?(WALK[wi]?'🚶 '+WALK[wi]+' m/s':'⏸ Parado'):(SPD[spd]?'✈ '+SPD[spd]+' m/s':'⏸ Pausa');};sl();
  const wkb=document.getElementById('walk');wkb.onclick=()=>{walk=!walk;wkb.style.background=walk?'rgba(255,190,0,.5)':'';wkb.textContent=walk?'✈ Volar':'🚶 Caminar';if(walk){pit=0;wi=1;pos.y=Math.max(tH(pos.x,pos.z,1),0)+1.8;}rc=[1e9,1e9];sl();};
  sb.onclick=()=>{if(walk)wi=(wi+1)%WALK.length;else spd=(spd+1)%SPD.length;sl();};
  vb.onclick=()=>{vi=(vi+1)%VW.length;goView(vi);};
  addEventListener('wheel',e=>{if(walk)wi=clamp(wi+(e.deltaY<0?1:-1),0,WALK.length-1);else spd=clamp(spd+(e.deltaY<0?1:-1),0,SPD.length-1);sl();});
  let drag=null;
  cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY];});
  cv.addEventListener('pointermove',e=>{if(!drag)return;yaw+=(e.clientX-drag[0])*.004;pit=clamp(pit-(e.clientY-drag[1])*.004,-1.45,1.45);drag=[e.clientX,e.clientY];});
  const end=()=>{drag=null;};cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);

  /* ---------- Minimapa: se dibuja desde el relieve real del mundo ---------- */
  const MW=320,mc=document.getElementById('mmc'),mx=mc.getContext('2d'),mm=document.getElementById('mm');
  const base=document.createElement('canvas');base.width=base.height=MW;
  const bx=base.getContext('2d'),img=bx.createImageData(MW,MW),hh=new Float32Array(MW*MW);
  for(let j=0;j<MW;j++)for(let i=0;i<MW;i++)hh[j*MW+i]=tH(((i+.5)/MW-.5)*SIZE,((j+.5)/MW-.5)*SIZE,0);
  const mixc=(c,d,t)=>{c[0]=lerp(c[0],d[0],t);c[1]=lerp(c[1],d[1],t);c[2]=lerp(c[2],d[2],t);};
  for(let j=0;j<MW;j++)for(let i=0;i<MW;i++){
    const k=j*MW+i,h=hh[k],x=((i+.5)/MW-.5)*SIZE,z=((j+.5)/MW-.5)*SIZE;
    const hw=hh[j*MW+Math.max(i-1,0)],he=hh[j*MW+Math.min(i+1,MW-1)],hn=hh[Math.max(j-1,0)*MW+i],hs=hh[Math.min(j+1,MW-1)*MW+i];
    const sh=clamp(1+((hw-he)*.7+(hn-hs)*.7)/2500,.55,1.4);
    let c;
    if(h<=0){const t=sm(0,-4200,h);c=[lerp(82,5,t),lerp(194,28,t),lerp(207,82,t)];}
    else{
      const D=bl(pD,x,z)/255,R=bl(pR,x,z)/255,K=bl(pK,x,z)/255,S=bl(pN,x,z)/255,g=sm(50,900,h);
      c=[lerp(110,45,g),lerp(170,95,g),lerp(70,45,g)];
      mixc(c,[225,210,160],1-sm(2,18,h));
      mixc(c,[225,195,120],D*sm(5,40,h));
      const gh=sm(3,25,h);mixc(c,[25,100,35],bl(pJ,x,z)/255*gh);mixc(c,[185,62,28],bl(pM,x,z)/255*gh);mixc(c,[60,75,45],bl(pW,x,z)/255*gh);mixc(c,[170,150,70],bl(pV,x,z)/255*gh);mixc(c,[228,236,242],bl(pT,x,z)/255*sm(0,6,h));
      mixc(c,[125,120,112],Math.max(K*sm(20,300,h),sm(1900,2900,h)));
      mixc(c,[245,248,250],Math.max(S*sm(100,500,h),sm(3300,4100,h)));
      mixc(c,[150,40,28],R);
      c=[c[0]*sh,c[1]*sh,c[2]*sh];
    }
    img.data[k*4]=c[0];img.data[k*4+1]=c[1];img.data[k*4+2]=c[2];img.data[k*4+3]=255;
  }
  bx.putImageData(img,0,0);
  let ownOn=false;
  const ocv=document.createElement('canvas');ocv.width=ocv.height=64;{const og=ocv.getContext('2d'),oi=og.createImageData(64,64);for(let i=0;i<4096;i++){const k=OWN[i];if(k){const c=META.K[k-1];oi.data[i*4]=c[1];oi.data[i*4+1]=c[2];oi.data[i*4+2]=c[3];oi.data[i*4+3]=255;}}og.putImageData(oi,0,0);}
  const CP=META.C.map((c,i)=>{const w=t2w(c[1],c[2]);return[(w[0]/SIZE+.5)*MW,(w[1]/SIZE+.5)*MW,capSet.has(i)];});
  function drawMM(){
    mx.drawImage(base,0,0,mc.width,mc.height);
    if(ownOn){mx.imageSmoothingEnabled=false;mx.globalAlpha=.5;mx.drawImage(ocv,PAD/G*mc.width,PAD/G*mc.height,512/G*mc.width,512/G*mc.height);mx.globalAlpha=1;mx.imageSmoothingEnabled=true;}
    for(const c of CP){mx.fillStyle=c[2]?'#ffd400':'#fff';mx.fillRect(c[0]-(c[2]?2:1),c[1]-(c[2]?2:1),c[2]?4:2,c[2]?4:2);}
    const px=clamp((pos.x/SIZE+.5)*MW,0,MW),py=clamp((pos.z/SIZE+.5)*MW,0,MW);
    mx.save();mx.translate(px,py);mx.rotate(yaw);mx.beginPath();mx.moveTo(10,0);mx.lineTo(-6,6.5);mx.lineTo(-3,0);mx.lineTo(-6,-6.5);mx.closePath();
    mx.fillStyle='#ffd400';mx.strokeStyle='#000';mx.lineWidth=1.5;mx.fill();mx.stroke();mx.restore();
  }
  let mmDown=false;
  const mmGo=e=>{const r=mc.getBoundingClientRect(),x=clamp((e.clientX-r.left)/r.width-.5,-.5,.5)*SIZE,z=clamp((e.clientY-r.top)/r.height-.5,-.5,.5)*SIZE;pos.x=x;pos.z=z;pos.y=Math.max(tH(x,z,0),0)+2500;pit=-.12;rc=[1e9,1e9];};
  mc.addEventListener('pointerdown',e=>{mmDown=true;mc.setPointerCapture(e.pointerId);mmGo(e);});
  mc.addEventListener('pointermove',e=>{if(mmDown)mmGo(e);});
  mc.addEventListener('pointerup',()=>{mmDown=false;});mc.addEventListener('pointercancel',()=>{mmDown=false;});
  document.getElementById('mmb').onclick=()=>mm.classList.toggle('big');
  const ownb=document.getElementById('own');ownb.onclick=()=>{ownOn=!ownOn;TU.uOwnOn.value=ownOn?1:0;ownb.style.background=ownOn?'rgba(255,190,0,.5)':'';};

  /* Lista de países con su bandera */
  try{
    const cl=document.getElementById('cl'),cll=document.getElementById('cll'),cs=document.getElementById('cls');
    const rows=META.K.map((k,i)=>{
      const r=document.createElement('div');r.className='cr';
      const cv2=document.createElement('canvas');cv2.width=128;cv2.height=144;
      // Dibujar directamente la bandera, no copiar una textura que aún puede estar cargando.
      wbCountryListCanvases.push({canvas:cv2,nation:k});
      wbDrawFlag(cv2,k);
      const d=document.createElement('div');d.className='n';
      const t=document.createElement('div');t.textContent=k[0];
      const m=document.createElement('div');m.className='m';m.textContent='Ciudades/pob.: '+k[5];
      d.append(t,m);
      const dot=document.createElement('i');dot.style.background='rgb('+k[1]+','+k[2]+','+k[3]+')';
      r.append(cv2,d,dot);r.dataset.q=String(k[0]).toLowerCase();cll.appendChild(r);return r;
    });
    const filt=()=>{const q=cs.value.trim().toLowerCase();rows.forEach(r=>r.style.display=r.dataset.q.includes(q)?'':'none');};
    cs.oninput=filt;
    document.getElementById('cls_btn').onclick=()=>{cl.classList.add('on');};
    document.getElementById('clx').onclick=()=>cl.classList.remove('on');
    cl.addEventListener('pointerdown',e=>{if(e.target===cl)cl.classList.remove('on');});
  }catch(e){console.error('Lista de países:',e);}
  const CAPS=META.C.map((c,i)=>i).sort((a,b)=>META.C[b][4]-META.C[a][4]);let ci=-1;const ctb=document.getElementById('cty');
  ctb.onclick=()=>{ci=(ci+1)%CAPS.length;const c=META.C[CAPS[ci]],w=t2w(c[1],c[2]);if(walk){const px=w[0]+700,pz=w[1]+700;pos.set(px,Math.max(tH(px,pz,1),0)+1.8,pz);yaw=Math.atan2(-700,-700);pit=.05;}else{pos.set(w[0]+6000,Math.max(tH(w[0],w[1],0),0)+2200,w[1]+6000);yaw=Math.atan2(-6000,-6000);pit=-.3;}rc=[1e9,1e9];ctb.textContent='🏙 '+c[0].slice(0,13);};

  /* ---------- Clima, estaciones, inundaciones y campos ---------- */
  const climateModes=[
    {label:'despejado',rain:0,snow:0,storm:0,drought:0},
    {label:'lluvia',rain:1,snow:0,storm:0,drought:0},
    {label:'tormenta fuerte',rain:1,snow:0,storm:1,drought:0},
    {label:'sequía',rain:0,snow:0,storm:0,drought:1},
    {label:'nieve',rain:0,snow:1,storm:0,drought:0}
  ];
  const seasons=[
    {name:'Primavera',emoji:'🌸',fog:0xd2e5d1,leaf:0x63b957},
    {name:'Verano',emoji:'☀️',fog:0xe4d9b3,leaf:0x398b32},
    {name:'Otoño',emoji:'🍂',fog:0xd9b18a,leaf:0xc47732},
    {name:'Invierno',emoji:'❄️',fog:0xb9c9d8,leaf:0x78918b}
  ];
  let seasonClock=0,climateClock=0,fieldLastX=1e12,fieldLastZ=1e12;
  const climateBtn=document.getElementById('climateBtn'),seasonBtn=document.getElementById('seasonBtn'),climateStatus=document.getElementById('climateStatus');
  function climateLabel(){const c=climateModes[climateIndex],q=seasons[seasonIndex];climateBtn.textContent='🌦 Clima: '+c.label;seasonBtn.textContent=q.emoji+' '+q.name;climateStatus.textContent=q.emoji+' '+q.name+' · '+c.label;}
  function applySeason(){rc=[1e9,1e9];const q=seasons[seasonIndex];mL.material.color.setHex(q.leaf);scene.fog.color.setHex(q.fog);}
  climateBtn.onclick=()=>{climateIndex=(climateIndex+1)%climateModes.length;climateLabel();if(climateModes[climateIndex].storm)rebuildFlood();else clearFlood();};
  seasonBtn.onclick=()=>{seasonIndex=(seasonIndex+1)%4;seasonClock=0;applySeason();climateLabel();};
  climateLabel();
  // Viento: balanceo sutil de copas y hojas mediante el shader de instancias.
  [mR,mP,mL].forEach(mesh=>{const old=mesh.material.onBeforeCompile;mesh.material.onBeforeCompile=shader=>{if(old)old(shader);shader.uniforms.uTreeWindTime=U.uTime;shader.vertexShader=shader.vertexShader.replace('#include <common>','#include <common>\nuniform float uTreeWindTime;').replace('#include <begin_vertex>','#include <begin_vertex>\nfloat windPhase=uTreeWindTime*1.35+instanceMatrix[3].x*.00031+instanceMatrix[3].z*.00027;transformed.x+=sin(windPhase)*max(position.y,0.0)*0.055;transformed.z+=cos(windPhase*.83)*max(position.y,0.0)*0.035;');};mesh.material.needsUpdate=true;});
  const treeBare={value:0};{const o=mR.material.onBeforeCompile;mR.material.onBeforeCompile=sh=>{o(sh);sh.uniforms.uBare=treeBare;sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nuniform float uBare;').replace('#include <begin_vertex>','#include <begin_vertex>\nfloat cnp=min(step(.6,length(position.xz))+step(4.,position.y),1.);transformed=mix(transformed,vec3(0.,5.2,0.)+(transformed-vec3(0.,5.2,0.))*(1.-uBare*.9),cnp);');};mR.material.needsUpdate=true;}
  const wxCount=900,rainGeo=new THREE.BufferGeometry(),rainPos=new Float32Array(wxCount*6),snowGeo=new THREE.BufferGeometry(),snowPos=new Float32Array(wxCount*3),snowVel=new Float32Array(wxCount);
  for(let i=0;i<wxCount;i++){const x=(Math.random()-.5)*9000,y=Math.random()*4200,z=(Math.random()-.5)*9000;rainPos.set([x,y,z,x-18,y-125,z-8],i*6);snowPos.set([x,y,z],i*3);snowVel[i]=12+Math.random()*22;}
  rainGeo.setAttribute('position',new THREE.BufferAttribute(rainPos,3));const rainFx=new THREE.LineSegments(rainGeo,new THREE.LineBasicMaterial({color:0xb8d9f5,transparent:true,opacity:.55}));rainFx.frustumCulled=false;scene.add(rainFx);
  snowGeo.setAttribute('position',new THREE.BufferAttribute(snowPos,3));const snowFx=new THREE.Points(snowGeo,new THREE.PointsMaterial({color:0xffffff,size:19,transparent:true,opacity:.9,sizeAttenuation:true}));snowFx.frustumCulled=false;scene.add(snowFx);
  const floodRoot=new THREE.Group();scene.add(floodRoot);const floodMat=new THREE.MeshBasicMaterial({color:0x4b9fc5,transparent:true,opacity:.34,depthWrite:false,side:THREE.DoubleSide});
  function clearFlood(){while(floodRoot.children.length){const o=floodRoot.children.pop();if(o.geometry)o.geometry.dispose();}}
  function rebuildFlood(){return;clearFlood();if(!climateModes[climateIndex].storm)return;const step=620,range=7600;for(let x=-range;x<=range;x+=step)for(let z=-range;z<=range;z+=step){const wx=pos.x+x,wz=pos.z+z,h=tH(wx,wz,0);if(h<3||h>115)continue;const sx=tH(wx+170,wz,0)-tH(wx-170,wz,0),sz=tH(wx,wz+170,0)-tH(wx,wz-170,0);if(Math.hypot(sx,sz)>85)continue;const mesh=new THREE.Mesh(new THREE.PlaneGeometry(step*.96,step*.96),floodMat);mesh.rotation.x=-Math.PI/2;mesh.position.set(wx,Math.max(h+4,18),wz);floodRoot.add(mesh);}}
  // Parcelas de trigo en las llanuras habitables alrededor de las ciudades.
  const fieldRoot=new THREE.Group();scene.add(fieldRoot);const wheatGeo=new THREE.CylinderGeometry(1.1,.7,34,4);wheatGeo.translate(0,17,0);const wheatMat=new THREE.MeshStandardMaterial({color:0xb99a42,roughness:.9});const wheatHeadGeo=new THREE.SphereGeometry(2.2,5,4);wheatHeadGeo.translate(0,35,0);const wheatHeadMat=new THREE.MeshStandardMaterial({color:0xe1bd62,roughness:.85});
  function rebuildFields(){fieldRoot.clear();const stalks=[];for(const C of CITY){if(Math.hypot(C.x-pos.x,C.z-pos.z)>17000)continue;for(let p=0;p<4;p++){const ang=(C.ang||0)+p*Math.PI/2+.45,dist=C.R*2.8+2200+(p%2)*500,fx=C.x+Math.cos(ang)*dist,fz=C.z+Math.sin(ang)*dist;for(let n=0;n<170;n++){const gx=(n%17-8)*34+(Math.random()-.5)*18,gz=(Math.floor(n/17)-5)*34+(Math.random()-.5)*18,xx=fx+gx*Math.cos(ang)-gz*Math.sin(ang),zz=fz+gx*Math.sin(ang)+gz*Math.cos(ang),h=tH(xx,zz,0);if(h<15||h>900)continue;stalks.push([xx,h,zz,Math.random()*Math.PI*2]);}}}if(!stalks.length)return;const stems=new THREE.InstancedMesh(wheatGeo,wheatMat,stalks.length),heads=new THREE.InstancedMesh(wheatHeadGeo,wheatHeadMat,stalks.length),ob=new THREE.Object3D();stalks.forEach((q,i)=>{ob.position.set(q[0],q[1],q[2]);ob.rotation.set(0,q[3],0);ob.scale.set(1,1,1);ob.updateMatrix();stems.setMatrixAt(i,ob.matrix);heads.setMatrixAt(i,ob.matrix);});fieldRoot.add(stems,heads);}
  const riverRoot=new THREE.Group();scene.add(riverRoot);let riverX=1e12,riverZ=1e12;
  const riverMat=new THREE.MeshBasicMaterial({color:0x3f86b8,transparent:true,opacity:.9,side:THREE.DoubleSide,depthWrite:false});
  /* ríos: nacen en las montañas y bajan por la máxima pendiente hasta el mar */
  function rebuildRivers(cx,cz){
    while(riverRoot.children.length){const o=riverRoot.children.pop();o.geometry.dispose();}
    for(let i=0;i<14;i++){
      const a=seeded(i*7+((cx/9000)|0),((cz/9000)|0)+5)*6.283,r=3000+seeded(i+3,(cx/7000)|0)*30000;
      let x=cx+Math.cos(a)*r,z=cz+Math.sin(a)*r,h=tH(x,z,1);if(h<150||h>3000)continue;
      const P=[[x,h,z]];
      for(let k=0;k<170;k++){let bx=x,bz=z,bh=h;
        for(let d=0;d<8;d++){const an=d*.785,nx=x+Math.cos(an)*450,nz=z+Math.sin(an)*450,nh=tH(nx,nz,1);if(nh<bh){bh=nh;bx=nx;bz=nz;}}
        if(bh>=h)break;x=bx;z=bz;h=bh;P.push([x,h,z]);if(h<1.5)break;}
      if(P.length<12)continue;
      const vp=[],idx=[];
      for(let k=0;k<P.length;k++){const p0=P[Math.max(0,k-1)],p1=P[Math.min(P.length-1,k+1)],dx=p1[0]-p0[0],dz=p1[2]-p0[2],l=Math.hypot(dx,dz)||1,w=22+k*.7,nx=-dz/l*w,nz=dx/l*w,y=Math.max(P[k][1],0)+3;
        vp.push(P[k][0]+nx,y,P[k][2]+nz,P[k][0]-nx,y,P[k][2]-nz);if(k)idx.push(2*k-2,2*k-1,2*k,2*k-1,2*k+1,2*k);}
      const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(vp,3));g.setIndex(idx);riverRoot.add(new THREE.Mesh(g,riverMat));{const q=vp.slice();for(let k=0;k<q.length;k+=6){const mx=(q[k]+q[k+3])/2,mz=(q[k+2]+q[k+5])/2;for(const o of[0,3]){q[k+o]=mx+(q[k+o]-mx)*8;q[k+o+2]=mz+(q[k+o+2]-mz)*8;q[k+o+1]+=3;}}const fg2=new THREE.BufferGeometry();fg2.setAttribute('position',new THREE.Float32BufferAttribute(q,3));fg2.setIndex(idx);const fm2=new THREE.Mesh(fg2,floodMat);fm2.userData.fl=1;fm2.visible=false;riverRoot.add(fm2);}
    }
  }
  /* aviones entre ciudades cercanas */
  const planes=[],planeMat=new THREE.MeshStandardMaterial({color:0xeeeeee,roughness:.5});
  for(let i=0;i<6;i++){const g=new THREE.Group();g.add(new THREE.Mesh(new THREE.BoxGeometry(60,8,8),planeMat));g.add(new THREE.Mesh(new THREE.BoxGeometry(14,2,70),planeMat));const t=new THREE.Mesh(new THREE.BoxGeometry(10,12,2),planeMat);t.position.set(-26,6,0);g.add(t);g.visible=false;scene.add(g);planes.push({g,from:null,to:null,t:1,i,len:1});}
  function updatePlanes(dt){
    for(const p of planes){
      if(!p.to||p.t>=1){const near=CITY.filter(C=>Math.hypot(C.x-pos.x,C.z-pos.z)<250000);if(near.length<2){p.g.visible=false;continue;}
        const e=Math.floor(U.uTime.value/60);p.from=near[(seeded(p.i,e)*near.length)|0];let b=near[(seeded(p.i+9,e+3)*near.length)|0];if(b===p.from)b=near[(near.indexOf(b)+1)%near.length];
        p.to=b;p.t=0;p.len=Math.max(1,Math.hypot(b.x-p.from.x,b.z-p.from.z));}
      p.t+=dt*160/p.len;const t=Math.min(p.t,1),fa=apt(p.from),ta=apt(p.to),x=lerp(fa[0],ta[0],t),z=lerp(fa[1],ta[1],t),hd=Math.atan2(ta[1]-fa[1],ta[0]-fa[0]);
      p.g.visible=true;p.g.position.set(x,Math.max(0,tH(x,z,0))+6+Math.min(sm(0,.12,t),sm(0,.12,1-t))*(294+Math.sin(t*Math.PI)*1500),z);p.g.rotation.set(0,-hd,0);
    }
  }
  /* aurora polar en noches de latitudes altas */
  const aur=new THREE.Mesh(new THREE.PlaneGeometry(60000,9000),new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,uniforms:{uTime:U.uTime,uA:{value:0}},
    vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:'varying vec2 v;uniform float uTime,uA;void main(){float w=sin(v.x*18.+uTime*.6)*.5+sin(v.x*7.-uTime*.4)*.5;float b=smoothstep(0.,.35,v.y)*(1.-smoothstep(.45,1.,v.y));vec3 c=mix(vec3(.1,1.,.5),vec3(.6,.2,.9),v.y);gl_FragColor=vec4(c,b*(.45+.35*w)*uA);}'}));
  aur.frustumCulled=false;aur.renderOrder=5;aur.visible=false;scene.add(aur);
  function updateExtras(dt){
    const g0=Math.max(tH(pos.x,pos.z,0),0),ag=pos.y-g0;
    // A velocidades extremas no reconstruir geometría local en cada fotograma.
    // Se conserva la posición del último sector; al frenar se actualiza el entorno.
    if(!highSpeedTravel&&Math.hypot(pos.x-riverX,pos.z-riverZ)>14000){rebuildRivers(pos.x,pos.z);riverX=pos.x;riverZ=pos.z;}
    riverRoot.visible=!highSpeedTravel&&ag<60000;
    if(!highSpeedTravel){updatePlanes(dt);updateTrains(dt,ag);updateFires(dt,ag);updateHur(dt);}
    const lat=Math.abs(pos.z)/(SIZE/2),A=aur.material.uniforms.uA;A.value+=((lat>.55?U.uNight.value:0)-A.value)*(1-Math.exp(-dt*.5));
    aur.visible=A.value>.03;aur.position.set(pos.x,6500,pos.z+(pos.z<0?-1:1)*45000);
  }
  const trainRoot=new THREE.Group();scene.add(trainRoot);const trains=[];let trainX=1e12,trainZ=1e12;
  const railMat=new THREE.LineBasicMaterial({color:0x2b2b2b}),carMat=[0x8a2f2f,0x555e66].map(c=>new THREE.MeshStandardMaterial({color:c,roughness:.6}));
  /* trenes entre ciudades cercanas por tierra */
  function rebuildTrains(cx,cz){
    while(trainRoot.children.length){const o=trainRoot.children.pop();if(o.geometry)o.geometry.dispose();}trains.length=0;
    const near=CITY.filter(C=>Math.hypot(C.x-cx,C.z-cz)<120000);
    for(const A of near){
      if(trains.length>=6)break;let b=null,bd=1e12;
      for(const D of near){if(D===A)continue;const d=Math.hypot(D.x-A.x,D.z-A.z);if(d<bd&&d>6000){bd=d;b=D;}}
      if(!b||bd>90000)continue;
      const pts=[];let ok=true;for(let k=0;k<=60;k++){const t=k/60,x=lerp(A.x,b.x,t),z=lerp(A.z,b.z,t),h=tH(x,z,1);if(h<1){ok=false;break;}pts.push(new THREE.Vector3(x,h+2,z));}
      if(!ok)continue;
      trainRoot.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),railMat));
      const cars=[],rot=-Math.atan2(b.z-A.z,b.x-A.x);
      for(let j=0;j<5;j++){const m=new THREE.Mesh(new THREE.BoxGeometry(36,8,9),carMat[j?1:0]);m.rotation.y=rot;trainRoot.add(m);cars.push(m);}
      trains.push({A,B:b,t:Math.random(),dir:1,cars,len:bd});
    }
  }
  function updateTrains(dt,ag){
    if(Math.hypot(pos.x-trainX,pos.z-trainZ)>30000){rebuildTrains(pos.x,pos.z);trainX=pos.x;trainZ=pos.z;}
    trainRoot.visible=ag<30000;
    for(const T of trains){T.t+=dt*45/T.len*T.dir;if(T.t>1){T.t=1;T.dir=-1;}if(T.t<0){T.t=0;T.dir=1;}
      T.cars.forEach((m,j)=>{const tt=clamp(T.t-T.dir*j*42/T.len,0,1),x=lerp(T.A.x,T.B.x,tt),z=lerp(T.A.z,T.B.z,tt);m.position.set(x,Math.max(tH(x,z,1),0)+6,z);});}
  }
  /* huracán: espiral de nubes sobre el mar que levanta oleaje fuerte */
  const hur=new THREE.Mesh(new THREE.PlaneGeometry(40000,40000),new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,uniforms:{uTime:U.uTime},
    vertexShader:'varying vec2 v;void main(){v=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:'varying vec2 v;uniform float uTime;void main(){float r=length(v)*2.,a=atan(v.y,v.x);float s=sin(a*3.-log(r+.02)*7.+uTime*.6)*.5+.5;float m=smoothstep(1.,.15,r)*smoothstep(0.,.08,r);gl_FragColor=vec4(vec3(.9,.93,.97),m*(.25+.55*s));}'}));
  hur.rotation.x=-Math.PI/2;hur.renderOrder=4;hur.visible=false;hur.frustumCulled=false;scene.add(hur);
  let hurX=0,hurZ=0,hurCX=1e12,hurCZ=1e12;
  function updateHur(dt){
    if(Math.hypot(pos.x-hurCX,pos.z-hurCZ)>70000){hurCX=pos.x;hurCZ=pos.z;hur.visible=false;
      for(let k=0;k<30;k++){const a=seeded(k*5+((pos.x/30000)|0),((pos.z/30000)|0)+2)*6.283,r=25000+seeded(k,(pos.x/20000)|0)*40000,x=pos.x+Math.cos(a)*r,z=pos.z+Math.sin(a)*r;
        if(tH(x,z,0)<-30&&tH(x+8000,z,0)<-30&&tH(x-8000,z,0)<-30){hurX=x;hurZ=z;hur.visible=true;break;}}}
    if(hur.visible){hurX+=dt*12;hurZ+=dt*5;hur.position.set(hurX,3200,hurZ);if(Math.hypot(pos.x-hurX,pos.z-hurZ)<22000)U.uSea.value=Math.max(U.uSea.value,3);}
  }
  /* incendios forestales en verano o sequía */
  const fires=[];
  for(let i=0;i<6;i++){const g=new THREE.Group(),c=new THREE.Mesh(new THREE.ConeGeometry(14,60,6),new THREE.MeshBasicMaterial({color:0xff7a1a}));c.position.y=30;g.add(c);
    const sm=new THREE.Mesh(new THREE.CylinderGeometry(20,70,900,8),new THREE.MeshBasicMaterial({color:0x4a4846,transparent:true,opacity:.28,depthWrite:false}));sm.position.y=480;g.add(sm);g.visible=false;scene.add(g);fires.push({g,c,ok:false});}
  function updateFires(dt,ag){
    const m=climateModes[climateIndex],on=(seasonIndex===1||m.drought)&&!m.rain&&ag<4000;
    fires.forEach((f,i)=>{
      if(!on){f.g.visible=false;f.ok=false;return;}
      if(f.ok&&Math.hypot(f.g.position.x-pos.x,f.g.position.z-pos.z)>4500)f.ok=false;
      if(!f.ok){for(let k=0;k<4;k++){const a=Math.random()*6.283,r=800+Math.random()*3000,x=pos.x+Math.cos(a)*r,z=pos.z+Math.sin(a)*r,y=tH(x,z,1);
        if(y>3&&['forest','jungle','maple','savanna','plain'].includes(biomeAt(x,z))&&!CITY.some(C=>Math.hypot(x-C.x,z-C.z)<C.R*2.3)){f.g.position.set(x,y,z);f.ok=true;break;}}}
      f.g.visible=f.ok;if(f.ok)f.c.scale.set(1+Math.sin(U.uTime.value*9+i)*.2,1+Math.sin(U.uTime.value*7+i*2)*.3,1);
    });
  }
  let quakeAmp=0,flash=0,tsunamiActive=false,tsunamiAge=0,tsunamiX=0,tsunamiZ=0,tsunamiBase=0;
  const tsunamiRings=[0,22,44].map((delay)=>{const ring=new THREE.Mesh(new THREE.RingGeometry(.94,1,128),new THREE.MeshBasicMaterial({color:0xb9f7ff,transparent:true,opacity:.72,side:THREE.DoubleSide,depthWrite:false}));ring.rotation.x=-Math.PI/2;ring.visible=false;ring.renderOrder=4;scene.add(ring);return{mesh:ring,delay};});
  function nearestOcean(x,z){let best=null;for(let r=0;r<=36000&&!best;r+=1200){for(let q=0;q<32;q++){const a=q*Math.PI*2/32,xx=x+Math.cos(a)*r,zz=z+Math.sin(a)*r;if(tH(xx,zz,0)<-35){best=[xx,zz];break;}}}return best||[x,z];}
  function startTsunami(x=pos.x,z=pos.z){const sea=nearestOcean(x,z);tsunamiX=sea[0];tsunamiZ=sea[1];tsunamiAge=0;tsunamiBase=U.uLvl.value;tsunamiActive=true;TU.uTsunamiCenter.value.set(tsunamiX,tsunamiZ);TU.uTsunamiAge.value=0;TU.uTsunamiActive.value=1;tsunamiRings.forEach(r=>{r.mesh.visible=false;r.mesh.position.set(tsunamiX,Math.max(1,U.uLvl.value+1),tsunamiZ);});}
  const boltPos=new Float32Array(36),boltGeo=new THREE.BufferGeometry();boltGeo.setAttribute('position',new THREE.BufferAttribute(boltPos,3));
  const bolt=new THREE.Line(boltGeo,new THREE.LineBasicMaterial({color:0xdfe8ff}));bolt.frustumCulled=false;bolt.visible=false;scene.add(bolt);
  const quakeBtn=document.createElement('button');quakeBtn.className='chip';quakeBtn.textContent='🌋 Desastres';climateBtn.parentNode.appendChild(quakeBtn);

  /* ===== MENÚ DE DESASTRES + BANDERAS (v10) ===== */
  const FLAGPOS=[[1,438,146],[2,70,155],[3,31,67],[4,97,75],[5,206,159],[6,142,50],[7,181,51],[8,281,111],[9,40,115],[10,76,42],[11,258,135],[12,107,121],[13,48,16],[14,58,308],[15,227,487],[16,134,444],[17,89,494],[18,227,440],[19,118,195],[20,163,370],[21,471,487],[22,166,282],[23,274,245],[24,67,223],[25,221,362],[26,250,360],[27,170,327],[28,419,382],[29,221,298],[30,198,392],[31,20,188],[32,296,23],[33,404,497],[34,293,55],[35,391,294],[36,81,406],[37,255,38],[38,319,80],[39,319,345],[40,364,326],[41,391,335],[42,433,342],[43,411,464],[44,472,434],[45,470,370],[46,499,383],[47,337,260],[48,176,476],[49,412,430],[51,280,498],[52,312,132],[53,354,501],[54,26,429],[55,280,380],[56,254,63],[57,190,105],[58,189,244],[59,311,500],[60,335,423]];
  const fxList=[];let fxT=performance.now();
  (function fxLoop(){const n=performance.now(),dt=Math.min(.1,(n-fxT)/1000);fxT=n;for(let i=fxList.length-1;i>=0;i--)if(fxList[i](dt,n/1000)===false)fxList.splice(i,1);requestAnimationFrame(fxLoop);})();
  const gH=(x,z)=>Math.max(tH(x,z,0),0);
  const RR=()=>Math.max(2500,pos.y*.6);
  const mkPts=(n,col,size,op)=>{const g=new THREE.BufferGeometry(),p=new Float32Array(n*3);g.setAttribute('position',new THREE.BufferAttribute(p,3));const o=new THREE.Points(g,new THREE.PointsMaterial({color:col,size,transparent:true,opacity:op,depthWrite:false,blending:THREE.AdditiveBlending,sizeAttenuation:true}));o.frustumCulled=false;scene.add(o);return {o,p,g,n};};
  const done=(o)=>{scene.remove(o);o.geometry.dispose();o.material.dispose();};
  function dMeteor(){const R=RR();st.textContent='☄️ Lluvia de meteoritos';for(let k=0;k<9;k++){setTimeout(()=>{const tx=pos.x+(Math.random()-.5)*R*5,tz=pos.z+(Math.random()-.5)*R*5,ty=gH(tx,tz),h0=ty+R*14;
    const m=new THREE.Mesh(new THREE.SphereGeometry(R*.05,10,8),new THREE.MeshBasicMaterial({color:0xffb050}));m.position.set(tx+R*4,h0,tz+R*2);scene.add(m);let t=0;
    fxList.push((dt)=>{t+=dt;const f=Math.min(1,t/1.8);m.position.set(tx+R*4*(1-f),h0+(ty-h0)*f,tz+R*2*(1-f));if(f<1)return true;scene.remove(m);
      const ball=new THREE.Mesh(new THREE.SphereGeometry(R*.1,14,10),new THREE.MeshBasicMaterial({color:0xff7a20,transparent:true,opacity:.95,depthWrite:false}));ball.position.set(tx,ty+R*.05,tz);scene.add(ball);
      const ring=new THREE.Mesh(new THREE.RingGeometry(.9,1,48),new THREE.MeshBasicMaterial({color:0xffe0a0,transparent:true,opacity:.8,side:2,depthWrite:false}));ring.rotation.x=-Math.PI/2;ring.position.set(tx,ty+30,tz);scene.add(ring);
      quakeAmp=Math.max(quakeAmp,.6);if(tH(tx,tz,0)<=0)startTsunami(tx,tz);let a=0;
      fxList.push((dt2)=>{a+=dt2;const q=a/4;ball.scale.setScalar(1+q*3);ball.material.opacity=Math.max(0,.95-q);ring.scale.setScalar(R*.2+q*R*3.5);ring.material.opacity=Math.max(0,.8-q);if(q<1)return true;scene.remove(ball);scene.remove(ring);return false;});return false;});},k*900+Math.random()*500);}}
  function dFire(){const R=RR(),n=180,f=mkPts(n,0xff5a12,R*.045,.95),sm=mkPts(120,0x555555,R*.07,.35);sm.o.material.blending=THREE.NormalBlending;const cx=pos.x,cz=pos.z,ph=[];for(let i=0;i<n;i++)ph.push([Math.random()*6.28,Math.random(),Math.random()]);let t=0;st.textContent='🔥 Incendio forestal en expansión';
    fxList.push((dt)=>{t+=dt;const rad=R*(.4+Math.min(t,40)*.06);for(let i=0;i<n;i++){const [a,r,w]=ph[i],x=cx+Math.cos(a)*r*rad,z=cz+Math.sin(a)*r*rad;f.p.set([x,gH(x,z)+R*.03+Math.abs(Math.sin(t*5+w*9))*R*.08,z],i*3);}
      for(let i=0;i<120;i++){const [a,r,w]=ph[i],x=cx+Math.cos(a)*r*rad,z=cz+Math.sin(a)*r*rad;sm.p.set([x+t*R*.02,gH(x,z)+R*.2+((t*R*.12+w*R*.9)%(R*1.2)),z],i*3);}
      f.g.attributes.position.needsUpdate=sm.g.attributes.position.needsUpdate=true;f.o.material.opacity=.7+Math.sin(t*14)*.25;if(t<50)return true;done(f.o);done(sm.o);return false;});}
  function dStorm(typhoon){const R=RR()*(typhoon?1.5:1),n=700,v=mkPts(n,typhoon?0xbfd8ff:0xe6e6e6,R*.06,.8);let t=0;const dir=Math.random()*6.28,cx=pos.x-Math.cos(dir)*R*6,cz=pos.z-Math.sin(dir)*R*6;st.textContent=typhoon?'🌀 Tifón avanzando':'🌀 Huracán avanzando';
    fxList.push((dt)=>{t+=dt;const x0=cx+Math.cos(dir)*R*.18*t,z0=cz+Math.sin(dir)*R*.18*t;for(let i=0;i<n;i++){const u=i/n,r=R*.15+u*R*3,a=u*14+t*(1.6-u),h=R*.1+(1-u)*R*1.2;v.p.set([x0+Math.cos(a)*r,gH(x0,z0)+h+R*.3,z0+Math.sin(a)*r],i*3);}
      v.g.attributes.position.needsUpdate=true;if(Math.hypot(pos.x-x0,pos.z-z0)<R*4)U.uLvl.value=Math.max(U.uLvl.value,typhoon?7:5);if(t<70)return true;done(v.o);return false;});}
  const DIS=[['🌊 Tsunamis',()=>{startTsunami(pos.x,pos.z);st.textContent='🌊 Tsunami: ola en propagación';}],['🏚 Terremotos',()=>{quakeAmp=1;st.textContent='🏚 Terremoto';}],['🌀 Huracanes',()=>dStorm(false)],['🌪 Tifones',()=>dStorm(true)],['☄️ Meteoritos',dMeteor],['🌧 Inundaciones',()=>{U.uLvl.value=Math.max(U.uLvl.value,8);st.textContent='🌧 Inundación: el agua sube';}],['🔥 Incendios forestales',dFire]];
  const disPanel=document.createElement('div');disPanel.style.cssText='display:none;position:fixed;z-index:10030;left:50%;transform:translateX(-50%);bottom:calc(env(safe-area-inset-bottom,0px) + 70px);padding:10px;border:1px solid #ff9a5c;border-radius:12px;background:rgba(24,10,5,.96);color:#fff;font:14px system-ui;box-shadow:0 8px 26px #000a;';
  disPanel.innerHTML='<b style="display:block;margin-bottom:6px;color:#ffb27a">Menú de desastres</b>';
  DIS.forEach(([t,fn])=>{const b=document.createElement('button');b.textContent=t;b.style.cssText='display:block;width:100%;margin:4px 0;padding:8px 12px;text-align:left;border:1px solid #7a4a30;border-radius:8px;background:#3a1c10;color:#fff;font-size:14px';b.onclick=()=>{fn();disPanel.style.display='none';};disPanel.appendChild(b);});
  document.body.appendChild(disPanel);quakeBtn.onclick=()=>{disPanel.style.display=disPanel.style.display==='none'?'block':'none';};
  /* Banderas sobre cada territorio con animación de rebote */
  const flagBtn=document.createElement('button');flagBtn.className='chip';flagBtn.textContent='🚩 Banderas';climateBtn.parentNode.appendChild(flagBtn);
  let flagSp=null,flagOn=false,flagT0=0;
  flagBtn.onclick=()=>{flagOn=!flagOn;flagBtn.style.background=flagOn?'rgba(255,190,0,.5)':'';
    if(!flagSp){flagSp=FLAGPOS.map(([k,tx,ty],ix)=>{const nat=META.K[k-1],m=kingdomFlagMaterial(nat),sp=new THREE.Sprite(new THREE.SpriteMaterial({map:m.map,transparent:true,depthTest:false,fog:false}));sp.renderOrder=30;sp.frustumCulled=false;
      const x=((tx+.5+PAD)/G-.5)*SIZE,z=((511-ty+.5+PAD)/G-.5)*SIZE;sp.userData={x,z,ix};scene.add(sp);return sp;});
      fxList.push((dt,t)=>{for(const sp of flagSp){sp.visible=flagOn;if(!flagOn)continue;const u=sp.userData,y=gH(u.x,u.z)+1500,d=Math.hypot(u.x-pos.x,y-pos.y,u.z-pos.z),e=Math.max(0,Math.min(1,(t-flagT0-u.ix*.04)*2.2)),b=1+1.7*Math.pow(e-1,3)+.7*Math.pow(e-1,2),sw=1+Math.sin(t*3+u.ix)*.05;
        sp.position.set(u.x,y,u.z);const h=d*.05*b*sw;sp.scale.set(h*1.5,h,1);sp.material.rotation=Math.sin(t*2.2+u.ix)*.07;}return true;});}
    flagT0=performance.now()/1000;};

  {/* ===== GUERRA v10: ejércitos, combates, comandantes y buques ===== */
  const WP=window.WORLD.WP;const w2=(tx,ty)=>[((tx+.5+PAD)/G-.5)*SIZE,((511-ty+.5+PAD)/G-.5)*SIZE];
  const NS=14,NT=5,NA=FLAGPOS.length,SPD=9000;
  const mkIM=(g,n)=>{const m=new THREE.InstancedMesh(g,new THREE.MeshStandardMaterial({color:0xffffff,roughness:.7,flatShading:true}),n);m.frustumCulled=false;scene.add(m);return m;};
  const imS=mkIM(new THREE.BoxGeometry(40,100,40),NA*NS),imT=mkIM(new THREE.BoxGeometry(210,60,120),NA*NT),imU=mkIM(new THREE.BoxGeometry(90,40,80),NA*NT);
  const cc=new THREE.Color(),M4=new THREE.Matrix4(),QQ=new THREE.Quaternion(),V3=new THREE.Vector3(),VS=new THREE.Vector3(),YA=new THREE.Vector3(0,1,0);
  const txt=(t,col)=>{const c=document.createElement('canvas');c.width=256;c.height=72;const x=c.getContext('2d');x.font='700 36px system-ui';x.textAlign='center';x.textBaseline='middle';x.lineWidth=7;x.strokeStyle='#000c';x.strokeText(t,128,38);x.fillStyle=col;x.fillText(t,128,38);const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthTest:false,fog:false}));sp.renderOrder=32;sp.frustumCulled=false;sp.visible=false;scene.add(sp);return sp;};
  
    /* ===== CUARTELES: bases militares con puerto de guerra ===== */
    const BASES=[[1,504,335,503,335,1],[1,412,299,411,299,1],[2,56,164,56,165,0],[3,58,95,61,95,0],[4,79,95,78,95,0],[5,176,192,175,193,1],[5,248,160,249,160,1],[6,151,124,150,124,1],[6,117,48,116,48,1],[7,187,42,187,41,0],[8,303,319,302,320,1],[8,375,302,377,300,1],[9,55,156,55,157,1],[9,58,96,61,96,1],[10,64,87,65,88,0],[11,248,159,249,159,0],[12,103,153,102,153,0],[13,5,47,4,47,1],[13,95,9,98,9,1],[14,59,343,61,342,1],[14,83,265,82,265,1],[15,250,464,253,464,1],[15,256,504,255,504,1],[16,128,421,127,419,1],[16,175,416,177,414,1],[17,32,511,49,456,1],[17,135,511,132,423,1],[18,250,463,253,463,0],[19,174,192,173,192,1],[19,104,153,103,154,1],[20,163,385,162,385,0],[21,432,464,431,465,1],[21,429,505,428,505,1],[22,145,311,144,311,1],[22,167,247,164,247,1],[23,264,367,266,367,1],[23,327,241,328,242,1],[24,69,210,68,210,0],[25,247,397,247,398,0],[26,248,403,248,404,0],[27,183,351,183,352,0],[28,424,360,424,359,0],[29,191,352,191,353,1],[29,255,291,260,288,1],[30,208,405,207,405,0],[31,55,164,54,164,1],[31,18,237,17,237,1],[32,275,39,274,39,0],[33,407,482,407,481,0],[34,276,71,275,71,0],[35,406,303,406,302,0],[36,48,423,47,423,1],[36,127,422,127,419,1],[37,242,38,241,38,0],[38,343,103,345,102,0],[39,319,371,319,372,0],[40,376,303,378,302,0],[41,392,343,395,342,0],[42,451,343,450,344,0],[43,400,448,400,445,0],[44,432,463,431,463,1],[44,443,400,442,400,1],[45,443,399,442,399,0],[46,504,342,501,342,0],[47,328,241,328,242,0],[48,199,425,199,422,1],[48,136,511,132,423,1],[49,400,447,400,445,0],[51,269,488,268,489,0],[52,352,128,354,126,0],[53,388,504,387,504,0],[54,48,424,47,424,1],[54,39,385,40,386,1],[55,288,369,287,369,0],[56,257,79,256,79,0],[57,185,127,187,126,0],[58,168,238,166,236,0],[59,288,511,272,511,0],[60,269,487,268,487,1],[60,264,423,265,423,1]],BS={};BASES.forEach(b=>{if(!BS[b[0]])BS[b[0]]=w2(b[1],b[2]);});
    const bP=[],bC=[];const bc=new THREE.Color(),BL=[];
    const add=(x,y,z,sx,sy,sz,yaw,hex)=>{bP.push([x,y,z,sx,sy,sz,yaw]);bC.push(hex);};
    BASES.forEach(([k,tx,ty,px,py,big])=>{const c=w2(tx,ty),p=w2(px,py),gy=gH(c[0],c[1]),yaw=Math.atan2(p[1]-c[1],p[0]-c[0]),cs=Math.cos(yaw),sn=Math.sin(yaw),L=(u,v)=>[c[0]+u*cs-v*sn,c[1]+u*sn+v*cs],S=big?1.25:1,pd=L(0,0);
      add(pd[0],gy-40,pd[1],5200*S,140,3600*S,-yaw,0x7a7c7e);
      [[-1500,-1100],[-1500,-300],[-1500,500],[-1500,1300]].forEach(([u,v])=>{const q=L(u*S,v*S);add(q[0],gy+150,q[1],1000*S,260,300*S,-yaw,0x59634a);});
      let q=L(700*S,-900*S);add(q[0],gy+280,q[1],1200*S,420,760*S,-yaw,0x8d9298);
      q=L(700*S,900*S);add(q[0],gy+300,q[1],1100*S,440,700*S,-yaw,0x8d9298);
      q=L(-300*S,0);add(q[0],gy+520,q[1],130,900,130,-yaw,0xcfd3d6);add(q[0],gy+1020,q[1],520,60,520,-yaw,0xd23b2b);
      [[200,1500],[200,-1500]].forEach(([u,v])=>{const w_=L(u*S,v*S);add(w_[0],gy+210,w_[1],300,300,300,-yaw,0x9a9a42);});
      [[0,1850],[0,-1850]].forEach(([u,v])=>{const w_=L(u*S,v*S);add(w_[0],gy+90,w_[1],5200*S,100,24,-yaw,0x3d4348);});
      const pl=Math.min(Math.hypot(p[0]-c[0],p[1]-c[1])+1200,9000),pe=L(2600*S+pl/2,0);add(pe[0],8,pe[1],pl,50,360,-yaw,0x6e6a62);
      [-1,1].forEach((sd,i)=>{const sh=L(2600*S+pl*.55,sd*520),sh2=L(2600*S+pl*.55,sd*520);add(sh[0],14,sh[1],1700,150,330,-yaw,0x58626e);const br2=L(2600*S+pl*.55-350,sd*520);add(br2[0],150,br2[1],360,200,250,-yaw,0xcfd5dc);});
      const fl=new THREE.Sprite(new THREE.SpriteMaterial({map:kingdomFlagMaterial(META.K[k-1]).map,transparent:true,depthTest:false,fog:false}));fl.renderOrder=29;fl.frustumCulled=false;scene.add(fl);
      const lb=txt('🪖 Cuartel · '+META.K[k-1][0].replace(/^(Republica|República|Imperio|Reino|Gran|Nuevo|Sacro|Pueblo|Santo|Perfectura|Ducado)( [A-Za-zé]+)? ?(de |De |del )?/,'').slice(0,18),'#ffd9a0');BL.push({k,c,gy,fl,lb});});
    const bIM=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),new THREE.MeshStandardMaterial({color:0xffffff,roughness:.85,flatShading:true}),bP.length);
    bP.forEach((q,i)=>{V3.set(q[0],q[1],q[2]);QQ.setFromAxisAngle(YA,q[6]);VS.set(q[3],q[4],q[5]);M4.compose(V3,QQ,VS);bIM.setMatrixAt(i,M4);bc.setHex(bC[i]);bIM.setColorAt(i,bc);});
    bIM.instanceMatrix.needsUpdate=true;bIM.frustumCulled=false;scene.add(bIM);
    let baseMode=false,baseIx=-1;
    fxList.push(()=>{for(const b of BL){const d=Math.hypot(b.c[0]-pos.x,b.gy-pos.y,b.c[1]-pos.z),sh=d<2500000;b.fl.visible=sh;b.lb.visible=sh&&baseMode;if(!sh)continue;b.fl.position.set(b.c[0],b.gy+1700,b.c[1]);b.fl.scale.set(d*.04,d*.026,1);b.lb.position.set(b.c[0],b.gy+1700+d*.03,b.c[1]);b.lb.scale.set(d*.14,d*.04,1);}return true;});
    const cuBtn=document.createElement('button');cuBtn.className='chip';cuBtn.textContent='🪖 Cuartel';
    cuBtn.onclick=()=>{baseIx++;if(baseIx>=BL.length){baseIx=-1;baseMode=false;cuBtn.style.background='';st.textContent='🪖 Cuarteles ocultos';return;}baseMode=true;cuBtn.style.background='rgba(120,200,90,.5)';const b=BL[baseIx];pos.set(b.c[0]+4200,b.gy+3200,b.c[1]+4200);st.textContent='🪖 Cuartel '+(baseIx+1)+'/'+BL.length+' · '+META.K[b.k-1][0];};
    const ARM={},armies=FLAGPOS.map(([k,tx,ty],ai)=>{const h=BS[k]||w2(tx,ty),nat=META.K[k-1];cc.setRGB(nat[1]/255,nat[2]/255,nat[3]/255);
    const A={k,ai,home:h,x:h[0],z:h[1],hd:0,tgt:null,m:'walk',vis:true,off:[],busy:false,w:0,sd:0};
    for(let i=0;i<NS+NT;i++){const an=Math.random()*6.28,r=Math.sqrt(Math.random())*(i<NS?2200:1500);A.off.push([Math.cos(an)*r,Math.sin(an)*r]);}
    for(let i=0;i<NS;i++)imS.setColorAt(ai*NS+i,cc);for(let i=0;i<NT;i++){imT.setColorAt(ai*NT+i,cc);imU.setColorAt(ai*NT+i,cc);}
    A.flag=new THREE.Sprite(new THREE.SpriteMaterial({map:kingdomFlagMaterial(nat).map,transparent:true,depthTest:false,fog:false}));A.flag.renderOrder=31;A.flag.frustumCulled=false;A.flag.visible=false;scene.add(A.flag);
    A.crown=txt('♛ Comandante','#ffd23c');
    A.ship=new THREE.Group();const hl=new THREE.Mesh(new THREE.BoxGeometry(1800,150,420),new THREE.MeshStandardMaterial({color:0x66707c,roughness:.8}));hl.position.y=75;const br=new THREE.Mesh(new THREE.BoxGeometry(380,220,300),new THREE.MeshStandardMaterial({color:0xcfd5dc}));br.position.set(-600,250,0);A.ship.add(hl,br);A.ship.visible=false;scene.add(A.ship);
    A.lbl=txt('⚓ Esperando buque','#8fd8ff');
    ARM[k]=A;return A;});
  const FXN=480,fx=mkPts(FXN,0xff9a3a,150,.95);for(let i=0;i<FXN;i++)fx.p.set([0,-1e7,0],i*3);
  const conf=[];let warOn=false,spawnT=0,stT=0;
  function mkConf(){const used=new Set(conf.flatMap(c=>[c.A.k,c.B.k])),c0=WP.filter(p=>ARM[p[0]]&&ARM[p[1]]&&!used.has(p[0])&&!used.has(p[1]));if(!c0.length)return;
    const p=c0[Math.random()*c0.length|0],A=ARM[p[0]],B=ARM[p[1]],pa=w2(p[2],p[3]),pb=w2(p[4],p[5]),M=[(pa[0]+pb[0])/2,(pa[1]+pb[1])/2],dl=Math.hypot(pa[0]-pb[0],pa[1]-pb[1])||1,ux=(pa[0]-pb[0])/dl,uz=(pa[1]-pb[1])/dl;
    A.tgt=[M[0]+ux*1800,M[1]+uz*1800];B.tgt=[M[0]-ux*1800,M[1]-uz*1800];A.busy=B.busy=true;
    const bc=new THREE.Mesh(new THREE.CylinderGeometry(260,260,70000,8,1,true),new THREE.MeshBasicMaterial({color:0xff2a1a,transparent:true,opacity:.55,depthWrite:false,blending:THREE.AdditiveBlending,side:2}));bc.frustumCulled=false;bc.visible=false;scene.add(bc);
    const rg=new THREE.Mesh(new THREE.RingGeometry(.9,1,40),new THREE.MeshBasicMaterial({color:0xff4a2a,transparent:true,opacity:.8,side:2,depthWrite:false}));rg.rotation.x=-Math.PI/2;rg.visible=false;scene.add(rg);
    conf.push({A,B,M,ph:0,t:0,age:0,slot:0,bc,rg,lb:txt('⚔ COMBATE','#ff6a5a')});}
  const endConf=c=>{c.A.tgt=c.A.home;c.B.tgt=c.B.home;c.ph=4;c.bc.visible=c.rg.visible=c.lb.visible=false;};
  function step(A,dt){if(!A.tgt)return true;const dx=A.tgt[0]-A.x,dz=A.tgt[1]-A.z,d=Math.hypot(dx,dz);if(d<500){if(A.m!=='walk'){A.m='walk';A.vis=true;A.ship.visible=false;A.lbl.visible=false;}return true;}
    const f=Math.min(d,SPD*dt)/d,nx=A.x+dx*f,nz=A.z+dz*f;
    if(A.m==='walk'){if(tH(nx,nz,0)<=1){A.m='wait';A.w=0;A.ship.visible=true;A.ship.position.set(A.x,8,A.z);A.ship.rotation.y=-Math.atan2(dz,dx);}else{A.x=nx;A.z=nz;A.hd=Math.atan2(dz,dx);}}
    else if(A.m==='wait'){A.w+=dt;if(A.w>8){A.m='sail';A.vis=false;A.sd=0;}}
    else{A.x=nx;A.z=nz;A.sd+=SPD*dt;A.hd=Math.atan2(dz,dx);A.ship.position.set(A.x,8,A.z);A.ship.rotation.y=-A.hd;if(A.sd>3000&&tH(A.x,A.z,0)>1){A.m='walk';A.vis=true;A.ship.visible=false;}}
    return false;}
  fxList.push((dt,t)=>{
    if(warOn){spawnT-=dt;if(spawnT<=0&&conf.length<5){mkConf();spawnT=1.5;}}
    for(let i=conf.length-1;i>=0;i--){const c=conf[i];c.age+=dt;
      if(c.ph===0){const a=step(c.A,dt),b=step(c.B,dt);if(a&&b){c.ph=3;c.t=0;c.bc.visible=c.rg.visible=c.lb.visible=true;c.slot=i;}if(c.age>420)endConf(c);}
      else if(c.ph===3){c.t+=dt;if(c.t>30||!warOn)endConf(c);}
      else if(c.ph===4){const a=step(c.A,dt),b=step(c.B,dt);if(a&&b||c.age>700){c.A.busy=c.B.busy=false;scene.remove(c.bc);scene.remove(c.rg);scene.remove(c.lb);conf.splice(i,1);}}}
    const fight=new Set();
    conf.forEach((c,ci)=>{if(c.ph===3){fight.add(c.A.k);fight.add(c.B.k);const y=gH(c.M[0],c.M[1]);c.bc.position.set(c.M[0],y+35000,c.M[1]);c.rg.position.set(c.M[0],y+60,c.M[1]);c.rg.scale.setScalar(2500+Math.abs(Math.sin(t*3))*2500);c.rg.material.opacity=.4+.4*Math.abs(Math.sin(t*3));
      const dd=Math.hypot(c.M[0]-pos.x,y-pos.y,c.M[1]-pos.z);c.lb.visible=true;c.lb.position.set(c.M[0],y+3000,c.M[1]);c.lb.scale.set(dd*.1,dd*.028,1);
      for(let j=0;j<60;j++){const an=Math.random()*6.28,r=Math.random()*2600;fx.p.set([c.M[0]+Math.cos(an)*r,gH(c.M[0],c.M[1])+30+Math.random()*260,c.M[1]+Math.sin(an)*r],(ci*60+j)*3);}}
      else for(let j=0;j<60;j++)fx.p.set([0,-1e7,0],(ci*60+j)*3);});
    for(let j=conf.length*60;j<FXN;j++)fx.p.set([0,-1e7,0],j*3);fx.g.attributes.position.needsUpdate=true;
    for(const A of armies){const near=Math.hypot(A.x-pos.x,A.z-pos.z)<700000,ft=fight.has(A.k);
      if(near||A.flag.visible){const gy=gH(A.x,A.z);
        for(let i=0;i<NS+NT;i++){const o=A.off[i],j=ft?Math.sin(t*4+i*1.7)*180:0,x=A.x+o[0]+j,z=A.z+o[1]+Math.cos(t*3+i)*(ft?180:0),y=gH(x,z);
          if(i<NS){V3.set(x,y+50,z);VS.setScalar(A.vis?1:0);QQ.identity();M4.compose(V3,QQ,VS);imS.setMatrixAt(A.ai*NS+i,M4);}
          else{const k2=i-NS;QQ.setFromAxisAngle(YA,-A.hd);V3.set(x,y+30,z);VS.setScalar(A.vis?1:0);M4.compose(V3,QQ,VS);imT.setMatrixAt(A.ai*NT+k2,M4);V3.set(x,y+85,z);M4.compose(V3,QQ,VS);imU.setMatrixAt(A.ai*NT+k2,M4);}}
        const show=warOn;A.flag.visible=A.crown.visible=show&&near;
        if(show&&near){const d=Math.hypot(A.x-pos.x,gy-pos.y,A.z-pos.z);A.flag.position.set(A.x,gy+900,A.z);A.flag.scale.set(d*.045,d*.03,1);A.crown.position.set(A.x,gy+900+d*.032,A.z);A.crown.scale.set(d*.1,d*.028,1);}
        if(A.m==='wait'){A.lbl.visible=true;A.lbl.position.set(A.x,gy+1800,A.z);const d=Math.hypot(A.x-pos.x,gy-pos.y,A.z-pos.z);A.lbl.scale.set(d*.12,d*.034,1);}else A.lbl.visible=false;}}
    imS.instanceMatrix.needsUpdate=imT.instanceMatrix.needsUpdate=imU.instanceMatrix.needsUpdate=true;
    stT-=dt;if(warOn&&stT<=0){stT=1;st.textContent='⚔ Guerra: '+conf.filter(c=>c.ph===3).length+' combates · '+conf.length+' frentes';}
    return true;});
  const warBtn=document.createElement('button');warBtn.className='chip';warBtn.textContent='⚔ Iniciar guerra';
  warBtn.onclick=()=>{warOn=!warOn;warBtn.textContent=warOn?'☮ Terminar guerra':'⚔ Iniciar guerra';warBtn.style.background=warOn?'rgba(255,60,40,.5)':'';if(!warOn)st.textContent='☮ Guerra terminada';};
  const secs=[...document.querySelectorAll('#wosMenu .sec')];(secs[2]||climateBtn.parentNode).appendChild(warBtn);(secs[2]||climateBtn.parentNode).appendChild(cuBtn);if(secs[3]){secs[3].appendChild(quakeBtn);secs[3].appendChild(flagBtn);}
  }
  const leafN=450,leafPos=new Float32Array(leafN*3),leafGeo=new THREE.BufferGeometry(),tmpC=new THREE.Color();
  for(let i=0;i<leafN;i++)leafPos.set([(Math.random()-.5)*700,Math.random()*120,(Math.random()-.5)*700],i*3);
  leafGeo.setAttribute('position',new THREE.BufferAttribute(leafPos,3));
  const leafFx=new THREE.Points(leafGeo,new THREE.PointsMaterial({color:0xc9742a,size:3.2,transparent:true,opacity:.9,sizeAttenuation:true}));leafFx.frustumCulled=false;leafFx.visible=false;scene.add(leafFx);
  function seasonPhysics(dt,mode){
    const si=seasonIndex,K=r=>1-Math.exp(-dt*r),g0=Math.max(tH(pos.x,pos.z,0),0),ag=pos.y-g0,mv=(o,t,r)=>{o.value+=(t-o.value)*K(r);};
    mv(U.uSnow,((si===3&&seasonClock>6)||mode.snow)?1:0,.09);
    mv(U.uHeat,Math.min(1,(si===1?1:si===0?.25:0)+(mode.drought?.6:0)),.1);
    mv(U.uAut,si===2?1:si===3?.35:0,.1);
    mv(treeBare,si===3?1:si===2?Math.min(.75,seasonClock/95):0,.15);
    tmpC.setRGB(...[[.85,1.15,.8],[1,1,1],[2.8,1.05,.3],[1.15,1,.9]][si]);mR.material.color.lerp(tmpC,K(.4));
    tmpC.setRGB(...(si===3?[1.25,1.3,1.4]:[1,1,1]));mP.material.color.lerp(tmpC,K(.4));
    mv(U.uSea,mode.storm?2.6:mode.rain?1.5:1,.25);
    /* inundación: la lluvia sube el nivel del agua y el drenaje lo baja; cubre todo el terreno por debajo del nivel */
    const rate=mode.storm?.07:mode.rain?.035:0,melt=si===0?.09:0,L=U.uLvl.value;
    U.uLvl.value=clamp(L+dt*(rate+melt)-dt*(.05+L*.025)*(mode.storm?.4:1),0,mode.storm?14:9);
    leafFx.visible=si===2&&ag<900;
    if(leafFx.visible){leafFx.position.set(pos.x,g0,pos.z);for(let i=0;i<leafN;i++){let y=leafPos[i*3+1]-dt*(1.2+(i%5)*.3);if(y<0)y+=120;leafPos[i*3+1]=y;leafPos[i*3]+=Math.sin(U.uTime.value*.8+i)*dt*2.2;}leafGeo.attributes.position.needsUpdate=true;}
    /* tormenta eléctrica: rayos con destello */
    if(mode.storm&&flash<=0&&Math.random()<dt*.18){const a=Math.random()*6.28,r=900+Math.random()*2500;let x=pos.x+Math.cos(a)*r,z=pos.z+Math.sin(a)*r;const by=Math.max(0,tH(x,z,0));
      for(let i=0;i<=11;i++){boltPos.set([x,by+(3600-by)*(1-i/11),z],i*3);x+=(Math.random()-.5)*160;z+=(Math.random()-.5)*160;}
      boltGeo.attributes.position.needsUpdate=true;bolt.visible=true;flash=1;}
    if(flash>0){flash-=dt*5;bolt.visible=flash>.55;}
    renderer.toneMappingExposure=1+Math.max(0,flash)*1.5;
    /* Tsunami: frente de onda propagándose desde el epicentro, varias crestas y subida temporal del mar. */
    if(tsunamiActive){
      tsunamiAge+=dt;
      // El tsunami es local: no modifica el nivel global del océano.
      // La elevación viaja con el frente y solo afecta el agua dentro de su radio.
      TU.uTsunamiCenter.value.set(tsunamiX,tsunamiZ);
      TU.uTsunamiAge.value=tsunamiAge;
      TU.uTsunamiActive.value=1;
      tsunamiRings.forEach(({mesh,delay})=>{
        const age=tsunamiAge-delay;if(age<=0||age>42){mesh.visible=false;return;}
        const radius=Math.max(100,age*310);
        mesh.visible=true;
        mesh.position.set(tsunamiX,tsunamiBase+1.2,tsunamiZ);
        mesh.scale.set(radius,radius,1);
        mesh.material.opacity=Math.max(0,.72*(1-age/42));
      });
      if(tsunamiAge>42){
        tsunamiActive=false;
        TU.uTsunamiActive.value=0;
        TU.uTsunamiAge.value=-1;
        tsunamiRings.forEach(r=>r.mesh.visible=false);
      }
    }
  }
  function updateWeather(dt){const m0=climateModes[climateIndex],lat=Math.abs(pos.z)/(SIZE/2),snowy=!!m0.snow||(seasonIndex===3&&lat>.28&&!m0.drought&&seasonClock>8),mode=Object.assign({},m0,{snow:snowy?1:0,rain:snowy?0:m0.rain});
    rainFx.visible=!!mode.rain;snowFx.visible=!!mode.snow;seasonPhysics(dt,mode);updateExtras(dt);ext2(dt,mode);wheatMat.color.setHex(mode.drought?0x806b37:(seasonIndex===3?0xdfe6ea:seasonIndex===2?0xc18a3b:seasonIndex===0?0x8fae45:0xb99a42));wheatHeadMat.color.setHex(mode.drought?0x6f5930:(seasonIndex===3?0xeef2f4:seasonIndex===2?0xd09a42:0xe1bd62));rainFx.position.set(pos.x,pos.y,pos.z);snowFx.position.set(pos.x,pos.y,pos.z);
    if(mode.rain||mode.snow){for(let i=0;i<wxCount;i++){if(mode.rain){let j=i*6,y=rainPos[j+1]-dt*(mode.storm?1250:760),x=rainPos[j],z=rainPos[j+2];if(y< -100){y=3800+Math.random()*500;x=(Math.random()-.5)*9000;z=(Math.random()-.5)*9000;}rainPos[j]=x;rainPos[j+1]=y;rainPos[j+2]=z;rainPos[j+3]=x-18;rainPos[j+4]=y-125;rainPos[j+5]=z-8;}else{let j=i*3,y=snowPos[j+1]-dt*snowVel[i]*18,x=snowPos[j]+Math.sin(U.uTime.value+i)*.6,z=snowPos[j+2];if(y< -80){y=3900+Math.random()*300;x=(Math.random()-.5)*9000;z=(Math.random()-.5)*9000;}snowPos[j]=x;snowPos[j+1]=y;snowPos[j+2]=z;}}if(mode.rain)rainGeo.attributes.position.needsUpdate=true;else snowGeo.attributes.position.needsUpdate=true;}
    seasonClock+=dt;if(seasonClock>95){seasonClock=0;seasonIndex=(seasonIndex+1)%4;applySeason();climateLabel();}
    climateClock+=dt;if(mode.storm&&climateClock>.9){climateClock=0;rebuildFlood();}if(!mode.storm&&floodRoot.children.length)clearFlood();
    if(Math.hypot(pos.x-fieldLastX,pos.z-fieldLastZ)>11000){rebuildFields();fieldLastX=pos.x;fieldLastZ=pos.z;}
  }
  rebuildFields();fieldLastX=pos.x;fieldLastZ=pos.z;

  
  /* plan B de sombreadores: si la GPU rechaza el sombreador de fachadas, los barrios usan material liso y siguen viéndose */
  (function(){const ce=console.error.bind(console);let fb=false;
   console.error=function(...a){ce(...a);try{const m=a.map(x=>x&&x.message||String(x)).join(' ');
    if(/WebGLProgram|shader|Shader/i.test(m)){w7err('Sombreador: '+m.slice(0,160));
     if(!fb){fb=true;[...MWS,mDT].forEach(q=>{const o=q.material;q.material=new THREE.MeshLambertMaterial({vertexColors:false,flatShading:true});q.material.needsUpdate=true;if(o.dispose)o.dispose();});}}}catch(_){}};
   addEventListener('error',e=>w7err(e.message||'error'));})();
  function w7err(e){let d=document.getElementById('w7err');if(!d){d=document.createElement('div');d.id='w7err';d.style.cssText='position:fixed;left:8px;right:8px;bottom:70px;z-index:9;background:rgba(150,20,20,.9);color:#fff;font:12px system-ui;padding:8px;border-radius:8px;pointer-events:none';document.body.appendChild(d);}d.textContent='⚠ '+(e&&e.message||e);d.style.display='block';clearTimeout(d._t);d._t=setTimeout(()=>d.style.display='none',20000);}
  cv.addEventListener('webglcontextlost',e=>{e.preventDefault();w7err('Se perdió el contexto gráfico (memoria de la GPU)');});
  function w7mig(){try{return Math.sin((seasonIndex+seasonClock/95)*Math.PI/2)*900;}catch(e){return 0;}}
  /* ===== v7: aeropuertos, recursos, tala, guerras, barco, fauna, cultivos, niebla, foto ===== */
  const apt=C=>[C.x+Math.cos(C.ang)*C.R*2.3,C.z+Math.sin(C.ang)*C.R*2.3];
  const v7_grow={value:1};[wheatMat,wheatHeadMat].forEach(m=>{m.onBeforeCompile=sh=>{sh.uniforms.uGrow=v7_grow;sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nuniform float uGrow;').replace('#include <begin_vertex>','#include <begin_vertex>\ntransformed.y*=uGrow;');};m.needsUpdate=true;});
  const ecoRoot=new THREE.Group();scene.add(ecoRoot);let ecoX=1e12,ecoZ=1e12;
  const v7_mkm=c=>new THREE.MeshStandardMaterial({color:c,roughness:.9}),v7_eM={log:v7_mkm(0x6b4a2b),stump:v7_mkm(0x8a6a45),dark:v7_mkm(0x2a2a2a),hull:v7_mkm(0x2f5f8a),barn:v7_mkm(0xa33a2a),silo:v7_mkm(0xcfcfc4),run:v7_mkm(0x2b2d30)};
  function ebx(w,h,d,m,x,y,z,ry){const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.rotation.y=ry||0;ecoRoot.add(o);return o;}
  function rebuildEco(cx,cz){
    while(ecoRoot.children.length){const o=ecoRoot.children.pop();o.geometry.dispose();}
    for(const C of CITY){if(Math.hypot(C.x-cx,C.z-cz)>22000)continue;
      const A=apt(C),ah=tH(A[0],A[1],1);
      if(ah>3){ebx(900,3,60,v7_eM.run,A[0],ah+1.5,A[1],-C.ang);ebx(40,30,40,v7_eM.silo,A[0]-Math.sin(C.ang)*90,ah+15,A[1]+Math.cos(C.ang)*90);}
      for(let s=0;s<3;s++){const a=C.ang+1.1+s*2.1,d=C.R*2.9+1400+s*600,x=C.x+Math.cos(a)*d,z=C.z+Math.sin(a)*d,h=tH(x,z,1),b=biomeAt(x,z);
        if(tH(x,z,0)<-3){for(let n=0;n<4;n++)ebx(26,6,9,v7_eM.hull,x+n*60,2,z+(n%2)*40,s);}
        else if(h>3&&['forest','maple','jungle'].includes(b)){for(let n=0;n<16;n++){const r=Math.random()*160,g=Math.random()*6.283,px=x+Math.cos(g)*r,pz=z+Math.sin(g)*r;ebx(6,5,6,v7_eM.stump,px,tH(px,pz,1)+2.5,pz);}for(let n=0;n<3;n++)ebx(40,8,10,v7_eM.log,x+n*14,h+4+n*7,z);}
        else if(h>3&&['mountain','tundra'].includes(b)){ebx(30,22,24,v7_eM.dark,x,h+11,z);ebx(10,5,6,v7_eM.log,x+30,h+3,z+20);}
        else if(h>3){ebx(40,24,60,v7_eM.barn,x,h+12,z);ebx(14,40,14,v7_eM.silo,x+40,h+20,z);}
      }}
  }
  /* guerras y alianzas: cambian la propiedad del mapa, con ejércitos y bandera */
  const v7_armyRoot=new THREE.Group();scene.add(v7_armyRoot);const v7_armyGeo=new THREE.BoxGeometry(10,18,10);let v7_warClock=20;
  function mkArmy(x,z,k2){const g=new THREE.Group(),c=META.K[k2-1],m=new THREE.MeshStandardMaterial({color:new THREE.Color(c[1]/255,c[2]/255,c[3]/255)});
    for(let n=0;n<30;n++){const o=new THREE.Mesh(v7_armyGeo,m);o.position.set((n%6-2.5)*28,9,(Math.floor(n/6)-2)*28);g.add(o);}
    const pole=new THREE.Mesh(new THREE.CylinderGeometry(2,2,130,6),v7_eM.dark);pole.position.y=65;g.add(pole);
    const v7_fl=new THREE.Mesh(new THREE.PlaneGeometry(90,50),kingdomFlagMaterial(c));v7_fl.position.set(46,105,0);g.add(v7_fl);
    g.position.set(x,Math.max(0,tH(x,z,0)),z);v7_armyRoot.add(g);while(v7_armyRoot.children.length>6){const o=v7_armyRoot.children[0];v7_armyRoot.remove(o);}}
  
  /* ===== v7b: ejércitos por país (Excel), alianzas y menú de guerras ===== */
  const W7_ARMY=window.WORLD.W7_ARMY,W7_ALL={"BSA": ["Sacro Imperio De Bulgarvia", "Republica de Mield", "República de Aleim", "Republica de Fishestain", "Nuevo Reino de Bollemium", "Republica de Begald", "Republica de Nueva Crgara"], "BCN": ["Gran Imperio de Pysiland", "Republica de Cildorph", "Imperio Elfico de Adda", "Republica de PortoRocoxo", "Republica Orca Guerrera Te Nap"], "BUN": ["Reino de Koslethum", "Reino de Uria", "Republica de Atempia", "Reino Artico de Rocaxenteel", "Pueblo Libre de Flatuwe", "RSRK de Holy Glarion"], "TXN": ["Nuevo Imperio de Pomerachau", "Reino Unido de Myskia", "Republica de Spears of Rim", "Republica Minera de Epakor", "Republica Minera de Spikgdor", "Republica de Sona del Norte", "Republica de Sona del Sur"], "BGP": ["Reino de Eosoton", "Reino de Eurumi"], "TXE": ["Republica Unida de Szczeca", "Republica Democratica de Avian", "Reino de Hevidon", "Republica de Brigtham", "Republica Democratica de Range", "Reino de Iovalarion", "Reino Democrata de Great Bod"]},W7_K=META.K,W7_ID={};W7_K.forEach((k,i)=>W7_ID[k[0]]=i+1);
  const w7fmt=n=>n>=1e12?(n/1e12).toFixed(2)+' billones':n>=1e9?Math.round(n/1e9).toLocaleString('es')+' mil M':Math.round(n/1e6)+' M';
  const w7army=k=>W7_ARMY[W7_K[k-1][0]]||1e9,w7cap=new Set(),w7root=new THREE.Group();scene.add(w7root);
  {const sg=new THREE.BoxGeometry(10,18,10),pg=new THREE.CylinderGeometry(2,2,130,6),list=[];let total=0;
    W7_K.forEach((K0,i)=>{const ci=K0[4];if(ci<0||!CITY[ci]||!W7_ARMY[K0[0]])return;const C=CITY[ci],n=Math.max(8,Math.min(40,Math.round(8+(Math.log10(W7_ARMY[K0[0]])-7.9)*8)));
      let x0=C.x,z0=C.z;for(let q=0;q<8;q++){const a=C.ang+q*.785,d=C.R*1.9+600,x=C.x+Math.cos(a)*d,z=C.z+Math.sin(a)*d;if(tH(x,z,1)>3){x0=x;z0=z;break;}}
      list.push([i+1,n,x0,z0]);total+=n;const tc=META.C[ci];w7cap.add(clamp(Math.floor((511-tc[2])/8),0,63)*64+clamp(Math.floor(tc[1]/8),0,63));});
    const im=new THREE.InstancedMesh(sg,new THREE.MeshStandardMaterial({color:0xffffff}),total),dm=new THREE.Object3D();let id=0;
    list.forEach(([k,n,x,z])=>{const c=W7_K[k-1],col=new THREE.Color(c[1]/255,c[2]/255,c[3]/255);
      for(let q=0;q<n;q++){const sx=x+(q%6-2.5)*28,sz=z+(Math.floor(q/6)-2)*28;dm.position.set(sx,Math.max(0,tH(sx,sz,1))+9,sz);dm.updateMatrix();im.setMatrixAt(id,dm.matrix);im.setColorAt(id,col);id++;}
      const gy=Math.max(0,tH(x,z,1)),pl=new THREE.Mesh(pg,v7_mkm(0x2a2a2a));pl.position.set(x,gy+65,z);w7root.add(pl);
      const fl=new THREE.Mesh(new THREE.PlaneGeometry(90,50),kingdomFlagMaterial(c));fl.position.set(x+46,gy+105,z);w7root.add(fl);});
    im.frustumCulled=false;im.instanceMatrix.needsUpdate=true;if(im.instanceColor)im.instanceColor.needsUpdate=true;w7root.add(im);}
  const w7wars=[],w7msg=t=>{climateStatus.textContent=t;setTimeout(climateLabel,9000);};
  const w7sel=v=>v[0]==='a'?W7_ALL[v.slice(2)].map(n=>W7_ID[n]).filter(Boolean):[+v.slice(2)];
  const w7exp=l=>{const s=new Set(l);l.forEach(k=>{const nm=W7_K[k-1][0];for(const A in W7_ALL)if(W7_ALL[A].includes(nm))W7_ALL[A].forEach(n=>W7_ID[n]&&s.add(W7_ID[n]));});return[...s];};
  const w7sum=l=>l.reduce((a,k)=>a+w7army(k),0);
  function warStep(dt){for(const w of w7wars){w.t-=dt;if(w.t>0)continue;w.t=10;w7clash(w);}}
  function w7clash(w){
    const pa=w7sum(w.a)/(w7sum(w.a)+w7sum(w.d)),atk=Math.random()<pa,A=new Set(atk?w.a:w.d),F=new Set(atk?w.d:w.a),c=[];
    for(let j=0;j<64;j++)for(let i=0;i<64;i++){const k=OWN[j*64+i];if(!F.has(k)||w7cap.has(j*64+i))continue;for(const[d,e]of[[1,0],[-1,0],[0,1],[0,-1]]){const a=i+d,b=j+e;if(a<0||b<0||a>63||b>63)continue;const k2=OWN[b*64+a];if(A.has(k2))c.push([i,j,k,k2]);}}
    if(!c.length)return;const[i,j,k,k2]=c[(Math.random()*c.length)|0],q=W7_K[k2-1];
    w8march(i,j,k,k2);return;}
  function w7flip(i,j,k,k2){const q=W7_K[k2-1];OWN[j*64+i]=k2;ot[(j*64+i)*4]=q[1];ot[(j*64+i)*4+1]=q[2];ot[(j*64+i)*4+2]=q[3];ot[(j*64+i)*4+3]=255;otex.needsUpdate=true;
    const og=ocv.getContext('2d');og.fillStyle='rgb('+q[1]+','+q[2]+','+q[3]+')';og.fillRect(i,j,1,1);
    mkArmy(((((i+.5)*8)+PAD)/G-.5)*SIZE,((((j+.5)*8)+PAD)/G-.5)*SIZE,k2);w7msg('⚔ '+q[0]+' toma territorio de '+W7_K[k-1][0]);
  }
  const w7p=document.createElement('div');w7p.style.cssText='position:fixed;inset:0;z-index:6;display:none;align-items:center;justify-content:center;background:rgba(0,0,0,.55)';
  const w7b=document.createElement('div');w7b.style.cssText='width:min(520px,94vw);max-height:84vh;overflow:auto;background:#0c1b2e;color:#fff;border:1px solid rgba(255,255,255,.3);border-radius:14px;padding:12px;font-size:14px;font-family:system-ui,sans-serif;pointer-events:auto';
  w7p.appendChild(w7b);document.body.appendChild(w7p);
  const w7btn='background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.3);color:#fff;border-radius:999px;padding:8px 13px;font-size:13px;cursor:pointer',w7slc='width:100%;margin:4px 0 8px;padding:8px;border-radius:8px;background:#14283f;color:#fff;border:1px solid rgba(255,255,255,.3);font-size:14px';
  function w7render(){
    const opt='<optgroup label="Alianzas">'+Object.keys(W7_ALL).map(a=>`<option value="a:${a}">🤝 ${a}</option>`).join('')+'</optgroup><optgroup label="Países (por ejército)">'+W7_K.map((k,i)=>i+1).filter(i=>W7_ARMY[W7_K[i-1][0]]).sort((a,b)=>w7army(b)-w7army(a)).map(i=>`<option value="c:${i}">${W7_K[i-1][0]}</option>`).join('')+'</optgroup>';
    const wl=w7wars.length?w7wars.map((w,i)=>`<div style="display:flex;gap:8px;align-items:center;padding:6px 0;border-bottom:1px solid rgba(255,255,255,.1)"><div style="flex:1;min-width:0">⚔ ${w.la} <span style="opacity:.6">vs</span> ${w.ld}<div style="opacity:.6;font-size:12px">${w7fmt(w7sum(w.a))} vs ${w7fmt(w7sum(w.d))}</div></div><button data-p="${i}" style="${w7btn}">☮ Paz</button></div>`).join(''):'<div style="opacity:.6">Ninguna guerra activa.</div>';
    const al=Object.keys(W7_ALL).map(a=>{const m=W7_ALL[a].filter(n=>W7_ID[n]);return`<div style="padding:6px 0;border-bottom:1px solid rgba(255,255,255,.1)"><b>${a}</b> · ${m.length} miembros · ${w7fmt(w7sum(m.map(n=>W7_ID[n])))}<div style="opacity:.65;font-size:12px">${m.join(' · ')}</div></div>`;}).join('');
    w7b.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center"><b style="font-size:16px">⚔ Organizar guerras</b><button id="w7x" style="${w7btn}">✕</button></div>Atacante<select id="w7a" style="${w7slc}">${opt}</select>Defensor<select id="w7d" style="${w7slc}">${opt}</select><label style="display:block;margin-bottom:8px"><input type="checkbox" id="w7al" checked> Los aliados también participan</label><button id="w7go" style="${w7btn}">Declarar guerra</button><div style="margin:14px 0 4px;font-weight:600">Guerras activas</div>${wl}<div style="margin:14px 0 4px;font-weight:600">Alianzas</div>${al}`;
    w7b.querySelector('#w7x').onclick=()=>w7p.style.display='none';
    w7b.querySelector('#w7go').onclick=()=>{const va=w7b.querySelector('#w7a').value,vd=w7b.querySelector('#w7d').value,ex=w7b.querySelector('#w7al').checked;
      let a=w7sel(va),d=w7sel(vd);if(ex){a=w7exp(a);d=w7exp(d);}const sa=new Set(a),sd=new Set(d);a=a.filter(k=>!sd.has(k));d=d.filter(k=>!sa.has(k));
      if(!a.length||!d.length){w7msg('Elige bandos distintos');return;}
      const lb=(v,l)=>v[0]==='a'?v.slice(2):W7_K[+v.slice(2)-1][0];w7wars.push({a,d,t:3,la:lb(va),ld:lb(vd)});w7msg('⚔ Guerra: '+lb(va)+' vs '+lb(vd));w7render();};
    w7b.querySelectorAll('[data-p]').forEach(bn=>bn.onclick=()=>{w7wars.splice(+bn.dataset.p,1);w7render();});
  }
  w7p.addEventListener('pointerdown',e=>{if(e.target===w7p)w7p.style.display='none';});
  const w7open=document.createElement('button');w7open.className='chip';w7open.textContent='⚔ Guerras';climateBtn.parentNode.appendChild(w7open);
  w7open.onclick=()=>{w7render();w7p.style.display='flex';};
  /* ===== fin v7b ===== */
  
  /* ===== v8: año 2840, crónica, batallas, naves capitales, ciudades singulares, gobernante, economía ===== */
  let w8tick=()=>{},w8march=(i,j,k,k2)=>w7flip(i,j,k,k2);
  try{
  const W8D=window.WORLD.W8D,W8C=[[1200, "Los albores de Bulgarvia", "En las llanuras de Montcort, el Clan Marlano levantaba aldeas que parecían surgir del propio suelo. "], [1899, "La Guerra de Mield (1899–1902)", "El año de 1899 trajo consigo un desafío que nadie olvidaría. Mield se rebeló contra la autoridad del norte, y la Batalla del Valle de Verdain convirtió el paisaje en un infierno de humo y fuego."], [1902, "La Unificación con Vaskovia (1902–1904)", "El joven Pederapedel, apenas dieciocho años, lideraba escuadrones en el Paso de Hadrin. La niebla cubría senderos traicioneros, y cada roca desprendida podía convertirse en muerte súbita."], [1905, "Rebeliones y el nacimiento de Pysiland (3 de junio – 4 de septiembre de 1905)", "Mientras Bulgarvia consolidaba el norte, el Imperio de Flatergo se fracturaba entre 3 de junio y 4 de septiembre de 1905. "], [1914, "La Gran Guerra de Liberación Étnica (1914–1920)", "La coronación de Pederapedel I en Boka en 1914 no fue solo un acto ceremonial; marcó el inicio de un conflicto que atravesaría cada montaña, río y aldea del norte. "], [1923, "Portorocoxo (1923)", "En 1923, la isla estratégica de Portorocoxo sufrió un golpe militar que rompió su neutralidad. "], [1926, "Hevidom y Brigtham (1926)", "Tras la guerra, Hevidom hervía con conflictos internos: sabotajes, guerrillas y enfrentamientos nocturnos marcaban la vida cotidiana. "], [1930, "Ascenso nuclear y Proyecto Cíclope (1930)", "En 1930, Bulgarvia detonó la primera bomba nuclear en Grolgard. La magia y la filosofía debatían ética y poder mientras los generales planificaban disuasión y estrategia."], [1940, "Exilio de Holy Glarion (1940)", "En 1940, Holy Glarion fue desterrado a Pedra Seca, aislado para siempre. "], [1945, "La Balcani del Norta (1945)", "Cildorph y Pysiland crearon la Balcani del Norta en 1945 para equilibrar la supremacía búlgara. "], [1950, "Guerra de Slontva y Pomerachau (1950–1953)", "Entre 1950 y 1953, el Imperio Ultramar de Slontva y el Imperio de Pomerachau se enfrentaron por reclamaciones territoriales en Newroquen. "], [1950, "La saga de Ifeua (1950)", "Ifeua nació en Ko, pero su destino lo llevó a nacionalizarse búlgaro. Desde joven, entrenó en estrategia, combate y diplomacia, comprendiendo que la guerra no se ganaba solo con fuerza, sino con inteligencia, coraje y previsión."], [1980, "Tormenta de Lax y ataques en Aviana (1980–1988)", "Entre 1980 y 1988, Lax instauró un gobierno tecnocrático, alterando alianzas regionales. En Aviana, células szesqyenses atacaron en 1988, evidenciando la nueva era de guerra irregular y terrorismo estratégico."], [2103, "Guerra de la Península Asfáltica (2103–2113)", "En 2103 estalló en la Península de Asfalí —masa de tierra separada del continente de Las Carlotas— la guerra más brutal que esa costa había visto en siglos. "], [2026, "La Guerra Civil de Myska (2026)", "Los revolucionarios liberaron la capital Herisco y tomaron el control del país, transformando el Virreinato de Myskia en el Reino Unido de Myskia con apoyo de algunos reinos vecinos. "], [2027, "La Revolución de Uria (2027)", "La Unión Balkana del Sur apoyó a los revolucionarios en Punta Yegua, antigua zona de la República de Uria. "], [2029, "Colapso de Szczeca (2029)", "La República de Szesca se separó, creando el Reino de Kabo Realm, el Reino de Babulain y cediendo la isla de Aleim a Hevidom. "], [2056, "Revolución de Aleim (2056)", "Revolucionarios tomaron la isla de Aleim y la convirtieron en la República de Aleim. "], [2209, "Independencia de Leton y Leticia (2209)", "La pequeña isla de Leton y Leticia se independizó pacíficamente del Sacro Imperio de Bulgarvia, creando los reinos anarquistas de Leton y Leticia. "], [2479, "Nacimiento de Politvya (2479)", "Políticos de Udfort declararon la ciudad independiente y fundaron el Imperio de Politvya, separándose de Pomerachau. "], [2500, "Reunificación de Szesca (2500)", "En 2500, Raso reunificó Szesca. El Estado recuperó cohesión tras la fragmentación de 2029."], [2507, "Guerra Leona (2507)", "Una guerra civil unificó Leton y Leticia bajo un movimiento rebelde, consolidando el Reino de Leton y Leticia. "], [2633, "Guerra de las Felinasias (2633)", "Conflicto entre el Imperio Ultramar de Alren y el Reino Kaeoristo de Boka, con anexión total de parte de Alren a Boka. "], [2633, "Segunda Guerra de Liberación Étnica (2633–2640)", "El mismo año de las Felinasias, el rey Heriacles de Adda ordenó la eliminación de emigrantes humanos, enanos y otras especies en territorio élfico. "], [2645, "Reintegración de Leton y Leticia (2645)", "Cinco años después de la paz, el Reino de Leton y Leticia firmó el acuerdo de reincorporación al Sacro Imperio de Bulgarvia. "], [2689, "Guerra Civil Politvina (2689–2697)", "En 2689 estalló la guerra civil en el espacio politvino. Facción contra facción, ciudades sitiadas, líneas rotas."], [2710, "Crisis del Armalde (2710)", "El río Armalde —que corta el paso de la cordillera oeste hacia Pysiland y desemboca en el lago Portamina— fue contaminado a escala regional. "], [2713, "Vlac (2713)", "Pysiland construyó una isla artificial y la declaró provincia: Vlac. Amplió puertos y proyección sobre las Felinasias sin depender solo del archipiélago natural."], [2719, "La Falla de Higuito (2719)", "Se activó la Falla de Higuito. Un terremoto de magnitud 9.8 arrasó la Prefectura de Wand."], [2800, "Revolución de Grengreo (2800–2805)", "Cilenfio, cildorphino formado en universidades búlgaras y en la escuela de arte militar de Ussur (Bollemium), reclutó en Adda, Uria, Bulgarvia y Pysiland. "], [2802, "Santa Elena (2802)", "En el Mar Estorino —entre Las Carlotas y Freyre—, el Imperio Ultramar de Slontva ocupó la isla de Santa Elena. "], [2820, "Revolución de Meli (2820–2826)", "En 2820 estalló la revolución en Meli, corazón de la República Minera de Spears of Rim. El Estado minero se hundió en pobreza y caos."], [2833, "Fin de Ofeas (2833)", "La República de Ofeas fue anexionada por el Nuevo Imperio Isleño de Eumium. Otra pieza del Mar Estorino dejó de ser soberana."]],W8={y:2840,ft:0,speed:1,gov:null,log:[],rate:{},prev:{},cas:{},tab:0,treas:500,ev:20,embargo:[],sv:0};
  W7_K.forEach((k,i)=>{const d=W8D[k[0]];W8.cas[i+1]=d?[d[2]*1000,d[3]*1000]:[0,0];});
  const w8cur=[...new Set(CURK.filter(Boolean))];w8cur.forEach(c=>{W8.rate[c]=1;W8.prev[c]=1;});
  const nm=k=>W7_K[k-1][0],rk=()=>{const l=Object.keys(W8D).map(n=>W7_ID[n]).filter(Boolean);return l[(Math.random()*l.length)|0];},log=t=>{W8.log.unshift(W8.y+' · '+t);if(W8.log.length>60)W8.log.pop();};
  const SK='wos_v8';
  function save(){try{localStorage.setItem(SK,JSON.stringify({y:W8.y,gov:W8.gov,treas:W8.treas,cas:W8.cas,rate:W8.rate,army:W7_ARMY,own:Array.from(OWN).map(v=>String.fromCharCode(48+v)).join('')}));}catch(e){}}
  function paint(i,j){const q=W7_K[OWN[j*64+i]-1];if(!q)return;const o=(j*64+i)*4;ot[o]=q[1];ot[o+1]=q[2];ot[o+2]=q[3];ot[o+3]=255;const og=ocv.getContext('2d');og.fillStyle='rgb('+q[1]+','+q[2]+','+q[3]+')';og.fillRect(i,j,1,1);}
  try{const d=JSON.parse(localStorage.getItem(SK)||'null');if(d){W8.y=d.y;W8.gov=d.gov;W8.treas=d.treas;Object.assign(W8.cas,d.cas);Object.assign(W8.rate,d.rate);Object.assign(W7_ARMY,d.army);for(let n=0;n<4096;n++){const v=d.own.charCodeAt(n)-48;if(v>0&&v!==OWN[n]){OWN[n]=v;paint(n%64,(n/64)|0);}}otex.needsUpdate=true;}}catch(e){}
  log('Comienza el año '+W8.y+'. Crónica Suprema de Loventia: 1200–2833.');
  /* ejércitos en marcha y batallas */
  const w8root=new THREE.Group();scene.add(w8root);const w8m=[],w8bg=new THREE.BoxGeometry(10,18,10);
  const cellPos=(i,j)=>[((((i+.5)*8)+PAD)/G-.5)*SIZE,((((j+.5)*8)+PAD)/G-.5)*SIZE];
  w8march=function(i,j,k,k2){let sx=0,sz=0,f=0;const[tx,tz]=cellPos(i,j);
    for(const[d,e]of[[1,0],[-1,0],[0,1],[0,-1]]){const a=i+d,b=j+e;if(a>=0&&b>=0&&a<64&&b<64&&OWN[b*64+a]===k2){[sx,sz]=cellPos(a,b);f=1;break;}}
    if(!f){sx=tx+30000;sz=tz;}
    const c=W7_K[k2-1],m=new THREE.MeshStandardMaterial({color:new THREE.Color(c[1]/255,c[2]/255,c[3]/255)}),g=new THREE.Group();
    for(let n=0;n<16;n++){const o=new THREE.Mesh(w8bg,m);o.position.set((n%4-1.5)*28,9,(Math.floor(n/4)-1.5)*28);g.add(o);}
    const fl=new THREE.Mesh(new THREE.PlaneGeometry(80,44),kingdomFlagMaterial(c));fl.position.set(0,75,0);g.add(fl);g.scale.setScalar(3);
    w8root.add(g);while(w8root.children.length>10)w8root.remove(w8root.children[0]);
    w8m.push({g,sx,sz,tx,tz,t:0,i,j,k,k2});w7msg('🚩 '+nm(k2)+' marcha sobre '+nm(k));};
  function battle(m){const a=W7_ARMY[nm(m.k2)]||1e9,d=W7_ARMY[nm(m.k)]||1e9,L=Math.round(Math.min(a,d)*(.0006+Math.random()*.0012)),La=Math.round(L*.6);
    W8.cas[m.k2][0]+=La;W8.cas[m.k2][1]+=L;W8.cas[m.k][0]+=L;W8.cas[m.k][1]+=La;
    W7_ARMY[nm(m.k2)]=Math.max(1e7,a-La);W7_ARMY[nm(m.k)]=Math.max(1e7,d-L);
    log('⚔ Batalla: '+nm(m.k2)+' vence a '+nm(m.k)+' ('+w7fmt(L)+' bajas defensoras)');w7flip(m.i,m.j,m.k,m.k2);if(W8.gov===m.k2)W8.treas+=40;}

  /* ===== Infraestructura nacional e internacional procedural (World of Souls) =====
     Red persistente derivada de las ciudades y del relieve; no sustituye los sistemas existentes. */
  const infraRoot=new THREE.Group(),infraDetail=new THREE.Group(),infraLod=new THREE.Group();
  const infraLayers={highways:new THREE.Group(),national:new THREE.Group(),international:new THREE.Group(),bridges:new THREE.Group(),ferries:new THREE.Group()};
  Object.values(infraLayers).forEach(g=>infraDetail.add(g));
  infraRoot.add(infraDetail,infraLod);scene.add(infraRoot);
  const infraMat={
    highways:new THREE.MeshStandardMaterial({color:0x44484c,roughness:.96}),
    national:new THREE.MeshStandardMaterial({color:0x55534d,roughness:1}),
    international:new THREE.MeshStandardMaterial({color:0x3f5058,roughness:.92}),
    bridges:new THREE.MeshStandardMaterial({color:0x777f86,roughness:.78,metalness:.18}),
    ferry:new THREE.LineDashedMaterial({color:0x8bd5e8,dashSize:950,gapSize:520,transparent:true,opacity:.9}),
    lod:new THREE.LineBasicMaterial({color:0xc5c9bd,transparent:true,opacity:.72})
  };
  let infraLastX=Infinity,infraLastZ=Infinity,infraBuilt=false;
  const infraEnabled={highways:true,national:true,international:true,bridges:true,ferries:true,rail:true};
  function infraClear(g){while(g.children.length){const o=g.children[g.children.length-1];g.remove(o);if(o.geometry)o.geometry.dispose();}}
  function infraRoadMesh(group,verts,indices,mat){
    if(!verts.length)return;
    const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(verts,3));geo.setIndex(indices);geo.computeVertexNormals();
    const mesh=new THREE.Mesh(geo,mat);mesh.frustumCulled=false;group.add(mesh);
  }
  function buildNationalInfrastructure(cx,cz){
    const nearby=CITY.map(C=>({C,d:Math.hypot(C.x-cx,C.z-cz)})).filter(v=>v.d<310000).sort((a,b)=>a.d-b.d).slice(0,22).map(v=>v.C);
    Object.values(infraLayers).forEach(infraClear);infraClear(infraLod);
    if(nearby.length<2)return;
    const links=new Map(),addLink=(A,B)=>{
      if(!A||!B||A===B)return;
      const key=[A.i,B.i].sort((a,b)=>a-b).join(':');if(!links.has(key))links.set(key,[A,B]);
    };
    nearby.forEach(A=>{
      const sorted=nearby.filter(B=>B!==A).map(B=>({B,d:Math.hypot(B.x-A.x,B.z-A.z)})).sort((a,b)=>a.d-b.d);
      if(sorted[0])addLink(A,sorted[0].B);
      if(A.capital&&sorted[1])addLink(A,sorted[1].B);
    });
    const batches={highways:{v:[],i:[]},national:{v:[],i:[]},international:{v:[],i:[]},bridges:{v:[],i:[]}};
    const ferryLines=[];
    links.forEach(([A,B])=>{
      const len=Math.hypot(B.x-A.x,B.z-A.z);if(len<3500||len>235000)return;
      const cross=A.k!==B.k,kind=cross?'international':(A.capital||B.capital?'highways':'national');
      const width=kind==='highways'?34:kind==='international'?27:18;
      const steps=Math.max(24,Math.min(150,Math.ceil(len/1450))),samples=[],dx=B.x-A.x,dz=B.z-A.z,nx=-dz/len,nz=dx/len;
      let waterRun=0,maxWater=0,prevWater=false,waterCount=0;
      for(let j=0;j<=steps;j++){
        const t=j/steps,bend=Math.sin(t*Math.PI)*Math.sin(t*8.3+(A.i+B.i))*Math.min(1800,len*.012);
        const x=A.x+dx*t+nx*bend,z=A.z+dz*t+nz*bend,h=tH(x,z,1),water=h<-3;
        if(water){waterRun+=len/steps;waterCount++;maxWater=Math.max(maxWater,waterRun);}else waterRun=0;
        samples.push({x,z,h,water});
      }
      if(maxWater>19000){ // Los brazos marítimos largos se resuelven como conexión de ferri, no como puente absurdo.
        const pts=[new THREE.Vector3(A.x,Math.max(0,tH(A.x,A.z,1))+14,A.z),new THREE.Vector3((A.x+B.x)/2,24,(A.z+B.z)/2),new THREE.Vector3(B.x,Math.max(0,tH(B.x,B.z,1))+14,B.z)];
        const line=new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),infraMat.ferry);line.computeLineDistances();infraLayers.ferries.add(line);return;
      }
      const target=batches[kind],bridge=batches.bridges;
      let runBridge=false,bridgeStart=-1;
      samples.forEach((q,j)=>{
        const useBridge=q.water;
        if(useBridge&&!runBridge){runBridge=true;bridgeStart=j;}
        if(!useBridge&&runBridge){runBridge=false;}
      });
      const appendStrip=(batch,arr,start,end,yOffset)=>{
        if(end-start<1)return;
        const base=batch.v.length/3;
        for(let j=start;j<=end;j++){
          const q=samples[j],prev=samples[Math.max(0,j-1)],next=samples[Math.min(steps,j+1)];
          const ll=Math.hypot(next.x-prev.x,next.z-prev.z)||1,px=-(next.z-prev.z)/ll,pz=(next.x-prev.x)/ll;
          const y=(q.water?24:Math.max(0,q.h))+.9+yOffset;
          batch.v.push(q.x+px*width/2,y,q.z+pz*width/2,q.x-px*width/2,y,q.z-pz*width/2);
          if(j<end){const k=base+(j-start)*2;batch.i.push(k,k+1,k+2,k+1,k+3,k+2);}
        }
      };
      // Segmentos terrestres y tramos elevados se separan para permitir capas independientes.
      let segStart=0,segWater=samples[0].water;
      for(let j=1;j<=steps;j++){
        const nowWater=samples[j].water;
        if(nowWater!==segWater||j===steps){
          const end=j;
          appendStrip(segWater?bridge:target,samples,segStart,end,0);
          segStart=j;segWater=nowWater;
        }
      }
      // Pilares discretos en puentes cortos, con altura adaptada al agua y al fondo.
      for(let j=0;j<=steps;j++){
        const q=samples[j];if(!q.water||j%Math.max(3,Math.round(4200/(len/steps)))!==0)continue;
        const depth=Math.max(8,Math.min(150,24-q.h)),pier=new THREE.Mesh(new THREE.BoxGeometry(7,depth,7),infraMat.bridges);
        pier.position.set(q.x,24-depth/2,q.z);infraLayers.bridges.add(pier);
      }
      // Trazo cartográfico LOD, visible desde gran altura.
      const lp=samples.map(q=>new THREE.Vector3(q.x,(q.water?24:Math.max(0,q.h))+5,q.z));
      infraLod.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(lp),infraMat.lod));
    });
    ['highways','national','international','bridges'].forEach(k=>infraRoadMesh(infraLayers[k],batches[k].v,batches[k].i, k==='bridges'?infraMat.bridges:infraMat[k]));
    Object.keys(infraEnabled).forEach(k=>{if(infraLayers[k])infraLayers[k].visible=infraEnabled[k];});
    infraBuilt=true;infraLastX=cx;infraLastZ=cz;
  }
  function updateInfrastructure(altitude){
    if(!infraBuilt||Math.hypot(pos.x-infraLastX,pos.z-infraLastZ)>52000)buildNationalInfrastructure(pos.x,pos.z);
    infraDetail.visible=altitude<125000;infraLod.visible=altitude>=125000&&altitude<1450000;
    Object.keys(infraEnabled).forEach(k=>{if(infraLayers[k])infraLayers[k].visible=infraEnabled[k]&&infraDetail.visible;});
    if(typeof trainRoot!=='undefined')trainRoot.visible=infraEnabled.rail&&altitude<120000;
  }
  const infraBtn=document.createElement('button');infraBtn.className='chip';infraBtn.textContent='🛣 Infraestructura';climateBtn.parentNode.appendChild(infraBtn);
  const infraPanel=document.createElement('div');infraPanel.style.cssText='position:fixed;right:12px;bottom:78px;z-index:8;display:none;width:min(290px,calc(100vw - 24px));max-height:65vh;overflow:auto;padding:12px;border:1px solid #ffffff55;border-radius:14px;background:rgba(8,20,35,.94);backdrop-filter:blur(10px);color:#fff;font:13px system-ui;box-shadow:0 5px 22px #0008';
  infraPanel.innerHTML='<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><b>CAPAS DE INFRAESTRUCTURA</b><button id="infraClose" class="chip">✕</button></div>'+
    [['highways','🛣 Autopistas imperiales'],['national','🚙 Carreteras nacionales'],['international','🌐 Rutas internacionales'],['bridges','🌉 Puentes y viaductos'],['ferries','⛴ Rutas de ferri'],['rail','🚆 Ferrocarriles']].map(([k,label])=>`<label style="display:flex;gap:9px;align-items:center;padding:8px 2px;border-bottom:1px solid #ffffff18"><input type="checkbox" data-infra="${k}" checked style="accent-color:#77c8e8;width:17px;height:17px">${label}</label>`).join('')+
    '<div style="opacity:.65;font-size:11px;margin-top:9px">Red procedural conectada a ciudades y relieve. Los cruces marítimos largos se representan con ferris.</div>';
  document.body.appendChild(infraPanel);
  infraBtn.onclick=()=>{infraPanel.style.display=infraPanel.style.display==='block'?'none':'block';};
  infraPanel.querySelector('#infraClose').onclick=()=>infraPanel.style.display='none';
  infraPanel.querySelectorAll('[data-infra]').forEach(el=>el.addEventListener('change',()=>{
    const k=el.dataset.infra;infraEnabled[k]=el.checked;
    if(infraLayers[k])infraLayers[k].visible=el.checked&&infraDetail.visible;
    if(k==='rail'&&typeof trainRoot!=='undefined')trainRoot.visible=el.checked;
  }));
  /* ===== fin de infraestructura procedural ===== */

  /* naves capitales: 10 por país */
  const SHG=mergeC([[gBox(260,14,44,0,0,0),'#5d6168'],[gBox(230,3,38,0,8.5,0),'#2b2f34'],[gBox(44,36,26,-70,27,0),'#4a4f57'],[gBox(26,22,18,-14,20,0),'#555a63'],[gBox(8,56,8,-78,63,0),'#6a707a'],[gBox(250,4,3,0,-4,23),'#7ac7ff'],[gBox(250,4,3,0,-4,-23),'#7ac7ff']]);
  const NS=[],capPos={};
  W7_K.forEach((K0,i)=>{const ci=K0[4];if(ci<0||!CITY[ci]||!W8D[K0[0]])return;capPos[i+1]=[CITY[ci].x,CITY[ci].z];
    for(let n=0;n<10;n++)NS.push({k:i+1,cx:CITY[ci].x,cz:CITY[ci].z,ph:Math.random()*6.283,w:(.0012+Math.random()*.0018)*(n%2?1:-1),r1:30000+Math.random()*90000,r2:20000+Math.random()*70000,al:5500+Math.random()*2500});});
  const shM=new THREE.InstancedMesh(SHG,lamV(),NS.length),bnM=new THREE.InstancedMesh(mergeC([[gBox(4,70,26,0,0,0),'#ffffff']]),lamV(),NS.length*2);
  NS.forEach((s,i)=>{const c=W7_K[s.k-1],cc=new THREE.Color(c[1]/255,c[2]/255,c[3]/255);shM.setColorAt(i,new THREE.Color(1,1,1).lerp(cc,.3));bnM.setColorAt(i*2,cc);bnM.setColorAt(i*2+1,cc);});
  shM.frustumCulled=bnM.frustumCulled=false;scene.add(shM,bnM);
  /* edificios singulares: cada ciudad con su silueta propia */
  const lmRoot=new THREE.Group();scene.add(lmRoot);
  {const GE=[mergeC([[gCyl(2,28,300,0,150,0,6),'#b9b2a2']]),mergeC([[gCyl(60,70,60,0,30,0,10),'#c9c1ae'],[gCyl(1,60,50,0,85,0,10),'#3d7a7a']]),mergeC([[gCyl(10,14,320,0,160,0,8),'#6b4a3a']]),mergeC([[gBox(12,220,12,0,110,0),'#c2562b'],[gBox(160,10,10,60,215,0),'#c2562b']]),mergeC([[gBox(420,45,28,0,22,0),'#8a8478']])],B=[[],[],[],[],[]];
    CITY.forEach(C=>{const n=C.c1-C.c0;if(n<4)return;const pick=()=>{const j=C.c0+((h2(B[0].length+B[1].length+B[2].length+B[3].length+B[4].length+C.i*7,3)*n)|0);return j;};
      const add=(t,j,sc,a)=>{B[t].push([CX[j],CY[j],CZ[j],sc*C.scale,a]);};
      const a=[0,1,4,2,3,5,1,4,2][C.nsty];if(a===0){for(let q=0;q<4;q++)add(0,pick(),1,C.ang);add(1,pick(),1,0);}
      else if(a===1){for(let q=0;q<18;q++){const t=q/18*6.283,x=C.x+Math.cos(t)*C.R*.5,z=C.z+Math.sin(t)*C.R*.5;if(tH(x,z,0)>2)B[4].push([x,tH(x,z,0),z,C.scale,-t+1.571]);}add(1,pick(),1,0);}
      else if(a===2){for(let q=0;q<3;q++)add(1,pick(),1.2,0);add(0,pick(),1,0);add(0,pick(),1,0);}
      else if(a===3){for(let q=0;q<6;q++)add(2,pick(),1,0);}
      else if(a===4){for(let q=0;q<6;q++)add(0,pick(),1.6,0);}
      else{if(C.coastal)for(let q=0;q<5;q++)add(3,pick(),1,C.ang);else for(let q=0;q<3;q++)add(1,pick(),1,0);}});
    B.forEach((l,t)=>{if(!l.length)return;const m=new THREE.InstancedMesh(GE[t],lamV(),l.length);l.forEach((v,i)=>{dummy.position.set(v[0],v[1]+.5,v[2]);dummy.rotation.set(0,v[4],0);dummy.scale.setScalar(v[3]);dummy.updateMatrix();m.setMatrixAt(i,dummy.matrix);});m.frustumCulled=false;lmRoot.add(m);});}
  /* panel: crónica, registro, gobernante y economía */
  const par=climateBtn.parentNode,yb=document.createElement('button'),sb=document.createElement('button');yb.className=sb.className='chip';yb.textContent='📅 '+W8.y;sb.textContent='▶';par.appendChild(yb);par.appendChild(sb);
  const SPD=[0,1,5,20],SL=['⏸','▶','⏩','⏭'];sb.onclick=()=>{W8.speed=SPD[(SPD.indexOf(W8.speed)+1)%4];sb.textContent=SL[SPD.indexOf(W8.speed)];};
  const p8=document.createElement('div');p8.style.cssText=w7p.style.cssText;const b8=document.createElement('div');b8.style.cssText=w7b.style.cssText;p8.appendChild(b8);document.body.appendChild(p8);
  const bs=w7btn,sl=w7slc,cells=k=>{let c=0;for(let n=0;n<4096;n++)if(OWN[n]===k)c++;return c;};
  const cOpt=Object.keys(W8D).filter(n=>W7_ID[n]).sort().map(n=>`<option value="${W7_ID[n]}">${n}</option>`).join('');
  function render(){
    const T=['📜 Crónica','🧾 Registro','👑 Gobernante','💱 Economía'];
    let h=`<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><b style="font-size:16px">Año ${W8.y}</b><button id="w8x" style="${bs}">✕</button></div><div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px">${T.map((t,i)=>`<button data-t="${i}" style="${bs}${W8.tab===i?';background:rgba(255,255,255,.35)':''}">${t}</button>`).join('')}</div>`;
    const row=(a,b)=>`<div style="padding:6px 0;border-bottom:1px solid rgba(255,255,255,.1)">${a}${b?`<div style="opacity:.7;font-size:12px">${b}</div>`:''}</div>`;
    if(W8.tab===0)h+=W8C.filter(c=>!/(guerra|guerra civil|conflicto armado|batalla|rebelión|revolución|asedio|guerrilla)/i.test(c[1]+' '+c[2])).slice().sort((a,b)=>a[0]-b[0]).map(c=>row(`<b>${c[0]}</b> · ${c[1]}`,c[2])).join('');
    else if(W8.tab===1)h+=W8.log.map(t=>row(t)).join('');
    else if(W8.tab===3){h+='<b>Monedas (valor frente a su base)</b>'+w8cur.map(c=>{const d=W8.rate[c]-W8.prev[c];return row(`${c}: <b>${W8.rate[c].toFixed(3)}</b> ${d>.0005?'🟢▲':d<-.0005?'🔴▼':'▬'}`);}).join('')+`<div style="margin-top:10px"><b>Embargos</b></div>`+(W8.embargo.length?W8.embargo.map(k=>row('🚫 '+nm(k))).join(''):'<div style="opacity:.6">Ninguno</div>');}
    else{const g=W8.gov;if(!g)h+=`Elige el país que quieres dirigir<select id="w8g" style="${sl}">${cOpt}</select><button id="w8go" style="${bs}">Gobernar</button>`;
      else{const d=W8D[nm(g)],cs=W8.cas[g],rank=Object.keys(W8D).filter(n=>W7_ARMY[n]>W7_ARMY[nm(g)]).length+1,c0=cells(g);
        h+=`<b style="font-size:15px">👑 ${nm(g)}</b>`+row(`Población: <b>${w7fmt(d[0])}</b>`)+row(`Ejército: <b>${w7fmt(W7_ARMY[nm(g)])}</b> · puesto #${rank}`)+row(`Bajas: ${w7fmt(cs[0])} · Eliminaciones: ${w7fmt(cs[1])}`)+row(`Tesoro: <b>${Math.round(W8.treas)}</b> · Territorio: ${c0} casillas`)+row('Objetivos',`${rank===1?'✅':'⬜'} Mayor ejército del mundo<br>${c0>=(W8.c0||c0)+3?'✅':'⬜'} Conquistar 3 casillas<br>${W8.peace>=10?'✅':'⬜'} 10 años de paz (${W8.peace})`)+
        `<div style="display:flex;gap:6px;flex-wrap:wrap;margin:10px 0"><button id="w8r" style="${bs}">🪖 Reclutar (100)</button><button id="w8i" style="${bs}">🏗 Invertir (150)</button><button id="w8w" style="${bs}">⚔ Guerras</button><button id="w8l" style="${bs}">Dejar el cargo</button></div>Embargo a<select id="w8e" style="${sl}">${cOpt}</select><button id="w8eb" style="${bs}">🚫 Imponer embargo</button>`;}}
    b8.innerHTML=h;const q=s2=>b8.querySelector(s2);q('#w8x').onclick=()=>p8.style.display='none';
    b8.querySelectorAll('[data-t]').forEach(x=>x.onclick=()=>{W8.tab=+x.dataset.t;render();});
    if(q('#w8go'))q('#w8go').onclick=()=>{W8.gov=+q('#w8g').value;W8.c0=cells(W8.gov);W8.peace=0;W8.treas=500;log('👑 Asumes el gobierno de '+nm(W8.gov));render();};
    if(q('#w8r'))q('#w8r').onclick=()=>{if(W8.treas<100)return;W8.treas-=100;W7_ARMY[nm(W8.gov)]*=1.03;render();};
    if(q('#w8i'))q('#w8i').onclick=()=>{if(W8.treas<150)return;W8.treas-=150;W8D[nm(W8.gov)][0]*=1.02;W8.inv=(W8.inv||0)+.002;render();};
    if(q('#w8w'))q('#w8w').onclick=()=>{p8.style.display='none';w7open.click();};
    if(q('#w8l'))q('#w8l').onclick=()=>{W8.gov=null;render();};
    if(q('#w8eb'))q('#w8eb').onclick=()=>{const k=+q('#w8e').value;if(k!==W8.gov&&!W8.embargo.includes(k)){W8.embargo.push(k);log('🚫 '+nm(W8.gov)+' impone un embargo a '+nm(k));}render();};
  }
  p8.addEventListener('pointerdown',e=>{if(e.target===p8)p8.style.display='none';});yb.onclick=()=>{render();p8.style.display='flex';};
  const EV=[()=>{const a=rk(),b=rk();if(a!==b)log('🤝 Tratado comercial entre '+nm(a)+' y '+nm(b));},()=>{const A=Object.keys(W7_ALL);log('🏛 Cumbre de la '+A[(Math.random()*A.length)|0]+': refuerzan su cooperación militar');},()=>{const c=w8cur[(Math.random()*w8cur.length)|0];W8.rate[c]*=.85;log('📉 Crisis monetaria: cae el '+c);},()=>{const k=rk();log('⛏ Nuevo yacimiento en '+nm(k));W8D[nm(k)][0]*=1.02;},()=>{log('🌪 Catástrofe natural en '+nm(rk()));}];
  function yearly(){Object.keys(W8D).forEach(n=>{W8D[n][0]*=1.004;});w8cur.forEach(c=>{W8.prev[c]=W8.rate[c];W8.rate[c]*=1+(Math.random()-.5)*.06;});
    W8.embargo.forEach(k=>{W8D[nm(k)][0]*=.998;});
    if(W8.gov){const d=W8D[nm(W8.gov)];d[0]*=1+(W8.inv||0);W8.treas+=(30+d[0]/2e10)*(1-.1*W8.embargo.length);W8.peace=w7wars.length?0:W8.peace+1;}}
  const foe={};
  w8tick=(dt,ag)=>{
    const sp=W8.speed,T=U.uTime.value;W8.ft+=dt*sp/60;while(W8.ft>=1){W8.ft-=1;W8.y++;yearly();yb.textContent='📅 '+W8.y;}
    if(sp){W8.ev-=dt*sp;if(W8.ev<=0){W8.ev=25;EV[(Math.random()*EV.length)|0]();}}
    W8.sv+=dt;if(W8.sv>20){W8.sv=0;save();}
    for(let q=w8m.length-1;q>=0;q--){const m=w8m[q];m.t+=dt*Math.max(1,sp)/18;const t=Math.min(m.t,1),x=m.sx+(m.tx-m.sx)*t,z=m.sz+(m.tz-m.sz)*t;m.g.position.set(x,Math.max(0,tH(x,z,0)),z);if(m.t>=1){battle(m);w8root.remove(m.g);w8m.splice(q,1);}}
    for(const k in foe)delete foe[k];for(const w of w7wars){w.a.forEach(k=>foe[k]=w.d[0]);w.d.forEach(k=>foe[k]=w.a[0]);}
    NS.forEach((s,i)=>{const o=capPos[s.k],f=capPos[foe[s.k]],tx=f?(o[0]+f[0])/2:o[0],tz=f?(o[1]+f[1])/2:o[1];s.cx+=(tx-s.cx)*Math.min(1,dt*.05);s.cz+=(tz-s.cz)*Math.min(1,dt*.05);
      const a=s.ph+s.w*T,x=s.cx+s.r1*Math.cos(a),z=s.cz+s.r2*Math.sin(a),yaw=Math.atan2(s.r2*Math.cos(a)*s.w,-s.r1*Math.sin(a)*s.w),c=Math.cos(-yaw),sn=Math.sin(-yaw);
      dummy.position.set(x,s.al,z);dummy.rotation.set(0,-yaw,0);dummy.scale.setScalar(4);dummy.updateMatrix();shM.setMatrixAt(i,dummy.matrix);
      for(let sd=0;sd<2;sd++){const lz=(sd?-1:1)*26*4,lx=30*4;dummy.position.set(x+lx*c+lz*sn,s.al-20,z-lx*sn+lz*c);dummy.scale.setScalar(4);dummy.updateMatrix();bnM.setMatrixAt(i*2+sd,dummy.matrix);}});
    shM.instanceMatrix.needsUpdate=bnM.instanceMatrix.needsUpdate=true;w8root.visible=ag<80000;lmRoot.visible=ag<25000;
  };
  }catch(e){console.error('v8',e);}
  /* ===== fin v8 ===== */
  
  /* barco pilotable */
  let v7_sailOn=false,v7_sailH=0;const v7_shipG=new THREE.Group();
  {const hm=v7_mkm(0x7a2f2f),wm=v7_mkm(0xe8e2d6);const h1=new THREE.Mesh(new THREE.BoxGeometry(60,10,18),hm);h1.position.y=5;const h2=new THREE.Mesh(new THREE.BoxGeometry(16,11,12),wm);h2.position.set(-10,15,0);const ms=new THREE.Mesh(new THREE.CylinderGeometry(.8,.8,40,6),wm);ms.position.set(8,30,0);v7_shipG.add(h1,h2,ms);v7_shipG.visible=false;scene.add(v7_shipG);}
  function sailStep(dt){
    v7_sailH+=joyX*dt*.8;const v=joyY>0?joyY*90:joyY*30,nx=v7_shipG.position.x+Math.cos(v7_sailH)*v*dt,nz=v7_shipG.position.z+Math.sin(v7_sailH)*v*dt;
    if(tH(nx,nz,0)<-3){v7_shipG.position.x=nx;v7_shipG.position.z=nz;}
    v7_shipG.position.y=U.uLvl.value+Math.sin(U.uTime.value*1.3)*.5;v7_shipG.rotation.y=-v7_sailH;v7_shipG.rotation.z=Math.sin(U.uTime.value*.9)*.03;
    yaw=v7_sailH;pit=-.22;pos.set(v7_shipG.position.x-Math.cos(v7_sailH)*150,v7_shipG.position.y+55,v7_shipG.position.z-Math.sin(v7_sailH)*150);
  }
  const v7_sailBtn=document.createElement('button');v7_sailBtn.className='chip';v7_sailBtn.textContent='⚓ Barco';climateBtn.parentNode.appendChild(v7_sailBtn);
  v7_sailBtn.onclick=()=>{
    if(v7_sailOn){v7_sailOn=false;v7_shipG.visible=false;pos.y+=400;v7_sailBtn.textContent='⚓ Barco';return;}
    if(walk)wkb.click();let found=null;
    for(let r=500;r<80000&&!found;r+=1500)for(let q=0;q<16;q++){const a=q*.3927,x=pos.x+Math.cos(a)*r,z=pos.z+Math.sin(a)*r;if(tH(x,z,0)<-12){found=[x,z];break;}}
    if(!found){st.textContent='No hay mar cerca';return;}
    v7_shipG.position.set(found[0],0,found[1]);v7_shipG.visible=true;v7_sailOn=true;v7_sailBtn.textContent='⚓ Bajar';
  };
  /* peces, huida de inundaciones, foto */
  const v7_fN=150,v7_fp=new Float32Array(v7_fN*3),v7_fg=new THREE.BufferGeometry();v7_fg.setAttribute('position',new THREE.BufferAttribute(v7_fp,3));
  const v7_fish=new THREE.Points(v7_fg,new THREE.PointsMaterial({color:0xcfe3f2,size:3,sizeAttenuation:true}));v7_fish.frustumCulled=false;v7_fish.visible=false;scene.add(v7_fish);
  const v7_fl=[];for(let i=0;i<40;i++)v7_fl.push({x:0,z:0,s:0});
  const v7_flm=new THREE.InstancedMesh(new THREE.BoxGeometry(.7,1.7,.7),new THREE.MeshBasicMaterial({color:0xffe14a}),40);v7_flm.frustumCulled=false;v7_flm.visible=false;scene.add(v7_flm);const v7_fd=new THREE.Object3D();
  const v7_phb=document.createElement('button');v7_phb.className='chip';v7_phb.textContent='📷 Foto';climateBtn.parentNode.appendChild(v7_phb);
  const v7_phx=document.createElement('button');v7_phx.className='chip';v7_phx.textContent='✕';v7_phx.style.cssText='position:fixed;top:12px;left:12px;z-index:7;pointer-events:auto;display:none';document.body.appendChild(v7_phx);
  const v7_hideEls=()=>document.querySelectorAll('.ui,#mm,#moveJoy');
  v7_phb.onclick=()=>{v7_hideEls().forEach(e=>e.style.visibility='hidden');v7_phx.style.display='block';};
  v7_phx.onclick=()=>{v7_hideEls().forEach(e=>e.style.visibility='');v7_phx.style.display='none';};
  function ext2(dt,mode){
    const h0=tH(pos.x,pos.z,0),ag=pos.y-Math.max(h0,0),T=U.uTime.value,ph=seasonClock/95;
    v7_grow.value=seasonIndex===0?.15+.85*ph:seasonIndex===1?1:seasonIndex===2?1-.85*ph:.12;
    const fl2=!!(mode.rain||mode.storm);riverRoot.children.forEach(o=>{if(o.userData.fl)o.visible=fl2;});
    if(Math.hypot(pos.x-ecoX,pos.z-ecoZ)>9000){rebuildEco(pos.x,pos.z);ecoX=pos.x;ecoZ=pos.z;}
    ecoRoot.visible=ag<20000;v7_armyRoot.visible=w7root.visible=ag<60000;
    updateInfrastructure(ag);
    warStep(dt);w8tick(dt,ag);
    if(h0<40&&h0>-60&&ag<1500){const b=1+5*(1-ag/1500)*(.5+.5*Math.sin(T*.02));U.uFog.value*=b;scene.fog.density*=b;}
    if(Math.hypot(pos.x-CALD.x,pos.z-CALD.z)<CALD.r*4&&quakeAmp<=0&&Math.random()<dt/80){quakeAmp=1;startTsunami(CALD.x,CALD.z);st.textContent='🌋 Terremoto y tsunami (caldera)';}
    const cx=Math.round(pos.x/500)*500,cz=Math.round(pos.z/500)*500;v7_fish.visible=tH(cx,cz,0)<-12&&ag<800;
    if(v7_fish.visible){for(let i=0;i<v7_fN;i++){const t=T*.5+i;v7_fp.set([cx+Math.cos(t+i*.7)*(60+i%7*25),U.uLvl.value-4-(i%9)*2.2,cz+Math.sin(t*.9+i)*(60+i%5*30)],i*3);}v7_fg.attributes.position.needsUpdate=true;}
    v7_flm.visible=fl2&&ag<1200;
    if(v7_flm.visible){v7_fl.forEach((p,i)=>{if(!p.s||Math.hypot(p.x-pos.x,p.z-pos.z)>700){const a=Math.random()*6.283,r=40+Math.random()*500;p.x=pos.x+Math.cos(a)*r;p.z=pos.z+Math.sin(a)*r;p.s=1;}
      const e=12,gx=tH(p.x+e,p.z,1)-tH(p.x-e,p.z,1),gz=tH(p.x,p.z+e,1)-tH(p.x,p.z-e,1),l=Math.hypot(gx,gz)||1;p.x+=gx/l*dt*5;p.z+=gz/l*dt*5;
      v7_fd.position.set(p.x,Math.max(0,tH(p.x,p.z,1))+.9,p.z);v7_fd.updateMatrix();v7_flm.setMatrixAt(i,v7_fd.matrix);});v7_flm.instanceMatrix.needsUpdate=true;}
  }
  /* ===== fin v7 ===== */

  addEventListener('resize',resize);resize();
  document.getElementById('ld').style.display='none';
  let last=performance.now(),ema=.016,acc=0,lastRg=0,fc=0;const f=new THREE.Vector3();
  /* ===== WORLD_SOULS_CYBER_AFFAIRS_V3: publicidad, neón, NPC, crimen y diplomacia ===== */
  const cyberAffairsRoot=new THREE.Group();scene.add(cyberAffairsRoot);
  const cyberPeople=[];
  const cyberNeonMats=['#24eaff','#ff3fc8','#b4ff45','#ffb347','#a18aff'].map(c=>new THREE.MeshStandardMaterial({color:0xffffff,emissive:new THREE.Color(c),emissiveIntensity:1.25,roughness:.28}));
  const cyberDarkMat=new THREE.MeshStandardMaterial({color:0x111923,metalness:.72,roughness:.38});
  const cyberGlassMat=new THREE.MeshStandardMaterial({color:0x152b3a,metalness:.45,roughness:.22,emissive:0x06121d});
  const cyberHQs=[
    {name:'OUU',full:'Organización de Urath Unida',role:'Diplomacia, tratados y misiones de paz',color:'#39e8ff',pick:'capital'},
    {name:'ACIM',full:'Agencia de Contra-Inteligencia Mundial',role:'Contraespionaje y seguridad estratégica',color:'#ff4f91',pick:'industrial'},
    {name:'INTERUR',full:'Policía Mundial',role:'Cooperación policial y operaciones transfronterizas',color:'#ffd34e',pick:'capital2'},
    {name:'AIEU',full:'Agencia Internacional de Energía de Urath',role:'Coordinación energética y redes eléctricas',color:'#a8ff55',pick:'industrial2'},
    {name:'BEMU',full:'Banco Económico Mundial de Urath',role:'Finanzas, reconstrucción y desarrollo',color:'#a88bff',pick:'coastal'},
    {name:'OSU',full:'Organización Sanitaria de Urath',role:'Salud pública y respuesta a epidemias',color:'#57ffc5',pick:'lake'},
    {name:'TIU',full:'Tribunal Internacional de Urath',role:'Arbitraje y justicia internacional',color:'#ff9d55',pick:'inland'}
  ];
  const cyberMafias=[
    {name:'La Sombra Carmesí',tag:'contrabando y extorsión',color:'#ff3e57'},
    {name:'Consorcio Víbora',tag:'tráfico tecnológico y corrupción',color:'#b7ff45'},
    {name:'Los Hijos del Neón',tag:'protección ilegal y apuestas',color:'#d85cff'},
    {name:'Círculo de Obsidiana',tag:'lavado de dinero y espionaje',color:'#ffae42'},
    {name:'Sindicato del Puerto',tag:'contrabando marítimo',color:'#45d9ff'},
    {name:'La Corona Gris',tag:'mercenarios y mercado negro',color:'#c4cbd5'}
  ];
  let cyberBuiltX=1e12,cyberBuiltZ=1e12,cyberDay=-1,cyberNews=[],cyberMafiaState=[];
  const cyberPick=(arr,i)=>arr[((i%arr.length)+arr.length)%arr.length];
  function cyberTextTexture(text,color='#ffffff',w=512,h=128){
    const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');
    x.fillStyle='#07111ddd';x.fillRect(0,0,w,h);x.strokeStyle=color;x.lineWidth=8;x.strokeRect(5,5,w-10,h-10);
    x.shadowColor=color;x.shadowBlur=18;x.fillStyle=color;x.font='bold '+Math.floor(h*.42)+'px Arial';x.textAlign='center';x.textBaseline='middle';
    let label=String(text||'').toUpperCase();if(label.length>25)label=label.slice(0,25);x.fillText(label,w/2,h/2,w-28);
    const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return t;
  }
  function cyberBillboard(C,idx,kind='ad'){
    const a=(C.ang||0)+idx*2.399963,rad=C.R*(1.45+(idx%2)*.34),x=C.x+Math.cos(a)*rad,z=C.z+Math.sin(a)*rad,y=Math.max(8,tH(x,z,1));
    if(y>1750)return;
    const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=-a+.18;
    const w=kind==='ad'?Math.max(95,C.R*.52):Math.max(70,C.R*.34),h=kind==='ad'?Math.max(42,C.R*.2):Math.max(32,C.R*.14),color=kind==='ad'?C.neon:C.neo2;
    const frame=new THREE.Mesh(new THREE.BoxGeometry(w+12,h+12,7),cyberDarkMat);frame.position.y=h*.5+18;g.add(frame);
    const panel=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshStandardMaterial({map:cyberTextTexture(kind==='ad'?cyberPick(['NOVA','URATH NET','NEON DISTRICT','SKYLINE','NIGHT MARKET','VOLT ENERGY'],C.i+idx):'LIVE NEWS',color),emissive:0xffffff,emissiveMap:null,emissiveIntensity:.24,side:THREE.DoubleSide,roughness:.3}));panel.position.set(0,h*.5+18,4.2);g.add(panel);
    const glow=new THREE.Mesh(new THREE.BoxGeometry(w+18,2.5,9),cyberNeonMats[(C.i+idx)%cyberNeonMats.length]);glow.position.y=h+21;g.add(glow);
    const mast=new THREE.Mesh(new THREE.BoxGeometry(7,30,7),cyberDarkMat);mast.position.y=3;g.add(mast);
    cyberAffairsRoot.add(g);
  }
  function cyberNeonDistrict(C,idx){
    const a=(C.ang||0)+idx*1.618,rad=C.R*(.82+(idx%3)*.22),x=C.x+Math.cos(a)*rad,z=C.z+Math.sin(a)*rad,y=Math.max(4,tH(x,z,1));if(y>1700)return;
    const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=-a;
    const h=Math.max(45,C.R*.34),w=Math.max(32,C.R*.2),d=w*.72;
    const body=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),cyberGlassMat);body.position.y=h/2;g.add(body);
    for(let k=0;k<4;k++){
      const strip=new THREE.Mesh(new THREE.BoxGeometry(w+5,2.8,d+5),new THREE.MeshStandardMaterial({color:C.neon,emissive:new THREE.Color(C.neon),emissiveIntensity:1.15,roughness:.3}));strip.position.y=h*(.2+k*.19);g.add(strip);
    }
    const roof=new THREE.Mesh(new THREE.BoxGeometry(w*.38,12,d*.38),new THREE.MeshStandardMaterial({color:C.neo2,emissive:new THREE.Color(C.neo2),emissiveIntensity:1.2,roughness:.3}));roof.position.y=h+6;g.add(roof);cyberAffairsRoot.add(g);
  }
  function cyberNPC(C,n){
    const a=(C.ang||0)+n*2.399963+seeded(C.i,n)*.7,rad=C.R*(.45+seeded(n+30,C.i)*1.5),x=C.x+Math.cos(a)*rad,z=C.z+Math.sin(a)*rad,y=tH(x,z,1);if(y<2||y>1600)return;
    const g=new THREE.Group();g.position.set(x,y,z);
    const coat=new THREE.MeshStandardMaterial({color:new THREE.Color(C.flagColor||C.neon),roughness:.72});
    /* Escala humana real: el avatar mide aproximadamente 1,6 m, no decenas de metros. */
    const torso=new THREE.Mesh(new THREE.CylinderGeometry(.15,.22,.66,6),coat);torso.position.y=.96;g.add(torso);
    const head=new THREE.Mesh(new THREE.SphereGeometry(.13,8,7),new THREE.MeshStandardMaterial({color:0xb98c70,roughness:.9}));head.position.y=1.39;g.add(head);
    const legMat=new THREE.MeshStandardMaterial({color:0x171d28,roughness:.9});for(let side of [-1,1]){const leg=new THREE.Mesh(new THREE.BoxGeometry(.11,.55,.13),legMat);leg.position.set(side*.105,.275,0);g.add(leg);}
    const visor=new THREE.Mesh(new THREE.BoxGeometry(.21,.035,.025),new THREE.MeshStandardMaterial({color:C.neo2,emissive:new THREE.Color(C.neo2),emissiveIntensity:1.3}));visor.position.set(0,1.42,.12);g.add(visor);
    g.userData.walk={a,rad,phase:seeded(C.i,n+81)*Math.PI*2,speed:.16+seeded(n+8,C.i)*.12,cx:C.x,cz:C.z};cyberAffairsRoot.add(g);cyberPeople.push(g);
  }
  function cyberOrgCity(org,index){
    const eligible=CITY.filter(C=>org.pick==='capital'||org.pick==='capital2'?C.capital:org.pick==='industrial'||org.pick==='industrial2'?C.industrial:org.pick==='coastal'?C.coastal:org.pick==='lake'?C.lakeside:!C.coastal&&!C.mountain);
    return eligible.length?eligible[(index*3+Math.floor(index/2))%eligible.length]:CITY[(index*7)%CITY.length];
  }
  const cyberOrgAssignments=cyberHQs.map((o,i)=>({...o,city:cyberOrgCity(o,i)}));
  function cyberHQ(org,hostCity=org.city){
    const C=hostCity;if(!C)return;const a=(C.ang||0)+Math.PI*.37,rad=C.R*1.35+320,x=C.x+Math.cos(a)*rad,z=C.z+Math.sin(a)*rad,y=tH(x,z,1);if(y<2||y>1700)return;
    const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=-a;
    const base=new THREE.Mesh(new THREE.BoxGeometry(90,14,72),cyberDarkMat);base.position.y=7;g.add(base);
    const tower=new THREE.Mesh(new THREE.BoxGeometry(48,105,44),cyberGlassMat);tower.position.y=66;g.add(tower);
    const cap=new THREE.Mesh(new THREE.BoxGeometry(58,5,54),new THREE.MeshStandardMaterial({color:0xffffff,emissive:new THREE.Color(org.color),emissiveIntensity:1.4}));cap.position.y=120;g.add(cap);
    const sign=new THREE.Mesh(new THREE.PlaneGeometry(74,22),new THREE.MeshStandardMaterial({map:cyberTextTexture(org.name,org.color,512,128),side:THREE.DoubleSide,emissive:0xffffff,emissiveIntensity:.25}));sign.position.set(0,76,23);g.add(sign);
    const flagPole=new THREE.Mesh(new THREE.CylinderGeometry(1.3,1.3,24,6),cyberDarkMat);flagPole.position.set(33,133,0);g.add(flagPole);
    const flag=new THREE.Mesh(new THREE.PlaneGeometry(17,10),kingdomFlagMaterial(META.K[C.k-1]||META.K[0]));flag.position.set(41,139,1);g.add(flag);
    cyberAffairsRoot.add(g);
  }
  function cyberMafiaSpot(C,i){
    const a=(C.ang||0)+i*2.1+1.1,rad=C.R*1.85+850,x=C.x+Math.cos(a)*rad,z=C.z+Math.sin(a)*rad,y=tH(x,z,1);if(y<2||y>1500)return;
    const gang=cyberPick(cyberMafias,C.i+i),g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=-a;
    const hideout=new THREE.Mesh(new THREE.BoxGeometry(42,22,36),cyberDarkMat);hideout.position.y=11;g.add(hideout);
    const roof=new THREE.Mesh(new THREE.BoxGeometry(48,3,42),new THREE.MeshStandardMaterial({color:0xffffff,emissive:new THREE.Color(gang.color),emissiveIntensity:1.15}));roof.position.y=23;g.add(roof);
    const sign=new THREE.Mesh(new THREE.PlaneGeometry(34,9),new THREE.MeshStandardMaterial({map:cyberTextTexture('UNDERGROUND',gang.color,512,128),side:THREE.DoubleSide}));sign.position.set(0,16,18.5);g.add(sign);cyberAffairsRoot.add(g);
    cyberMafiaState.push({gang,city:C.name,country:META.K[C.k-1]?.[0]||'Territorio desconocido',influence:25+Math.floor(seeded(C.i,i)*65)});
  }
  function rebuildCyberCities(cx,cz){
    cyberAffairsRoot.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material){const ms=Array.isArray(o.material)?o.material:[o.material];for(const m of ms){if(m.map&&m.map.isCanvasTexture)m.map.dispose();}}});
    while(cyberAffairsRoot.children.length)cyberAffairsRoot.remove(cyberAffairsRoot.children[0]);cyberPeople.length=0;cyberMafiaState.length=0;
    const near=CITY.map(C=>({C,d:Math.hypot(C.x-cx,C.z-cz)})).sort((a,b)=>a.d-b.d).slice(0,10).map(v=>v.C);
    for(const C of near){
      for(let i=0;i<3;i++){cyberBillboard(C,i,'ad');cyberNeonDistrict(C,i);}
      for(let n=0;n<5;n++)cyberNPC(C,n);
      for(let m=0;m<2;m++)cyberMafiaSpot(C,m);
    }
    const usedHQCities=new Set();
    cyberOrgAssignments.forEach((org,i)=>{
      const host=org.city&&near.includes(org.city)?org.city:(near.find(C=>!usedHQCities.has(C))||near[i%near.length]);
      if(host){usedHQCities.add(host);cyberHQ(org,host);}
    });
    cyberBuiltX=cx;cyberBuiltZ=cz;
  }
  let cyberPeopleLastTick=-1;
  function updateCyberPeople(){
    const t=U.uTime.value, tick=Math.floor(t*5);if(tick===cyberPeopleLastTick)return;cyberPeopleLastTick=tick;
    const day=Math.max(1,Math.floor(t/240)+1);if(day!==cyberDay){cyberDay=day;cyberNews=cyberMakeNews(day);if(cyberPanel.style.display!=='none')renderCyberPanel();}
    for(const g of cyberPeople){const w=g.userData.walk;if(!w)continue;const a=w.a+Math.sin(t*w.speed+w.phase)*.22,r=w.rad+Math.sin(t*.35+w.phase)*65,x=w.cx+Math.cos(a)*r,z=w.cz+Math.sin(a)*r;g.position.x=x;g.position.z=z;g.position.y=Math.max(2,tH(x,z,1));g.rotation.y=-a+Math.PI/2;}
  }
  const cyberPanel=document.createElement('section');cyberPanel.id='wosCyberPanel';cyberPanel.style.cssText='position:fixed;z-index:10020;right:16px;top:78px;width:min(440px,calc(100vw - 32px));max-height:72vh;overflow:auto;display:none;background:rgba(5,10,19,.96);color:#e8f6ff;border:1px solid #28d9ee;border-radius:12px;box-shadow:0 0 28px #00bfe455;padding:14px;font:13px/1.45 Arial,sans-serif;';
  document.body.appendChild(cyberPanel);
  const cyberButton=document.createElement('button');cyberButton.textContent='📰 Noticias / Mundo';cyberButton.style.cssText='position:fixed;z-index:10021;left:12px;top:124px;padding:10px 14px;border:1px solid #36eaff;border-radius:9px;background:#071522;color:#aaf7ff;font-weight:bold;box-shadow:0 0 16px #00cfff55;cursor:pointer;';document.body.appendChild(cyberButton);
  cyberButton.onclick=()=>{cyberPanel.style.display=cyberPanel.style.display==='none'?'block':'none';renderCyberPanel();};
  function cyberMakeNews(day){
    const city=cyberPick(CITY,day*13+5),country=META.K[city.k-1]?.[0]||'Urath',other=cyberPick(CITY,day*7+17),org=cyberPick(cyberHQs,day*3+1),gang=cyberPick(cyberMafias,day*5+2);
    const events=[
      ['🏙️','Expansión urbana',city.name+' anuncia un nuevo distrito vertical con transporte automatizado y publicidad holográfica.'],
      ['🌐','Cumbre internacional',org.name+' convoca una reunión en '+city.name+' para coordinar una respuesta entre países.'],
      ['🚨','Operativo policial','INTERUR informa de una operación contra redes de contrabando entre '+city.name+' y '+other.name+'.'],
      ['🕶️','Actividad clandestina','Informes locales vinculan a '+gang.name+' con nuevas operaciones en los alrededores de '+city.name+'.'],
      ['⚡','Infraestructura','Técnicos regionales trabajan en una nueva conexión energética para '+country+'.'],
      ['🚢','Comercio y transporte','El tráfico de mercancías aumenta en las rutas que conectan '+city.name+' con '+other.name+'.'],
      ['🛰️','Alerta tecnológica','La ACIM investiga una interferencia de comunicaciones detectada cerca de '+city.name+'.']
    ];
    const chosen=[];for(let i=0;i<4;i++)chosen.push(events[(day*3+i*2)%events.length]);return chosen;
  }
  function renderCyberPanel(){
    const day=Math.max(1,Math.floor(U.uTime.value/240)+1);if(day!==cyberDay){cyberDay=day;cyberNews=cyberMakeNews(day);}
    const news=cyberNews.map(e=>`<article style="border-left:3px solid #36dff2;padding:7px 9px;margin:8px 0;background:#0d1b2a"><b>${e[0]} ${e[1]}</b><div>${e[2]}</div></article>`).join('');
    const orgs=cyberOrgAssignments.map(o=>`<div style="padding:6px 0;border-bottom:1px solid #25384b"><b style="color:${o.color}">${o.name}</b> — ${o.full}<br><span style="color:#9bb4c8">Sede: ${o.city?.name||'Por establecer'} · ${o.role}</span></div>`).join('');
    const gangs=cyberMafias.map((g,i)=>`<div style="padding:5px 0"><b style="color:${g.color}">${g.name}</b> — ${g.tag}</div>`).join('');
    cyberPanel.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center"><h2 style="margin:0;color:#6af3ff">URATH // WORLD NETWORK</h2><button id="wosCyberClose" style="background:#172638;color:#fff;border:1px solid #557;border-radius:6px;padding:5px 9px">Cerrar</button></div><div style="color:#9bb4c8;margin:5px 0 12px">Edición diaria Nº ${day} · Noticias generadas por el mundo simulado</div><h3 style="color:#ffcf66">📰 Diario Mundial</h3>${news}<h3 style="color:#72e9ff">🏛️ Organizaciones internacionales y sedes</h3>${orgs}<h3 style="color:#ff7d9d">🕶️ Redes criminales conocidas</h3>${gangs}<p style="color:#7f98ad;font-size:11px">Las noticias y actividades criminales son simulaciones narrativas; no representan sucesos reales ni sistemas policiales autónomos.</p>`;
    const close=document.getElementById('wosCyberClose');if(close)close.onclick=()=>cyberPanel.style.display='none';
  }
  const cyberBaseRebuildCivic=rebuildCivicDistricts;
  rebuildCivicDistricts=function(cx,cz){cyberBaseRebuildCivic(cx,cz);rebuildCyberCities(cx,cz);};
  const cyberBaseUpdateExtras=updateExtras;
  updateExtras=function(dt){cyberBaseUpdateExtras(dt);if(!highSpeedTravel&&Math.hypot(pos.x-cyberBuiltX,pos.z-cyberBuiltZ)>52000)rebuildCyberCities(pos.x,pos.z);if(!highSpeedTravel)updateCyberPeople();};
  rebuildCyberCities(pos.x,pos.z);
  /* Las aeronaves entre ciudades también muestran la bandera de su país de origen. */
  planes.forEach((p,i)=>{
    const pole=new THREE.Mesh(new THREE.CylinderGeometry(.7,.7,12,5),cyberDarkMat);pole.position.set(-25,13,0);p.g.add(pole);
    const flag=new THREE.Mesh(new THREE.PlaneGeometry(10,6),kingdomFlagMaterial(META.K[i%META.K.length]));flag.position.set(-19,16,0);p.g.add(flag);p.flagMesh=flag;
  });
  const cyberBaseUpdatePlanes=updatePlanes;
  updatePlanes=function(dt){cyberBaseUpdatePlanes(dt);for(const p of planes)if(p.from&&p.flagMesh){const nation=META.K[p.from.k-1]||META.K[0];p.flagMesh.material=kingdomFlagMaterial(nation);}};
  /* Las naves marítimas conservan la bandera nacional auténtica del reino asignado a su ruta. */
  urathShipAgents.forEach(q=>{if(q.nation&&q.ship){q.ship.userData.nationalFlag=q.nation[0];}});
  /* ===== FIN WORLD_SOULS_CYBER_AFFAIRS_V3 ===== */

  let highSpeedTravel=false;
  function frame(now){
    const dt=Math.min(.1,(now-last)/1000);last=now;
    U.uTime.value=now/1000;applyLight(1-Math.exp(-dt*1.6));
    f.set(Math.cos(pit)*Math.cos(yaw),Math.sin(pit),Math.cos(pit)*Math.sin(yaw));
    const g0=Math.max(tH(pos.x,pos.z,0),0),agl=pos.y-g0;
    let sv=walk?WALK[wi]:SPD[spd]*(1+Math.min(agl,3e5)/3000);if(walk)sv/=1+Math.max(0,U.uLvl.value-Math.max(0,tH(pos.x,pos.z,0)))*.7;
    highSpeedTravel=!walk&&sv>=250000; // 250 km/s: prioriza desplazamiento y evita reconstrucciones locales masivas
    if(v7_sailOn){sailStep(dt);}else if(inside){
      const fwd=joyY,side=joyX;
      const nx=pos.x+(Math.cos(yaw)*fwd-Math.sin(yaw)*side)*sv*dt,nz=pos.z+(Math.sin(yaw)*fwd+Math.cos(yaw)*side)*sv*dt;
      const B=insideBuilding,W=Math.max(12,Math.min(25,B.w*.68)),D=Math.max(12,Math.min(25,B.dep*.68));
      const lx=(nx-B.x)*Math.cos(B.rot)-(nz-B.z)*Math.sin(B.rot),lz=(nx-B.x)*Math.sin(B.rot)+(nz-B.z)*Math.cos(B.rot);
      const margin=1.05,blocked=Math.abs(lx)>W/2-margin||Math.abs(lz)>D/2-margin;
      if(!blocked){pos.x=nx;pos.z=nz;}
      pos.y=Math.max(pos.y,B.y+.25+insideFloor*3.5+1.65);
      if(pos.y>B.y+3.5&&insideFloor<4)insideFloor=Math.min(insideFloor+1,Math.floor((pos.y-B.y)/3.5));
    }else if(walk){
      const ox=pos.x,oz=pos.z,fwd=joyY,side=joyX;
      const nx=ox+(Math.cos(yaw)*fwd-Math.sin(yaw)*side)*sv*dt,nz=oz+(Math.sin(yaw)*fwd+Math.cos(yaw)*side)*sv*dt;
      const gy0=Math.max(0,tH(ox,oz,1)),gy1=Math.max(0,tH(nx,nz,1));
      // Muestreo intermedio en pendientes: evita atravesar lomas entre dos fotogramas.
      const steps=Math.min(128,Math.max(1,Math.ceil(Math.hypot(nx-ox,nz-oz)/3)));let safe=true;
      for(let si=1;si<=steps;si++){const tt=si/steps,yy=Math.max(0,tH(ox+(nx-ox)*tt,oz+(nz-oz)*tt,1));if(!Number.isFinite(yy)){safe=false;break;}}
      if(safe){pos.x=nx;pos.z=nz;pos.y=gy1+1.8;}else{pos.x=ox;pos.z=oz;pos.y=gy0+1.8;}
    }else {
      const rightX=-Math.sin(yaw),rightZ=Math.cos(yaw);
      pos.x+=(f.x*joyY+rightX*joyX)*sv*dt;
      pos.y+=f.y*joyY*sv*dt;
      pos.z+=(f.z*joyY+rightZ*joyX)*sv*dt;
    }
    const la=Math.min(sv*1.2,30000),gB=Math.max(tH(pos.x+f.x*la,pos.z+f.z*la,0),tH(pos.x+f.x*200,pos.z+f.z*200,0),0)+60;
    if(!inside&&!walk&&pos.y<gB)pos.y+=(gB-pos.y)*Math.min(1,dt*2.5);
    if(!inside){pos.y=Math.min(Math.max(pos.y,Math.max(tH(pos.x,pos.z,0),0)+8),2e6);if(walk){const gy=Math.max(0,tH(pos.x,pos.z,1));pos.y=Number.isFinite(gy)?Math.max(gy,U.uLvl.value)+1.8:Math.max(0,tH(pos.x,pos.z,0))+1.8;}}
    const ag=pos.y-Math.max(tH(pos.x,pos.z,0),0);
    camera.near=clamp(ag*.15,walk?1:2.5,2e5);camera.updateProjectionMatrix();
    camera.position.copy(pos);camera.lookAt(pos.x+f.x,pos.y+f.y,pos.z+f.z);
    if(quakeAmp>0){camera.position.x+=(Math.random()-.5)*quakeAmp*8;camera.position.y+=(Math.random()-.5)*quakeAmp*8;camera.position.z+=(Math.random()-.5)*quakeAmp*8;quakeAmp=Math.max(0,quakeAmp-dt/12);}
    U.uFog.value=1.2e-5/(1+Math.pow(pos.y/6000,2));scene.fog.density=U.uFog.value*1.3;
    dome.position.copy(pos);water.position.set(pos.x,U.uLvl.value,pos.z);updLabels();updGlow();
    let prev=null;
    tmats.forEach((m,i)=>{const c=CELLS[i],cx=Math.floor(pos.x/(2*c))*2*c,cz=Math.floor(pos.z/(2*c))*2*c;m.uniforms.uCen.value.set(cx,cz);
      m.uniforms.uHole.value.set(prev?prev[0]:0,prev?prev[1]:0,prev?prev[2]:0);prev=[cx,cz,.94*TNC/2*c];});
    if(!highSpeedTravel){
      if(Math.hypot(pos.x-ruralLastX,pos.z-ruralLastZ)>14000){buildNearbyRuralRoads(pos.x,pos.z);regenRural(pos.x,pos.z);ruralLastX=pos.x;ruralLastZ=pos.z;}
      if(Math.hypot(pos.x-wildlifeLastX,pos.z-wildlifeLastZ)>9000)rebuildWildlife(pos.x,pos.z);
      if(Math.hypot(pos.x-civicLastX,pos.z-civicLastZ)>48000){rebuildCivicDistricts(pos.x,pos.z);civicLastX=pos.x;civicLastZ=pos.z;}
      if(Math.hypot(pos.x-shipLastX,pos.z-shipLastZ)>42000){rebuildUrathShips(pos.x,pos.z);shipLastX=pos.x;shipLastZ=pos.z;}
      updateUrathShips(dt);
    }else{
      // Oculta elementos locales durante el salto; no destruye sus sistemas ni datos.
      urathCivicRoot.visible=false;urathShipRoot.visible=false;wildlifeRoot.visible=false;
    }
    updateWeather(dt);
    urathCivicRoot.visible=!highSpeedTravel&&!inside&&ag<220000;
    urathShipRoot.visible=!highSpeedTravel&&ag<180000;

    wildlifeTick+=dt;if(wildlifeTick>.18){updateWildlife(wildlifeTick);wildlifeTick=0;}
    updateUrathPeople(dt);
    wildlifeRoot.visible=!highSpeedTravel&&!inside&&ag<9000;
    const nearGround=inside||(ag<4200);if(nearGround&&!inside)updMov(dt);
    trees.forEach(m=>m.visible=nearGround&&!inside);urbanDetailMeshes.forEach(m=>m.visible=nearGround&&!inside);urbanTrafficMeshes.forEach(m=>m.visible=nearGround&&!inside);pts.visible=nearGround&&!inside;if(!nearGround&&!inside)clearNear();
    if(nearGround&&now-lastRg>350&&Math.hypot(pos.x-rc[0],pos.z-rc[1])>1200){lastRg=now;try{regen(pos.x,pos.z);}catch(e){console.error(e);w7err(e);try{clearNear();}catch(_){}rc=[pos.x,pos.z];}}
    renderer.render(scene,camera);
    if(++fc%6===0)drawMM();
    ema=lerp(ema,dt,.05);acc+=dt;
    if(acc>.5){acc=0;st.textContent='alt '+(ag>=3000?(ag/1000).toFixed(1)+' km':Math.round(ag)+' m');if(ema>.034&&PR>.7){PR=Math.max(.7,PR-.15);resize();}}
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
resize();renderer.render(scene,camera);
setTimeout(build,60);


})();

    } catch (err) {
      console.error(err);
      showStartupError('Error: ' + (err && err.message ? err.message : String(err)));
    }
  } catch (err) {
    console.error(err);
    showStartupError('No se pudieron cargar las bibliotecas necesarias. ' +
      (err && err.message ? err.message : String(err)));
  }




})();
