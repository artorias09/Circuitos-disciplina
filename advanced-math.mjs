export function series({R,L,C,V,f,t,kind}){
for(const [k,x] of Object.entries({R,L,C,V,f,t}))if(!Number.isFinite(x)||x<0)throw Error("Parâmetro inválido: "+k);
if(R<=0||f<=0||V<=0||!["RC","RL","RLC"].includes(kind)||(kind!=="RC"&&L<=0)||(kind!=="RL"&&C<=0))throw Error("Use parâmetros positivos para os componentes ativos.");
const w=2*Math.PI*f,xl=kind==="RC"?0:w*L,xc=kind==="RL"?0:1/(w*C),x=xl-xc,z=Math.hypot(R,x),phase=Math.atan2(x,R),i=V/z;
let step,regime,tau,scale;
if(kind==="RC"){tau=R*C;scale=5*tau;step=V*(-Math.expm1(-t/tau));regime="Primeira ordem: tensão no capacitor"}
else if(kind==="RL"){tau=L/R;scale=5*tau;step=V/R*(-Math.expm1(-t/tau));regime="Primeira ordem: corrente no indutor"}
else{const a=R/(2*L),w0=1/Math.sqrt(L*C),d=a*a-w0*w0;
if(Math.abs(d)<=1e-8*w0*w0){step=V*(1-Math.exp(-a*t)*(1+a*t));regime="Criticamente amortecido";scale=8/a}
else if(d<0){const wd=Math.sqrt(-d);step=V*(1-Math.exp(-a*t)*(Math.cos(wd*t)+a/wd*Math.sin(wd*t)));regime="Subamortecido";scale=6/a}
else{const q=Math.sqrt(d),p1=-w0*w0/(a+q),p2=-a-q;step=V*(1-(p2*Math.exp(p1*t)-p1*Math.exp(p2*t))/(p2-p1));regime="Superamortecido";scale=7/(-p1)}}
return {z,phase:phase*180/Math.PI,i,P:i*i*R,Q:i*i*x,S:V*i,pf:R/z,step,regime,tau,scale,vc:i*xc,vl:i*xl,vr:i*R,fc:kind==="RC"?1/(2*Math.PI*R*C):kind==="RL"?R/(2*Math.PI*L):1/(2*Math.PI*Math.sqrt(L*C))};
}
export function exercise(seed){
if(!Number.isInteger(seed)||seed<0||seed>4294967295)throw Error('Semente inválida.');let x=seed>>>0;const next=()=>{x=(Math.imul(1664525,x)+1013904223)>>>0;return x/4294967296};const R1=1000*(1+Math.floor(next()*9)),R2=1000*(1+Math.floor(next()*9)),V=2+Math.floor(next()*11);return {R1,R2,V,I:V/(R1+R2)*1000,Vout:V*R2/(R1+R2)};
}
