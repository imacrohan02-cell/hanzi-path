// ===== RPG layer: gold, XP, levels, gear, monster battles =====
S.gold??=0;S.xp??=0;S.gear??=[];S.eq??={};
const GEAR=[
 // id,name,slot,icon,atk,hp,price,levelReq
 ['stick','Bamboo Stick','weapon','🎋',1,0,0,1],['cloth','Cloth Robe','armor','👘',0,1,0,1],
 ['sword','Iron Jian Sword','weapon','🗡️',2,0,60,2],['leather','Leather Vest','armor','🦺',0,2,60,2],
 ['helm','Bronze Helmet','helmet','⛑️',0,1,80,3],['bow','Dragon Bow','weapon','🏹',3,0,150,4],
 ['scale','Dragon-Scale Armor','armor','🛡️',0,4,200,5],['crown','Jade Crown','helmet','👑',1,2,300,6],
 ['blade','Emperor\'s Blade','weapon','⚔️',5,1,500,8],['phoenix','Phoenix Armor','armor','🔥',1,6,700,10]];
const G=id=>GEAR.find(g=>g[0]===id);
if(!S.gear.length){S.gear=['stick','cloth'];S.eq={weapon:'stick',armor:'cloth'}}
const MON=[['👺','Tone Goblin'],['🐗','Mountain Boar'],['🐉','River Dragon'],['👹','Talking Demon'],['🦊','Nine-Tailed Fox'],['⏳','Time Serpent'],['🧌','Gate Troll'],['🦂','Blind Scorpion'],['🌩️','Storm Spirit'],['🐲','Golden Emperor Dragon']];
const lvl=()=>Math.floor(Math.sqrt(S.xp/30))+1, nextXp=()=>30*lvl()**2;
const stat=k=>Object.values(S.eq).reduce((a,id)=>a+G(id)[k==='atk'?4:5],0);
const maxHp=()=>3+stat('hp'), dmg=()=>1+stat('atk');
const SPEEDS=[[.7,'🐢 Slow'],[1,'🔊 Normal'],[1.35,'🐇 Fast']];
function cycleSpeed(){const i=SPEEDS.findIndex(s=>s[0]===(S.speed||1));S.speed=SPEEDS[(i+1)%3][0];save();hud();say('你好')}
function hud(){let h=document.getElementById('hud');if(!h){h=document.createElement('div');h.id='hud';document.querySelector('header').after(h)}
 h.innerHTML=`<div style="max-width:760px;margin:auto;padding:8px 16px;display:flex;flex-wrap:wrap;gap:10px;align-items:center;background:#2a2420;color:#fff;border-radius:0 0 12px 12px;font-size:.95rem">
 <span style="font-size:1.6rem">${Object.values(S.eq).map(i=>G(i)[3]).join('')}</span><b>Lv ${lvl()}</b>
 <span style="flex:1"><div class="bar" style="background:#555"><i style="width:${(S.xp-30*(lvl()-1)**2)/(nextXp()-30*(lvl()-1)**2)*100}%;background:#e8b923"></i></div></span>
 <button id="spd" onclick="cycleSpeed()" aria-label="Voice speed" style="background:#fff2;color:#fff;border:1px solid #fff6;border-radius:16px;padding:6px 10px;min-height:36px">${SPEEDS.find(s=>s[0]===(S.speed||1))[1]}</button><span>🪙 ${S.gold}</span><span>⚔️${dmg()} ❤️${maxHp()}</span></div>`}
function reward(g,x){const L=lvl();S.gold+=g;S.xp+=x;save();hud();return lvl()>L}
const _home=home;home=function(){_home();hud();$.insertAdjacentHTML('afterbegin',`<p class="mute">Each step is a dungeon – defeat its monster to unlock the next. Words you study earn 🪙.</p>`)}
const _word=word;word=function(h){if(!S.known[h])reward(5,5);_word(h);hud()}
function shop(){hud();
 $.innerHTML=`<div class="card"><h2>⚒️ Armory</h2><p class="mute">Better gear = stronger hits and more hearts in battle. Higher levels unlock legendary items.</p></div>`+
 GEAR.map(g=>{const own=S.gear.includes(g[0]),on=S.eq[g[2]]===g[0],lock=lvl()<g[7];
  return `<div class="card unit" style="cursor:default"><span style="font-size:2.4rem;margin-right:12px">${g[3]}</span><div style="flex:1"><b>${g[1]}</b><br><small class="mute">${g[2]} · ${g[4]?'+'+g[4]+' ⚔️ ':''}${g[5]?'+'+g[5]+' ❤️':''}</small></div>
  ${on?'<b>Equipped</b>':own?`<button class="btn alt" onclick="equip('${g[0]}')">Equip</button>`:lock?`<span class="mute">🔒 Lv ${g[7]}</span>`:`<button class="btn" ${S.gold<g[6]?'disabled style="opacity:.4"':''} onclick="buy('${g[0]}')">🪙 ${g[6]}</button>`}</div>`}).join('')}
function buy(id){const g=G(id);if(S.gold<g[6])return;S.gold-=g[6];S.gear.push(id);S.eq[g[2]]=id;save();shop()}
function equip(id){S.eq[G(id)[2]]=id;save();shop()}

// Battle quiz replaces the plain quiz
quiz=function(i){const pool=i==null?ALL.filter(w=>S.miss[w.h]):UNITS[i].w.map(w=>byH(w[0]));
 if(!pool.length){$.innerHTML='<div class="card"><h2>No monsters to fight 🎉</h2><p>Your review list is empty.</p></div>';return}
 const list=[...pool,...pool].sort(()=>Math.random()-.5);const m=i==null?['👻','Ghost of Mistakes']:MON[i%MON.length];
 const mhp=i==null?pool.length*dmg():Math.ceil(pool.length*1.2)+i*2;
 Q={i,list,n:0,score:0,combo:0,hp:maxHp(),mhp,m,mh:mhp};ask()}
ask=function(){if(Q.mh<=0||Q.hp<=0||Q.n>=Q.list.length)return done();
 const w=Q.list[Q.n],t=Math.floor(Math.random()*3);
 const pick=f=>{const o=[w];const others=ALL.filter(x=>x!==w&&f(x)!==f(w)).sort(()=>Math.random()-.5);while(o.length<4&&others.length)o.push(others.pop());return o.sort(()=>Math.random()-.5)};
 const [qq,f]=[[`What does <b style="font-size:2.6rem">${w.h}</b> ${spk(w.h)} mean?`,x=>x.m],[`Pinyin of <b style="font-size:2.6rem">${w.h}</b> ${spk(w.h)}?`,x=>x.p],[`Which character means "<b>${w.m}</b>"?`,x=>x.h]][t];
 $.innerHTML=`<div class="card" style="background:#2a2420;color:#fff;text-align:center">
 <div style="display:flex;justify-content:space-around;align-items:center">
  <div><div id="hero" style="font-size:3rem;transition:.2s">🧙${G(S.eq.weapon)[3]}</div>${'❤️'.repeat(Q.hp)}${'🖤'.repeat(Math.max(0,maxHp()-Q.hp))}</div>
  <b style="color:#e8b923">${Q.combo>1?'🔥 x'+Q.combo:'VS'}</b>
  <div><div id="mon" style="font-size:4rem;transition:.2s">${Q.m[0]}</div><small>${Q.m[1]}</small><div class="bar" style="background:#555"><i style="width:${Q.mh/Q.mhp*100}%"></i></div></div></div></div>
 <div class="card"><p style="text-align:center">${qq}</p><div class="opts">${pick(f).map(o=>`<button class="btn" data-ok="${o===w}" onclick="ans(this)">${f(o)}</button>`).join('')}</div></div>`}
ans=function(b){const w=Q.list[Q.n],ok=b.dataset.ok==='true';
 document.querySelectorAll('.opts .btn').forEach(x=>{x.disabled=1;if(x.dataset.ok==='true')x.classList.add('ok')});
 const mon=document.getElementById('mon'),hero=document.getElementById('hero');
 if(ok){Q.score++;Q.combo++;const d=dmg()+(Q.combo>=3?1:0);Q.mh-=d;delete S.miss[w.h];mon.style.transform='scale(.7) rotate(15deg)';mon.insertAdjacentHTML('afterend',`<div style="color:#e8b923">-${d}${Q.combo>=3?' CRIT!':''}</div>`)}
 else{b.classList.add('no');Q.combo=0;Q.hp--;S.miss[w.h]=1;hero.style.transform='translateX(-10px)';hero.style.filter='hue-rotate(-60deg)'}
 S.known[w.h]=1;save();say(w.h);setTimeout(()=>{Q.n++;ask()},ok?700:1600)}
done=function(){const win=Q.mh<=0;let g=Q.score*3,x=Q.score*4,msg;
 if(win){g+=Q.i==null?20:40+Q.i*15;x+=30;if(Q.i!=null&&!S.passed.includes(Q.i)){S.passed.push(Q.i);g+=50;msg='Dungeon cleared – next step unlocked! First-clear bonus +50 🪙'}else msg='Victory!'}
 else msg=Q.hp<=0?'You were defeated… study the words and come back stronger (or buy better gear!).':'The monster escaped! Answer faster/more accurately.';
 const up=reward(g,x);
 $.innerHTML=`<div class="card" style="text-align:center"><p style="font-size:4rem;margin:0">${win?'🏆':'💀'}</p><h2>${win?'Victory!':'Defeat'}</h2><p>${msg}</p>
 <p><b>+${g} 🪙 · +${x} XP</b></p>${up?`<h3 style="color:#e8b923">⭐ LEVEL UP! Now Lv ${lvl()} – check the Armory for new gear!</h3>`:''}
 <button class="btn" onclick="home()">Map</button><button class="btn alt" onclick="shop()">⚒️ Armory</button></div>`}
review=()=>quiz(null);
document.querySelector('nav').insertAdjacentHTML('beforeend','<button onclick="shop()">Armory</button>');
document.querySelector('.btn')||0;
home();
