const DATA='data/records.json',KEY='pr-numberlab-predictions';
const $=id=>document.getElementById(id);
let rows=[],limit=20,filter='all',query='',type='bigSmall',side='';
const local=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'[]')}catch{return[]}};
const save=a=>localStorage.setItem(KEY,JSON.stringify(a));
const dots=n=>n===0?'🔴🟣':n===5?'🟢🟣':n%2?'🟢':'🔴';
const pct=(a,b)=>b?(100*a/b).toFixed(1)+'%':'—';
const counts=a=>Array.from({length:10},(_,n)=>a.filter(x=>x.number===n).length);
function streakFor(key){if(!rows.length)return 0;const v=rows.at(-1)[key];let k=0;for(let i=rows.length-1;i>=0&&rows[i][key]===v;i--)k++;return k}
function grade(){let a=local(),change=false;a.forEach(p=>{if(p.status!=='Pending')return;let actual=rows.find(r=>r.issueNumber===p.issue);if(actual){p.actual=p.type==='number'?String(actual.number):actual.bigSmall;p.status=p.actual===p.choice?'Correct':'Incorrect';change=true}});if(change)save(a);return a}
function drawAnalysis(){
 const n=rows.length,last=rows.at(-1),recent=rows.slice(-50),f=counts(rows);
 const ordered=f.map((count,number)=>({number,count})).sort((a,b)=>b.count-a.count||a.number-b.number);
 $('topDigits').innerHTML=ordered.slice(0,3).map((x,i)=>'<div class="insight-row"><b>#'+(i+1)+' · '+x.number+'</b><span>'+x.count+' times</span><strong>'+pct(x.count,n)+'</strong></div>').join('');
 $('leastDigits').textContent='Least frequent: '+ordered.slice(-2).map(x=>x.number+' ('+x.count+')').join(' · ');
 $('windowCompare').innerHTML=[20,50,100].map(w=>{const a=rows.slice(-w),b=a.filter(x=>x.bigSmall==='Big').length;return '<div><b>Last '+w+'</b><span>Big '+pct(b,a.length)+'</span><span>Small '+pct(a.length-b,a.length)+'</span></div>'}).join('');
 let next=Array(10).fill(0),sample=0;for(let i=0;i<rows.length-1;i++)if(rows[i].number===last.number){next[rows[i+1].number]++;sample++}
 const ranked=next.map((count,number)=>({number,count})).sort((a,b)=>b.count-a.count||a.number-b.number);
 $('transitionTitle').textContent='Historical results after '+last.number;
 $('transitionSample').textContent=sample+' observed transitions · next issue '+(BigInt(last.issueNumber)+1n).toString();
 $('transitionBars').innerHTML=ranked.map(x=>'<div class="transition-row"><b>'+x.number+'</b><div class="bar-bg"><i style="width:'+pct(x.count,Math.max(1,sample))+'"></i></div><span>'+x.count+' · '+pct(x.count,sample)+'</span></div>').join('');
 const same=rows.filter(x=>x.number===last.number).length;
 $('streakInfo').innerHTML='<div><b>'+last.number+'</b><span>Latest digit</span></div><div><b>'+same+'</b><span>Occurrences overall</span></div><div><b>'+streakFor('number')+'</b><span>Current digit streak</span></div><div><b>'+streakFor('bigSmall')+'</b><span>Current '+last.bigSmall+' streak</span></div>';
 const big=rows.filter(x=>x.bigSmall==='Big').length,odd=rows.filter(x=>x.number%2===1).length;
 $('overallSplit').textContent='Overall: Big '+pct(big,n)+' · Odd '+pct(odd,n);
 $('recentSplit').textContent='Last 50: Big '+pct(recent.filter(x=>x.bigSmall==='Big').length,recent.length)+' · Odd '+pct(recent.filter(x=>x.number%2).length,recent.length);
 $('analysisNote').textContent='Historical frequencies and conditional counts describe past data; they are not guaranteed next-draw probabilities. If outcomes are independent and uniform, every digit remains 10% regardless of past results.';
}

function modelScore(history){
 const n=history.length,last=history[n-1],full=Array(10).fill(0),recent=Array(10).fill(0),trans=Array(10).fill(0);
 history.forEach(r=>full[r.number]++);
 history.slice(-50).forEach(r=>recent[r.number]++);
 let samples=0;for(let i=0;i<n-1;i++)if(history[i].number===last.number){trans[history[i+1].number]++;samples++}
 const norm=a=>{const total=a.reduce((x,y)=>x+y,0);return a.map(v=>total?v/total:0)};
 const a=norm(full),b=norm(recent),c=norm(trans);
 // Blend long-run, recent-window and same-digit transition frequencies.
 const scores=Array.from({length:10},(_,digit)=>({digit,score:.25*a[digit]+.35*b[digit]+.40*c[digit],long:a[digit],recent:b[digit],transition:c[digit],transitionCount:trans[digit]}));
 scores.sort((x,y)=>y.score-x.score||x.digit-y.digit);
 return {scores,samples,last};
}
function evaluateModel(){
 const end=rows.length,start=Math.max(100,end-101);let tested=0,top3=0,top1=0,sideOK=0;
 for(let target=start;target<end;target++){
  const history=rows.slice(0,target);if(history.length<30)continue;
  const m=modelScore(history),actual=rows[target],best=m.scores.slice(0,3).map(x=>x.digit);
  tested++;if(best.includes(actual.number))top3++;if(best[0]===actual.number)top1++;
  const bigScore=history.filter(x=>x.bigSmall==='Big').length/history.length;
  if((bigScore>=.5?'Big':'Small')===actual.bigSmall)sideOK++;
 }
 return {tested,top3,top1,sideOK};
}
function drawPredictionModel(){
 if(rows.length<31)return;
 const m=modelScore(rows),top=m.scores.slice(0,3),issue=(BigInt(rows.at(-1).issueNumber)+1n).toString(),bt=evaluateModel();
 const big=rows.filter(x=>x.bigSmall==='Big').length/rows.length;
 $('modelIssue').textContent=issue;
 $('modelSide').textContent=big>=.5?'Big':'Small';
 $('modelBacktest').textContent=bt.tested?pct(bt.top3,bt.tested):'—';
 $('modelExplanation').textContent='Score blends all-history frequency (25%), last 50 frequency (35%) and transitions after the latest digit (40%). These are ranking scores, not calibrated probabilities.';
 $('candidateCards').innerHTML=top.map((x,i)=>'<article class="candidate-card"><div class="candidate-rank">#'+(i+1)+'</div><strong>'+x.digit+'</strong><span>Model score '+(x.score*100).toFixed(1)+'</span><small>Transition: '+x.transitionCount+' · Long-run: '+pct(Math.round(x.long*1000),10)+'*</small><button class="candidate-use" data-model-digit="'+x.digit+'" data-model-issue="'+issue+'">Save as practice</button></article>').join('');
 $('backtestSample').textContent=bt.tested+' prior issues tested';
 $('top3Rate').textContent=bt.tested?pct(bt.top3,bt.tested):'—';
 $('top1Rate').textContent=bt.tested?pct(bt.top1,bt.tested):'—';
 $('sideRate').textContent=bt.tested?pct(bt.sideOK,bt.tested):'—';
 $('backtestNote').textContent='Walk-forward test on up to the latest 100 completed issues. Top-3 means the actual digit appeared anywhere in the model’s three candidates. Small samples and changing distributions can make results unstable.';
}

function draw(){
 let n=rows.length,b=rows.filter(x=>x.bigSmall==='Big').length,s=n-b;
 $('totalRecords').textContent=n.toLocaleString();$('rangeText').textContent=n?rows[0].issueNumber+' → '+rows.at(-1).issueNumber:'No records';
 $('bigCount').textContent=b;$('smallCount').textContent=s;$('bigPct').textContent=pct(b,n);$('smallPct').textContent=pct(s,n);
 $('meanValue').textContent=(rows.reduce((a,x)=>a+x.number,0)/Math.max(1,n)).toFixed(2);$('updatedAt').textContent='LATEST '+(rows.at(-1)?.time||'—');
 let f=counts(rows),mx=Math.max(1,...f);
 $('distribution').innerHTML=f.map((v,i)=>'<div class="ncol"><div class="ball '+(i%2?'odd':'even')+'">'+i+'</div><b>'+v+'</b><small>'+pct(v,n)+'</small><div class="dist-bg"><i style="width:'+v/mx*100+'%;background:'+(i%2?'#20c889':'#ff626b')+'"></i></div></div>').join('');
 let recent=rows.slice(-50),rb=recent.filter(x=>x.bigSmall==='Big').length,rs=recent.length-rb;
 $('recentBigBar').style.width=pct(rb,recent.length);$('recentSmallBar').style.width=pct(rs,recent.length);
 $('recentBigLabel').textContent='BIG '+rb;$('recentSmallLabel').textContent='SMALL '+rs;
 $('recentSequence').innerHTML=recent.slice(-25).map(x=>'<span class="'+x.bigSmall.toLowerCase()+'">'+x.number+'</span>').join('');
 drawAnalysis();drawPredictionModel();drawHistory();drawPractice();
}
function drawHistory(){let a=rows.filter(x=>(filter==='all'||x.bigSmall===filter)&&(!query||x.issueNumber.includes(query))).slice(-limit).reverse();$('historyRows').innerHTML=a.map(x=>'<tr><td>'+x.issueNumber+'</td><td class="num '+(x.number%2?'odd':'even')+'">'+x.number+'</td><td>'+x.bigSmall+'</td><td>'+dots(x.number)+'</td><td>'+x.time+'</td></tr>').join('')||'<tr><td colspan="5" class="empty">No matches</td></tr>'}
function drawPractice(){let a=grade(),done=a.filter(x=>x.status!=='Pending'),ok=done.filter(x=>x.status==='Correct').length;$('accuracy').textContent=done.length?pct(ok,done.length):'—';$('scoreDetail').textContent=done.length?ok+' correct / '+done.length+' settled':'No settled predictions yet';$('predictionCount').textContent=a.length;$('correctCount').textContent=ok;$('pendingCount').textContent=a.length-done.length;$('practiceRows').innerHTML=a.length?[...a].reverse().map((p,i)=>'<tr><td>'+p.issue+'</td><td>'+(p.type==='number'?'Number ':'')+p.choice+'</td><td>'+(p.actual||'—')+'</td><td><span class="pill '+p.status.toLowerCase()+'">'+p.status+'</span></td><td><button class="plain" data-del="'+(a.length-1-i)+'">Delete</button></td></tr>').join(''):'<tr><td colspan="5" class="empty">No practice predictions yet.</td></tr>'}
async function refresh(){ $('syncStatus').textContent='Syncing…';try{let r=await fetch(DATA+'?v='+Date.now(),{cache:'no-store'});if(!r.ok)throw Error('JSON unavailable');let d=await r.json();if(!Array.isArray(d.records))throw Error('Invalid JSON format');rows=d.records.slice().sort((a,b)=>a.issueNumber.localeCompare(b.issueNumber));draw();$('syncStatus').textContent='Synced · '+rows.length+' records'}catch(e){$('syncStatus').textContent='Data load failed';console.error(e)}}
document.addEventListener('DOMContentLoaded',()=>{
 document.querySelectorAll('[data-type]').forEach(b=>b.onclick=()=>{type=b.dataset.type;document.querySelectorAll('[data-type]').forEach(x=>x.classList.toggle('active',x===b));$('bigSmallInput').hidden=type!=='bigSmall';$('numberInput').hidden=type!=='number'});
 document.querySelectorAll('[data-choice]').forEach(b=>b.onclick=()=>{side=b.dataset.choice;document.querySelectorAll('[data-choice]').forEach(x=>x.classList.toggle('selected',x===b))});
 $('savePrediction').onclick=()=>{let issue=$('targetIssue').value.trim(),choice=type==='number'?$('numberChoice').value:side;if(!/^\d{10,25}$/.test(issue))return $('formMessage').textContent='Enter a valid issue number';if(!choice)return $('formMessage').textContent='Choose a prediction';let a=local();if(a.some(x=>x.issue===issue))return $('formMessage').textContent='Prediction already exists for this issue';a.push({issue,type,choice,status:'Pending'});save(a);$('formMessage').textContent='Saved. It will be graded when this issue is added to JSON.';$('targetIssue').value='';drawPractice()};
 $('candidateCards').onclick=e=>{const b=e.target.closest('[data-model-digit]');if(!b)return;const a=local(),issue=b.dataset.modelIssue;if(a.some(x=>x.issue===issue)){$('modelExplanation').textContent='A practice entry already exists for this issue in this browser.';return}a.push({issue,type:'number',choice:b.dataset.modelDigit,status:'Pending'});save(a);drawPractice();$('modelExplanation').textContent='Saved digit '+b.dataset.modelDigit+' as a practice prediction for issue '+issue+'.'};
 $('practiceRows').onclick=e=>{if(e.target.dataset.del===undefined)return;let a=local();a.splice(+e.target.dataset.del,1);save(a);drawPractice()};
 $('clearPredictions').onclick=()=>{if(confirm('Clear all local practice entries?')){save([]);drawPractice()}};
 $('historyFilter').onchange=e=>{filter=e.target.value;limit=20;drawHistory()};$('historySearch').oninput=e=>{query=e.target.value.trim();limit=20;drawHistory()};$('loadMore').onclick=()=>{limit+=20;drawHistory()};$('refreshBtn').onclick=refresh;refresh();
});