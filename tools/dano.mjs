import{RE}from'./recursos.mjs';import{spawn}from'node:child_process';import{availableParallelism}from'node:os';import{Mundo,MU_LISTO}from'../src/Mundo.js';import{Bot}from'../src/Bot.js';import{MP_LISTA}from'../src/Mapas.js';import{RG_ARMAS as AR,RG_LISTA,RG_ROTAS}from'../src/Reglas.js';RG_ROTAS.length=0;
const[,,q='',N='8',hi]=process.argv,LW=q&&q!=='todas'?q.split(','):RG_LISTA;
if(hi==null){
  const n=Math.min(8,availableParallelism()),r=[];await Promise.all(Array.from({length:n},(_,i)=>new Promise(ok=>{const p=spawn(process.execPath,[process.argv[1],LW.join(),N,i+'/'+n]);let s='';p.stdout.on('data',d=>s+=d);p.stderr.pipe(process.stderr);p.on('close',()=>{for(const l of s.split('\n'))if(l)r.push(JSON.parse(l));ok();});})));
  r.sort((a,b)=>b.d-a.d);console.log('arma  nombre                     mun  dano/tiro  acierta  mejor  propio  elim  suelo  seg');for(const x of r)console.log(x.w.padEnd(5),AR[x.w].n.padEnd(26),String(AR[x.w].m).padStart(3),x.d.toFixed(1).padStart(9),(x.h*100).toFixed(0).padStart(7)+'%',String(x.x).padStart(6),x.p.toFixed(1).padStart(7),x.e.toFixed(2).padStart(6),String(x.s).padStart(6),x.t.toFixed(1).padStart(5));process.exit();
}
await MU_LISTO;const[a,b]=hi.split('/').map(Number),MA=MP_LISTA(RE).filter(x=>x[1]>1300&&x[1]<2100).map(x=>x[0]);
const AREA=M=>M.S.e.reduce((s,e)=>s+(e.c?0:e.p.reduce((s,p)=>{let a=0;const q=p[0];for(let i=0,j=q.length-2;i<q.length;j=i,i+=2)a+=q[j]*q[i+1]-q[i]*q[j+1];return s+Math.abs(a)/128;},0)),0);
for(let k=a;k<LW.length;k+=b){
  const w=LW[k],R={w,d:0,h:0,x:0,p:0,e:0,s:0,t:0};let n=0;
  for(let m=0;m<+N;m++){
    const M=new Mundo(RE,{m:MA[(m*7+3)%MA.length],r:m*991+5,j:Array.from({length:4},(_,i)=>({id:'bot'+i,n:'B',bot:1,ro:[]})),cf:[0,0,0,RG_LISTA.indexOf(w)+1,0,0,0]}),B=new Bot(),a0=AREA(M);let q=0,d=0,t0=0;
    for(let t=0;t<9000&&q<9&&M.S.tu.f!=='final';t++){
      const i=M.S.tu.i,j=M.S.j[i];let c=0,e=[];if(j)[c,e]=B.mando(M,i);
      for(const x of M.paso(c,e)){if(x[0]==='tiro'){q++;d=0;t0=t;}else if(x[0]==='dano'&&q){if(x[1]===i)R.p+=x[2];else{R.d+=x[2];d+=x[2];}}else if(x[0]==='muere'&&x[5]===i&&x[1]!==i)R.e++;else if(x[0]==='sigue'&&t0){if(d)R.h++;R.x=Math.max(R.x,d);R.t+=(t-t0)/60;t0=0;}}
    }
    n+=q;R.s+=Math.round((a0-AREA(M))/Math.max(1,q)/100);M.libre();
  }
  n=n||1;for(const z of'dhpet')R[z]/=n;R.s=Math.round(R.s/+N);console.log(JSON.stringify(R));
}
process.exit();
