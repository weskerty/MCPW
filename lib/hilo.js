const T={};onmessage=({data:[i,m]})=>{if(m)T[i]=setInterval(()=>postMessage(i),m);else{clearInterval(T[i]);delete T[i];}};
