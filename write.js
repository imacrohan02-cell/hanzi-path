// ===== Stroke-order writing practice (Hanzi Writer, data bundled for offline) =====
S.written??={};
const loader=(c,ok,bad)=>fetch('strokes/'+encodeURIComponent(c)+'.json').then(r=>r.json()).then(ok).catch(bad);
let HW;
function writeChar(h,from){const w=byH(h);hud();
 $.innerHTML=`<div class="card" style="text-align:center"><h2 style="margin:.2em 0">✍️ Write ${h} ${spk(h)}</h2>
 <p class="py" style="margin:0">${w.p} – ${w.m}</p>
 <div id="pad" style="width:min(300px,80vw);height:min(300px,80vw);margin:12px auto;background:#fff;border:2px solid #e9dccd;border-radius:12px;
  background-image:linear-gradient(#0000 49.6%,#e9dccd 50%,#0000 50.4%),linear-gradient(90deg,#0000 49.6%,#e9dccd 50%,#0000 50.4%);touch-action:none"></div>
 <p id="wmsg" class="mute">Watch the stroke order, then trace it yourself.</p>
 <button class="btn alt" id="wa">▶️ Show order</button><button class="btn" id="wq">✍️ Trace it</button><button class="btn alt" id="wf">🖊️ From memory</button></div>
 <button class="btn alt" onclick="${from==='list'?'writeList()':`word('${h}')`}">← Back</button>`;
 const pad=document.getElementById('pad'),sz=pad.clientWidth,msg=document.getElementById('wmsg');
 HW=HanziWriter.create(pad,h,{width:sz,height:sz,padding:12,charDataLoader:loader,strokeColor:'#2a2420',radicalColor:'#b5332a',
  outlineColor:'#e8ddd0',drawingColor:'#b5332a',drawingWidth:Math.max(14,sz/18),strokeAnimationSpeed:1.2,delayBetweenStrokes:250,showCharacter:false,
  onLoadCharDataError:()=>{msg.textContent='Stroke data not available offline yet – open once online.'}});
 HW.animateCharacter();
 const go=memory=>{HW.cancelQuiz?.();HW.hideCharacter();memory?HW.hideOutline():HW.showOutline();let miss=0;
  msg.textContent=memory?'Write it from memory. After 3 misses a hint appears.':'Trace each stroke in the right order.';
  HW.quiz({showHintAfterMisses:3,onMistake:()=>{miss++},onCorrectStroke:d=>{msg.textContent=`Stroke ${d.strokeNum+1} ✓`},
   onComplete:()=>{const first=!S.written[h];S.written[h]=1;const g=(memory?6:3)+(first?10:0)+(miss?0:3);const up=reward(g,memory?8:4);HW.showOutline();
    msg.innerHTML=`<b>${miss?'Done':'Perfect!'} +${g} 🪙</b> ${miss?`(${miss} mistakes)`:'no mistakes'}${up?' · ⭐ LEVEL UP!':''}`;say(h)}})};
 document.getElementById('wa').onclick=()=>{HW.cancelQuiz?.();HW.showOutline();HW.animateCharacter()};
 document.getElementById('wq').onclick=()=>go(false);document.getElementById('wf').onclick=()=>go(true)}
function writeList(){hud();const known=ALL.filter(w=>S.known[w.h]);
 $.innerHTML=`<div class="card"><h2>✍️ Writing Dojo</h2><p class="mute">Practise stroke order for every character you've studied. First time writing a character: +10 🪙. ✅ = written.</p></div>
 ${known.length?`<div class="grid">${known.map(w=>`<div class="tile ${S.written[w.h]?'done':''}" onclick="writeChar('${w.h}','list')"><b>${w.h}</b><small>${w.p}${S.written[w.h]?' ✅':''}</small></div>`).join('')}</div>`
 :'<div class="card">Study some characters on the Path first.</div>'}`}
const _word2=word;word=function(h){_word2(h);$.querySelector('.card').insertAdjacentHTML('beforeend',`<p style="text-align:center"><button class="btn" onclick="writeChar('${h}')">✍️ Practice writing</button></p>`)}
document.querySelector('nav').insertAdjacentHTML('beforeend','<button onclick="writeList()">Write</button>');
