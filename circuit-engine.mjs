export function engine(raw,mission){
if(typeof raw!=="string"||raw.length>100000)throw Error("Exportação inválida ou muito grande.");
const p=new Map(),es=[];
function root(x){if(!p.has(x))p.set(x,x);while(p.get(x)!==x)x=p.get(x);return x}
function join(a,b){p.set(root(a),root(b))}
for(const line of raw.trim().split(/\r?\n/)){
 const q=line.trim().split(/\s+/),t=q[0];if(!t||["$","o","x","h"].includes(t))continue;
 if(!["w","g","r","v"].includes(t))throw Error("Elemento ainda não suportado: "+t);
 if(q.length<6||q.slice(1,6).some(x=>!Number.isFinite(Number(x))))throw Error("Linha inválida.");
 const a=Number(q[1])+","+Number(q[2]),b=Number(q[3])+","+Number(q[4]);root(a);
 if(t==="g"){join(a,"GND");continue}root(b);
 if(t==="w"){join(a,b);continue}
 let value=Number(q[t==="r"?6:8]);if(t==="v"&&q[9]!==undefined)value+=Number(q[9]);
 if(t==="r"&&!(value>0&&Number.isFinite(value)))throw Error("Resistência inválida.");
 if(t==="v"&&(Number(q[6])!==0||!Number.isFinite(value)))throw Error("Somente fonte DC ideal é aceita.");
 es.push({t,a,b,value});
}
const vs=es.filter(e=>e.t==="v"),rs=es.filter(e=>e.t==="r");
if(vs.length!==1||!rs.length||es.length>80)throw Error("Use uma fonte DC e de 1 a 79 resistores.");
const v=vs[0];for(const e of es){e.a=root(e.a);e.b=root(e.b);if(e.a===e.b)throw Error("Componente em curto.")}
const nodes=[...new Set(es.flatMap(e=>[e.a,e.b]))],g=p.has("GND")?root("GND"):v.a;
if(!nodes.includes(g))throw Error("Terra desconectado.");
const reachable=new Set([g]);for(let i=0;i<nodes.length;i++)for(const e of es)if(reachable.has(e.a)||reachable.has(e.b)){reachable.add(e.a);reachable.add(e.b)}
if(nodes.some(x=>!reachable.has(x)))throw Error("Parte do circuito desconectada.");
const ids=nodes.filter(x=>x!==g),n=ids.length+1,A=Array.from({length:n},()=>Array(n+1).fill(0)),idx=x=>ids.indexOf(x);
for(const e of rs){let a=idx(e.a),b=idx(e.b),c=1/e.value;if(a>=0)A[a][a]+=c;if(b>=0)A[b][b]+=c;if(a>=0&&b>=0){A[a][b]-=c;A[b][a]-=c}}
const k=n-1,a=idx(v.a),b=idx(v.b);if(a>=0){A[a][k]=-1;A[k][a]=-1}if(b>=0){A[b][k]=1;A[k][b]=1}A[k][n]=v.value;
for(let j=0;j<n;j++){let k=j;for(let i=j+1;i<n;i++)if(Math.abs(A[i][j])>Math.abs(A[k][j]))k=i;if(Math.abs(A[k][j])<1e-12)throw Error("Sistema singular ou mal condicionado.");[A[k],A[j]]=[A[j],A[k]];let d=A[j][j];for(let c=j;c<=n;c++)A[j][c]/=d;for(let i=0;i<n;i++)if(i!==j){d=A[i][j];for(let c=j;c<=n;c++)A[i][c]-=d*A[j][c]}}
const volt=x=>x===g?0:A[idx(x)][n],readings=rs.map(e=>({ohms:e.value,volts:Math.abs(volt(e.a)-volt(e.b)),amps:Math.abs(volt(e.a)-volt(e.b))/e.value})),near=(x,y)=>Math.abs(x-y)<=Math.abs(y)*.02+1e-10,eq=(e,x,y)=>(e.a===x&&e.b===y)||(e.a===y&&e.b===x);
if(!readings.every(r=>Number.isFinite(r.volts)&&Number.isFinite(r.amps))||!Number.isFinite(A[k][n]))throw Error("Resultado não finito.");
const sourcePower=v.value*A[k][n],loadPower=readings.reduce((sum,r)=>sum+r.volts*r.amps,0);
if(Math.abs(Math.abs(sourcePower)-loadPower)>1e-8*Math.max(loadPower,Math.abs(sourcePower),1e-12))throw Error("Balanço de potência inconsistente.");
const checks=[],targets=[[[1000,5]],[[2000,4],[3000,6]],[[2000,6],[3000,6],[6000,6]]][mission];
if(targets){checks.push(["Fonte DC",near(v.value,[5,10,12][mission])]);checks.push(["Resistores e valores",rs.length===targets.length&&targets.every(([r])=>rs.some(e=>near(e.value,r)))]);let topology=false;
if(mission===0)topology=rs.length===1&&eq(rs[0],v.a,v.b);
if(mission===1)topology=rs.length===2&&nodes.length===3&&nodes.every(x=>es.filter(e=>e.a===x||e.b===x).length===2);
if(mission===2){const m=nodes.find(x=>x!==v.a&&x!==v.b),r=rs.find(e=>near(e.value,2000)),loads=rs.filter(e=>!near(e.value,2000));topology=nodes.length===3&&rs.length===3&&!!r&&eq(r,v.b,m)&&loads.length===2&&loads.every(e=>eq(e,m,v.a))}
checks.push(["Topologia elétrica",topology]);checks.push(["Quedas de tensão e correntes",targets.every(([r,u])=>readings.some(e=>near(e.ohms,r)&&near(e.volts,u)&&near(e.amps,u/r)))]);
}
return {readings,checks,passed:checks.length>0&&checks.every(c=>c[1]),sourceCurrent:Math.abs(A[k][n]),loadPower,nodeVoltages:Object.fromEntries(nodes.map(x=>[x,volt(x)]))};
}
