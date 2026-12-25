import{a as C,b as E,c as w}from"./chunk-I3K3S3P2.js";import{a as h,e as O}from"./chunk-5U2UU6YY.js";var G=C+`
uniform sampler2D from,to,field;uniform float t,wet,full,paint;
const vec2 BOX=vec2(1040.,800.);
float map(vec2 p){vec2 k=vec2(.004,0.);return .25*(texture2D(field,p+k.xy).r+texture2D(field,p-k.xy).r+texture2D(field,p+k.yx).r+texture2D(field,p-k.yx).r);} // 8-bit steps, smoothed
float when(vec2 p){return map(p)*1.02+(noise(p*vec2(5.,4.)+3.)-.5)*.03;}
void main(){
  vec2 e=vec2(7.)/BOX;vec4 f=texture2D(field,uv);float m=when(uv)+f.b*full*paint*.1; // glass and rims follow a moment after the paint
  vec2 g=vec2(when(uv+vec2(e.x,0.))-when(uv-vec2(e.x,0.)),when(uv+vec2(0.,e.y))-when(uv-vec2(0.,e.y)))/14.;
  float slope=max(length(g),.00055);vec2 n=g/max(length(g),1e-5);
  float s=(t-m)/slope;                       // distance behind the edge, in picture pixels
  float skin=clamp(f.g*paint+f.b*full,0.,1.);
  vec2 o=vec2(15.)/BOX;float deep=f.g;       // 1 well inside a panel, 0 near its edge, so nothing outside the paint is dragged in
  deep*=texture2D(field,uv+vec2(o.x,0.)).g*texture2D(field,uv-vec2(o.x,0.)).g*texture2D(field,uv+vec2(0.,o.y)).g*texture2D(field,uv-vec2(0.,o.y)).g;
  vec2 q=uv*BOX;vec2 along=vec2(-n.y,n.x);
  float lip=smoothstep(20.,0.,s)*step(0.,s),damp=wet*smoothstep(170.,10.,s)*step(0.,s);
  vec2 ripple=vec2(noise(q*.03)-.5,noise(q*.03+19.)-.5)*13.*damp+vec2(noise(q*.012+7.)-.5,noise(q*.012+31.)-.5)*22.*damp;
  vec2 bend=n*lip*lip*13.;                   // the rolled lip acts as a lens
  vec3 a=texture2D(from,uv).rgb,b=texture2D(to,uv+(ripple+bend)*deep/BOX).rgb;
  float covered=smoothstep(-.8,.8,s);vec3 c=mix(a,b,covered);
  float shade=exp(min(s,0.)/11.)*(1.-covered)*.55*skin;c*=1.-shade;        // contact shadow in front of the film
  float gate=.5+.5*noise(vec2(dot(q,along)*.012,t*3.)),line=exp(-pow((s-2.2)/1.5,2.))*gate+exp(-pow((s-13.)/4.5,2.))*.16;
  c+=vec3(.93,.96,1.)*line*skin*.8;
  float streak=smoothstep(.62,.95,noise(vec2(dot(q,along)*.11,dot(q,n)*.01)))*damp*(1.-lip);c+=streak*f.g*.09*(.4+c);
  gl_FragColor=vec4(c,1.);
}`,P=e=>e<.5?4*e*e*e:1-Math.pow(-2*e+2,3)/2;function X(e){let o=E(e,G,["from","to","field"]);if(!o)return null;let d=0,s=(t,a,l,x,q,n,f=1)=>new Promise(m=>{cancelAnimationFrame(d);let r=performance.now(),v=b=>{let y=Math.min(1,(b-r)/l);o.draw({t:t+(a-t)*n(y),wet:x,full:q,paint:f}),y<1?d=requestAnimationFrame(v):m()};v(r)});return{size(t){let a=Math.min(1040,Math.round(t));e.width!==a&&(e.width=a,e.height=Math.round(a*800/1040))},load(t,a,l){o.image("from",t),o.image("to",a),o.image("field",l)},still(t,a,l){o.draw({t,wet:l,full:a,paint:l})},lay:t=>s(-.03,1.32,2100,1,t,a=>.55*P(a)+.45*a),glass:t=>s(t?-.03:1.2,t?1.2:-.03,900,0,1,P,0),stop(){cancelAnimationFrame(d)}}}function j(e){if(!e)return null;let o=h("[data-car]",e),d=h(".room",e),s=new Image(1040,800),t=document.createElement("canvas"),a=h("[data-wearing]",e),l=h("[data-tag]",e),x=matchMedia("(min-width:600px)"),q=matchMedia("(prefers-reduced-motion:reduce)");s.alt="",t.setAttribute("aria-hidden","true");let n,f="bare",m=null,r=0,v=!0,b=()=>x.matches?e.dataset.side:"left",y=()=>d.currentSrc.endsWith(".avif")?"avif":"webp",k=i=>`/ninety-nine-protection-preview/img/hero-wide-${b()}-${i}-car.${y()}`,A=i=>i.endsWith("full"),F=async(i,c)=>{s.src=k(i);try{await s.decode()}catch{}c===r&&(s.isConnected||o.append(s),s.hidden=i==="bare",e.classList.remove("moving"),f=i)},B=i=>{a.textContent=O[`car.${i.offer==="full-package"?"full":"ppf"}.${i.finish}`]},g=i=>{l.textContent=O["car.tag."+i]};async function W(i){let c=i.finish+(i.offer==="full-package"?"-full":"");if(c===m)return;m=c;let u=++r;if(n?.stop(),q.matches)return B(i),g("on"),F(c,u);try{d.complete||await new Promise(p=>d.addEventListener("load",p,{once:!0}));let[z,M,$,L]=await Promise.all([w(k("bare")),w(k(f)),w(k(c)),w(`/ninety-nine-protection-preview/img/field-${b()}.webp`)]);if(u!==r||v&&(v=!1,g("bare"),await new Promise(p=>setTimeout(p,500)),u!==r))return;if(n??=X(t),!n)throw new Error("no WebGL");t.isConnected||o.append(t),n.size(o.clientWidth*Math.min(devicePixelRatio,2));let D=A(c);if(f.split("-")[0]===i.finish)D?n.load(M,$,L):n.load($,M,L),n.still(D?-.03:1.2,1,0),e.classList.add("moving"),await n.glass(D);else{let p=D||A(f)?1:0;g("going"),n.load(f==="bare"?z:M,$,L),n.still(-.03,p,1),e.classList.add("moving"),await n.lay(p)}if(u!==r)return}catch{}u===r&&(B(i),g("on"),await F(c,u))}return x.addEventListener("change",()=>{m&&F(m,++r),g("on")}),{wear:W}}export{j as heroFilm};
