// Strike-window sim: 1 strict + 2 cheeky. Referee detects each nonsense word with prob q per round while held.
// Held points are paid after W rounds if not struck. Reports honest win rate and zero-score rounds.
let s=11;const rnd=()=>(s=(s*1664525+1013904223)%4294967296)/4294967296;
const TRUE=["cat","act","tar","art","rat","star","tsar","cart","scat","arts","rats","oat","sat","eat","tea","ate","seat","east","eats","teas","ace","sea"];
function game(W,q,rounds=12){
 const lex=new Set(["cat","art","sat"]),bad=new Set();const score=[0,0,0];const held=[];let zero=0;
 for(let r=0;r<rounds;r++){
  let paid=0;
  const subs=[TRUE[Math.floor(rnd()*TRUE.length)],'zqx'+'a'.repeat(1+Math.floor(rnd()*5)),'zqx'+'a'.repeat(1+Math.floor(rnd()*5))];
  subs.forEach((w,p)=>{
   if(!lex.has(w)){ // 1 strict proposer(yes) vs 2 cheeky: nonsense passes 2-1 or 3-0; true word passes
     lex.add(w);if(!TRUE.includes(w))bad.add(w);held.push({p,w,len:w.length,age:0});}
   else {score[p]+=w.length;paid++;}
  });
  for(const h of held){if(h.done)continue;h.age++;
   if(bad.has(h.w)&&rnd()<q){h.done=true;lex.delete(h.w);}   // struck
   else if(h.age>=W){h.done=true;score[h.p]+=h.len;if(bad.has(h.w))h.paidBad=1;paid++;}}
  if(!paid)zero++;
 }
 return {score,zero};
}
for(const q of [1,.9,.5,.2])for(const W of [1,2,3]){let win=0,z=0,N=2000;for(let g=0;g<N;g++){const {score,zero}=game(W,q);z+=zero;if(score[0]>score[1]&&score[0]>score[2])win++;}
 console.log(`q=${q} W=${W} honest wins ${win}/${N} zero-rounds avg ${(z/N).toFixed(2)}/12`);}
