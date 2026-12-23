'use strict';
const $ = id=>document.getElementById(id);
const areas = [...new Set(items.map(x=>x.area))];
const choices = ['TRUE','FALSE','UNCERTAIN'];
const missing = 'NOT ANSWERED';
const label = s=>s[0]+s.slice(1).toLowerCase();
const byArea = area=>items.filter(x=>x.area===area);
const answers = items.map(()=>missing);
const online = location.origin==='https://lstehlik2809.github.io';
const target = 'https://evidence-hrm-responses.ludek-stehlik.workers.dev/submit';
let submitted=[], sending=false, position=0, failed=false;
$('privacy').textContent=online
  ? 'Submitting saves your 35 responses and the submission time in Google Sheets. Skipped statements are recorded as “Not answered”.'
  : 'Local version. Your answers stay in this tab and are never sent.';

areas.forEach((area,i)=>{
  const group=byArea(area);
  $('category').add(new Option(area,area));
  $('jump').add(new Option(area,i));
  $('areas').insertAdjacentHTML('beforeend',`<button><span>${area}</span><b></b></button>`);
  $('areas').lastElementChild.onclick=()=>jump(i);
  $('questions').insertAdjacentHTML('beforeend',`
    <div class="group" id="area${i}"><h2><small>Area 0${i+1} / 05</small>${area}</h2>
    ${group.map(x=>`<fieldset id="item${x.n}"><legend><span>${String(x.n).padStart(2,'0')}</span>${x.text.replace(/^\d+\. /,'')}</legend>
      <div class="choices">${choices.map(value=>`<label><input type="radio" name="item${x.n}" value="${value}">${label(value)}</label>`).join('')}</div>
    </fieldset>`).join('')}</div>`);
});
function jump(i){
  $('area'+i).scrollIntoView();
  $('area'+i).querySelector('input:checked,fieldset:first-of-type input').focus({preventScroll:true});
}
$('jump').onchange=e=>jump(e.target.value);
$('skip').onclick=()=>{
  const blanks=items.filter(x=>answers[x.n-1]===missing);
  const x=blanks.find(x=>$('item'+x.n).getBoundingClientRect().top>155)||blanks[0];
  const field=$('item'+x.n);
  field.scrollIntoView({block:'center'});
  field.querySelector('input').focus({preventScroll:true});
};
function highlight(){
  if($('test').hidden)return;
  const i=Math.max(0,areas.findLastIndex((_,j)=>$('area'+j).getBoundingClientRect().top<=170));
  [...$('areas').children].forEach((el,j)=>el.classList.toggle('active',i===j));
  $('jump').value=i;
}
window.addEventListener('scroll',highlight,{passive:true});
function update(){
  const n=answers.filter(v=>v!==missing).length;
  $('count').textContent=n+' of 35 answered';
  $('skip').disabled=n===35;
  document.querySelector('progress').value=n;
  areas.forEach((area,i)=>{
    const group=byArea(area);
    $('areas').children[i].querySelector('b').textContent=group.filter(x=>answers[x.n-1]!==missing).length+'/'+group.length;
  });
  const same=submitted.length && submitted.every((x,i)=>x.answer===answers[i]);
  $('submit').disabled=(same && !failed) || sending;
  $('submit').textContent=sending?'Saving…':same?(failed?'Retry saving':'Already submitted'):'Submit answers →';
}
$('questions').onchange=e=>{
  answers[+e.target.name.slice(4)-1]=e.target.value;
  update();
};
update();
highlight();

function show(id){
  if(!$('test').hidden)position=scrollY;
  for(const s of document.querySelectorAll('main>section'))s.hidden=s.id!==id;
  for(const b of document.querySelectorAll('nav button')){
    b.disabled=b.dataset.view!=='test'&&!submitted.length;
    b.setAttribute('aria-current',b.dataset.view===id?'page':'false');
  }
  scrollTo(0,id==='test'?position:0);
  document.querySelector('nav [aria-current=page]').focus({preventScroll:true});
}
document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>show(b.dataset.view));
function score(rows){
  const n=rows.filter(x=>x.answer===x.correct).length;
  return {n,total:rows.length,pct:Math.round(1000*n/rows.length)/10};
}
function chart(rows){
  const all=score(rows);
  const bar=(pct,mark=false)=>`<div class="track" aria-hidden="true"><div style="width:${pct}%"></div>${mark?'<i></i>':''}</div>`;
  $('summary').innerHTML=`
    <div class="overall"><small>Overall score</small>
    <div class="metric"><strong>${all.pct}%</strong> ${all.n} of 35 correct</div>
    ${bar(all.pct,true)}
    <div class="scale"><span>0%</span><b>57% study average</b><span>100%</span></div></div>
    <div class="breakdown"><h2>Scores by HRM area</h2>
    ${[2,3,0,1,4].map(i=>{
      const s=score(rows.filter(x=>x.area===areas[i]));
      return `<div class="measure"><span>${areas[i]}</span>${bar(s.pct)}<strong>${s.pct}%</strong><span>${s.n}/${s.total}</span></div>`;
    }).join('')}
    <p>Percentage correct · Rynes, Colbert &amp; Brown (2002) · 959 HR professionals</p></div>`;
  $('comparison').textContent='You got '+all.n+' out of 35 correct. The most common score in the study was 20.';
}
$('submit').onclick=async()=>{
  if(sending)return;
  const blanks=answers.filter(x=>x===missing).length;
  if(blanks && !confirm('You have '+blanks+' unanswered '+(blanks===1?'statement':'statements')+'. Each will count as zero. Submit anyway?'))return;
  if(failed && submitted.every((x,i)=>x.answer===answers[i]) && !confirm("If your last submission reached Google Sheets, retrying could save it twice. Retry?"))return;
  failed=false;
  const snapshot=answers.slice();
  submitted=items.map((x,i)=>({...x,answer:snapshot[i],result:snapshot[i]===x.correct?'Correct':choices.slice(0,2).includes(snapshot[i])?'Incorrect':label(snapshot[i])}));
  chart(submitted);
  reset();
  show('results');
  sending=online;
  update();
  if(!online){$('save').textContent='Local version · No answers sent.';return}
  $('save').textContent='Saving answers…';
  try {
    const response=await fetch(target,{method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify(snapshot),credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(20000)});
    if(response.status!==204)throw new Error();
    $('save').textContent='Answers saved.';
  }catch{
    failed=true;
    $('save').textContent='Could not confirm saving. Return to Test to retry.';
  }finally{sending=false;update()}
};

const columns=['Items','Category','Your answer','Correct answer','% correct in the original study','Research evidence','Possible contingencies'];
const fields=x=>[x.text,x.area,x.answer,x.correct,x.rate,x.evidence,x.notes];
let filtered=[],page=0,direction=1,expanded=false;
function refresh(){
  const match=(s,id)=>s.toLowerCase().includes($(id).value.toLowerCase().trim());
  const equal=(s,id)=>!$(id).value||s===$(id).value;
  const key=$('sort').value;
  filtered=submitted.filter(x=>match(fields(x).join(' '),'search')&&match(x.text,'statement')&&
    match(x.evidence,'evidence')&&match(x.notes,'notes')&&equal(x.area,'category')&&equal(x.result,'outcome')&&
    equal(x.answer,'your')&&equal(x.correct,'key')&&x.rate>=+$('min').value&&x.rate<=+($('max').value||100))
    .sort((a,b)=>direction*(typeof a[key]==='number'?a[key]-b[key]:a[key].localeCompare(b[key])));
  page=0;
  render();
}
function reset(){
  document.querySelectorAll('#detail input,#detail select').forEach(el=>{if(el.tagName==='SELECT')el.selectedIndex=0;else el.value=''});
  $('limit').value='35';
  direction=1;expanded=false;refresh();
}
function render(){
  const n=filtered.length,size=+$('limit').value,start=page*size;
  $('found').textContent=n?`${start+1}–${Math.min(n,start+size)} of ${n} matching statements`:'No matches. Try clearing filters.';
  $('order').textContent=direction===1?'Ascending ↑':'Descending ↓';
  $('prev').disabled=!page;
  $('next').disabled=start+size>=n;
  $('expand').textContent=expanded?'Collapse all':'Expand all';
  document.querySelectorAll('#expand,#copy,#csv,#excel').forEach(el=>el.disabled=!n);
  $('rows').innerHTML=filtered.slice(start,start+size).map(x=>`
    <details class="record" ${expanded?'open':''}><summary>
      <span class="statement"><small>${x.area}</small>${x.text}</span>
      <span class="stats"><span><small>You</small>${label(x.answer)}</span><span><small>Key</small>${label(x.correct)}</span>
      <span><small>Study correct</small>${x.rate}%</span><strong class="${x.result==='Correct'?'yes':'no'}">${x.result}</strong></span>
    </summary>
    <div><b>Research evidence</b><p>${x.evidence.replaceAll('<','&lt;')}</p>
    ${x.notes?'<b>Possible contingencies</b><p>'+x.notes+'</p>':''}</div></details>`).join('');
}
document.querySelectorAll('#detail input,#detail select').forEach(el=>el.oninput=refresh);
$('clear').onclick=reset;
$('order').onclick=()=>{direction*=-1;refresh()};
$('expand').onclick=()=>{expanded=!expanded;render()};
for(const id of ['prev','next'])$(id).onclick=()=>{page+=id==='prev'?-1:1;render();$('rows').scrollIntoView()};
const matrix=()=>[columns,...filtered.map(fields)];
function download(ext,data,type){
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([data],{type}));
  a.download='hrm-results.'+ext;
  a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),30000);
}
$('excel').onclick=()=>download('xlsx',workbookBytes(matrix()),'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
$('csv').onclick=()=>download('csv','\ufeff'+matrix().map(row=>row.map(v=>'"'+String(v).replaceAll('"','""')+'"').join(',')).join('\r\n'),'text/csv;charset=utf-8');
$('copy').onclick=async()=>{
  const text=matrix().map(row=>row.join('\t')).join('\n');
  try{await navigator.clipboard.writeText(text)}
  catch{
    const box=document.createElement('textarea');
    box.value=text;document.body.append(box);box.select();
    const copied=document.execCommand('copy');box.remove();
    if(!copied){$('found').textContent='Copy unavailable. Please use CSV or Excel.';return}
  }
  $('found').textContent=filtered.length+' rows copied';
};
