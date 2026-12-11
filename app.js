const $=document.getElementById('m');
let S=JSON.parse(localStorage.hp||'{"known":{},"miss":{},"passed":[]}');
const save=()=>localStorage.hp=JSON.stringify(S);
const ALL=UNITS.flatMap((u,i)=>u.w.map(w=>({h:w[0],p:w[1],m:w[2],c:w[3],hint:w[4],ex:w[5],u:i})));
const byH=h=>ALL.find(w=>w.h===h);
const say=t=>{try{const u=new SpeechSynthesisUtterance(t);u.lang='zh-CN';u.rate=(t.length<=2?.5:.7)*((S&&S.speed)||1);const v=speechSynthesis.getVoices().find(v=>/zh[-_]CN/i.test(v.lang))||speechSynthesis.getVoices().find(v=>/^zh/i.test(v.lang));if(v)u.voice=v;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}};
const spk=t=>`<button class="spk" aria-label="Play pronunciation" data-say="${t}">🔊</button>`;
document.addEventListener('click',e=>{const b=e.target.closest('[data-say]');if(b){e.stopPropagation();e.preventDefault();say(b.dataset.say)}},true);
const unlocked=i=>i===0||S.passed.includes(i-1);
const esc=s=>s.replace(/'/g,"\\'");

function home(){
 const n=Object.keys(S.known).length;
 $.innerHTML=`<p class="mute">${n} / ${ALL.length} characters learned · ${Object.keys(S.miss).length} to review</p>`+
 UNITS.map((u,i)=>{const k=u.w.filter(w=>S.known[w[0]]).length,ok=unlocked(i);
  return `<div class="card unit ${ok?'':'locked'}" ${ok?`onclick="unit(${i})"`:''}><div style="flex:1"><b>Step ${i+1}: ${u.t}</b> ${S.passed.includes(i)?'✅':ok?'':'🔒'}
  <div class="bar"><i style="width:${k/u.w.length*100}%"></i></div></div><span style="font-size:2rem;margin-left:12px">${u.w[0][0]}</span></div>`}).join('');
}
function unit(i){const u=UNITS[i];
 $.innerHTML=`<div class="card"><h2>Step ${i+1}: ${u.t}</h2><p>${u.intro}</p></div>
 <div class="grid">${u.w.map(w=>`<div class="tile ${S.known[w[0]]?'done':''}" onclick="word('${w[0]}')"><b>${w[0]}</b><small>${w[1]}</small>${spk(w[0])}</div>`).join('')}</div>
 <p><button class="btn" onclick="quiz(${i})">⚔️ Fight the dungeon monster</button><button class="btn alt" onclick="home()">Back</button></p>`}
function word(h){const w=byH(h);S.known[h]=1;save();
 const rel=ALL.filter(x=>x.h!==h&&x.c.some(c=>w.c.includes(c)));
 $.innerHTML=`<div class="card"><p class="big" onclick="say('${h}')">${h}</p><p class="py">${w.p} ${spk(h)}</p>
 <h3 style="text-align:center">${w.m}</h3><p>💡 ${w.hint}</p><p>📝 ${w.ex} ${spk(w.ex.split(' ')[0])}</p>
 <h4>Built from</h4>${w.c.length?w.c.map(c=>`<span class="chip" onclick="rad('${c}')">${RAD[c][0]} ${RAD[c][2]}</span>`).join(''):'<span class="mute">a basic shape</span>'}
 <h4>Connected characters</h4>${rel.length?rel.map(x=>`<span class="chip" onclick="word('${x.h}')">${x.h} ${x.m} ${spk(x.h)}</span>`).join(''):'<span class="mute">none yet</span>'}</div>
 <button class="btn alt" onclick="unit(${w.u})">← Step ${w.u+1}</button>`;say(h)}
function rad(c){const r=RAD[c],ws=ALL.filter(x=>x.c.includes(c));
 $.innerHTML=`<div class="card"><p class="big">${r[0]}</p><p class="py">${r[1]} ${spk(r[0].split('/')[0])}</p><h3 style="text-align:center">Component: ${r[2]}</h3>
 <h4>Appears in</h4>${ws.map(x=>`<span class="chip" onclick="word('${x.h}')">${x.h} ${x.p} – ${x.m} ${spk(x.h)}</span>`).join('')}</div>`}
function web(){
 $.innerHTML=`<div class="card"><h2>Connection Web</h2><p class="mute">Every component and the characters it links. Tap to explore.</p></div>`+
 Object.keys(RAD).map(c=>{const ws=ALL.filter(x=>x.c.includes(c));if(!ws.length)return'';
  return `<div class="card"><span class="chip" onclick="rad('${c}')"><b>${RAD[c][0]}</b> ${RAD[c][2]}</span> → ${ws.map(x=>`<span class="chip" style="opacity:${S.known[x.h]?1:.5}" onclick="word('${x.h}')">${x.h}</span>`).join('')}</div>`}).join('')}

let Q;
function quiz(i){const pool=i==null?ALL.filter(w=>S.miss[w.h]):UNITS[i].w.map(w=>byH(w[0]));
 if(!pool.length){$.innerHTML='<div class="card"><h2>Nothing to review 🎉</h2></div>';return}
 Q={i,list:pool.sort(()=>Math.random()-.5).slice(0,10),n:0,score:0};ask()}
function review(){quiz(null)}
function ask(){if(Q.n>=Q.list.length)return done();
 const w=Q.list[Q.n],t=Math.floor(Math.random()*3);
 const pick=f=>{const o=[w];const others=ALL.filter(x=>x!==w&&f(x)!==f(w)).sort(()=>Math.random()-.5);
  while(o.length<4&&others.length)o.push(others.pop());return o.sort(()=>Math.random()-.5)};
 const [qq,f]=[[`What does <b style="font-size:3rem">${w.h}</b> mean?`,x=>x.m],[`Pinyin of <b style="font-size:3rem">${w.h}</b>?`,x=>x.p],[`Which character means "<b>${w.m}</b>"?`,x=>x.h]][t];
 $.innerHTML=`<div class="card"><p class="mute">${Q.n+1}/${Q.list.length}</p><p style="text-align:center">${qq}</p>
 <div class="opts">${pick(f).map(o=>`<button class="btn" data-ok="${o===w}" onclick="ans(this)">${f(o)}</button>`).join('')}</div></div>`}
function ans(b){const w=Q.list[Q.n],ok=b.dataset.ok==='true';
 document.querySelectorAll('.opts .btn').forEach(x=>{x.disabled=1;if(x.dataset.ok==='true')x.classList.add('ok')});
 if(ok){Q.score++;delete S.miss[w.h]}else{b.classList.add('no');S.miss[w.h]=1}
 S.known[w.h]=1;save();say(w.h);setTimeout(()=>{Q.n++;ask()},ok?700:1600)}
function done(){const pct=Q.score/Q.list.length,pass=pct>=.8;
 if(Q.i!=null&&pass&&!S.passed.includes(Q.i)){S.passed.push(Q.i);save()}
 $.innerHTML=`<div class="card"><h2>${Q.score}/${Q.list.length} ${pass?'🎉':'💪'}</h2>
 <p>${Q.i==null?'Review done.':pass?'Step passed – next step unlocked!':'Score 80% to unlock the next step. Missed items were added to Review.'}</p>
 <button class="btn" onclick="home()">Back to path</button></div>`}
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js');
home();
