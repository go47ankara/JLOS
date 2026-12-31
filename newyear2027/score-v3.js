const SCORE_VERSION=3;
const SCORE_COLLECTION="rankings_v3";
function speed(ms){return Math.round(100*Math.pow(2,-Math.max(0,ms-500)/500))}
function canonical(b){
 if(!b||b.version!==SCORE_VERSION||!Array.isArray(b.answers)||b.answers.length!==24)return null;
  const answers=[];
  for(const a of b.answers){
   if(!a||typeof a.correct!=='boolean'||!Number.isSafeInteger(a.ms)||a.ms<0)return null;
   answers.push({correct:a.correct,ms:a.ms});
  }
  const correct=answers.filter(a=>a.correct).length;
  const ms=answers.reduce((sum,a)=>sum+a.ms,0);
  const bonus=answers.reduce((sum,a)=>sum+(a.correct?speed(a.ms):0),0);
  if(!Number.isSafeInteger(ms))return null;
  return {version:SCORE_VERSION,answers,correct,ms,bonus,total:correct*100+bonus};
}
function overallFor(a,b){if(!a||!b)return null;return {a,b,correct:a.correct+b.correct,bonus:a.bonus+b.bonus,total:a.total+b.total,ms:a.ms+b.ms}}
