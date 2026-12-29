'use strict';
document.head.insertAdjacentHTML('beforeend',`<style>body>button,body>#title,body>#sense,body>#goal,body>#effects,body>#place,body>#energy,body>#danger,body>#hud,body>#lockHud,body>#hint{display:none!important}
#onyx,#escape,body dialog#bagPanel,body dialog#runeBook{--gold:#ffd48b;--paper:#fff6e2;--muted:#c6c7bf;--cyan:#86e5e5;--red:#ff6d5c;color:var(--paper);font:500 clamp(13px,1vw,18px)/1.3 Arial,sans-serif;letter-spacing:.015em}
#onyx{position:fixed;inset:0;z-index:4;pointer-events:none;--edge:clamp(16px,2.6vw,62px);text-shadow:0 1px 4px #000,0 1px 12px #0009;background:linear-gradient(#080e15ac,transparent 22%,transparent 73%,#070911bb)}
#onyx [hidden],#onyx[hidden]{display:none!important}
#onyx svg,dialog svg{width:1.44em;height:1.44em;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round;flex:none;vertical-align:middle;filter:drop-shadow(0 1px 3px #0007)}
#onyx button,body dialog:is(#bagPanel,#runeBook,#escape) button{position:relative;display:inline-flex;align-items:center;gap:.55em;inset:auto;margin:0;float:none;pointer-events:auto;width:auto;color:inherit;font:inherit;text-shadow:inherit;border:0;border-radius:0;padding:.58em .75em;background:none;backdrop-filter:none;box-shadow:none}
#onyx button:hover,body dialog button:not(:disabled):hover,body dialog button:focus-visible,#onyx button:focus-visible{background:#ecd7ac2e!important;color:#fff;outline:1px solid #ffdc96}
#onyx button:disabled,body dialog button:disabled{opacity:.48;cursor:default}
#onyx header,#onyx nav,#life,#gear,#risk,#call,#target,#alert,#touch{position:absolute;display:flex;align-items:center}
#onyx header{left:var(--edge);top:var(--edge);gap:.85em}
#onyx header svg{font-size:1.6em;color:var(--gold)}
#onyx strong{font:600 1.06em Georgia,serif;text-transform:uppercase;letter-spacing:.14em;display:block;margin-bottom:.25em}
#onyx header span,#onyx small{font-size:.9em;color:#f4eada}
#onyx nav{top:calc(var(--edge) - .4em);right:var(--edge)}
#onyx nav button{padding:.6em}
#life,#risk{left:var(--edge);bottom:var(--edge);display:grid;grid-template-columns:1.6em clamp(126px,14vw,345px) 5em;gap:.42em .7em;font-size:1.03em;font-variant-numeric:tabular-nums}
.line{height:.44em;background:#fff3;box-shadow:0 1px 4px #0006;position:relative}
.line:before{content:'';display:block;width:var(--p);height:100%;background:currentColor}
#life>*:nth-child(n+5){color:var(--cyan)}
#life .line:nth-child(6):after{position:absolute;left:70%;width:2px;top:-3px;bottom:-3px;background:var(--gold);content:'';box-shadow:0 1px 3px black}
#risk{bottom:calc(var(--edge) + 5.6em);grid-template-columns:1.35em clamp(74px,7vw,158px) 1.35em clamp(86px,8vw,170px);font-size:.84em;letter-spacing:.08em}
#risk b{float:right;letter-spacing:0}
#risk .line{margin-top:.4em;height:3px}
#risk :nth-child(3),#risk>div:last-child .line,#alert,.red footer{color:var(--red)!important}
.safe #risk,#touch{display:none}
#gear{bottom:var(--edge);right:var(--edge);gap:.7em}
#gear button{background:linear-gradient(100deg,#101315dd,#10131585);min-height:3.6em;clip-path:polygon(0 0,100% 0,100% calc(100% - 7px),calc(100% - 7px) 100%,0 100%)}
#gear button:after{content:'';position:absolute;bottom:0;left:0;width:var(--p,0);background:currentColor;height:3px}
#gear span{color:ivory;text-align:left}#gear small{display:block;margin-top:.16em}
#gear svg{font-size:1.3em}
#onyx kbd,dialog kbd{font:600 .9em Arial;color:#161914;background:#efe5d3;padding:.16em .42em;border-radius:2px;text-shadow:none}
#call,#target,#alert{left:50%;transform:translateX(-50%);text-align:center;justify-content:center}
#target{top:60%;gap:4px;white-space:nowrap}
#target button,#target>div,#call:not(:empty){background:linear-gradient(90deg,transparent,#0d1116ce 15%,#0d1116ce 85%,transparent);padding:.65em 2em}
#target .line{margin-top:.5em;color:var(--gold);width:14em;height:3px}
#call{bottom:18%;font-size:1em;max-width:80%;color:#fff4da}
#alert{top:var(--edge);font-weight:bold;letter-spacing:.1em;color:#ffd1c4!important}
#alert:not(:empty){padding:.55em 1em;background:#59130edb;border-top:2px solid var(--red)}
body:has(#escape[open]) #onyx{display:none}
body dialog:is(#bagPanel,#runeBook,#escape){background:linear-gradient(110deg,#111a20fa,#151516f7);border:0;border-radius:0;box-shadow:0 24px 90px #0007;width:min(90vw,65em);height:auto;max-height:93dvh;padding:2em 2.3em;overflow:auto;touch-action:pan-y}
body dialog *{touch-action:pan-y}
body dialog:is(#bagPanel,#runeBook,#escape)::backdrop{background:#080d13a1}
body dialog#escape{margin:auto 0;min-height:100dvh;max-height:100dvh;width:100%;max-width:none;background:linear-gradient(90deg,#090e12f5,#0a1015cd 32%,transparent 83%);padding:clamp(26px,14vh,180px) 8vw}
#escape::backdrop{background:#0c10122b!important}
#escape h1{font:normal clamp(46px,6vw,118px) Georgia;margin:.22em 0 .12em;letter-spacing:.025em}
#escape .crest,dialog label{color:var(--gold);font-weight:bold;letter-spacing:.18em;font-size:.84em;text-transform:uppercase}
.crest svg{margin-right:1em;font-size:1.5em}
body dialog#escape button{display:flex;width:min(83vw,22em);padding:.85em 1em;border-bottom:1px solid #ffffff26;background:#10141769}
#escape button b{margin-left:auto;font-weight:400;color:var(--gold)}
body dialog#escape button[data-do=go]{color:#141a20;background:var(--gold)!important;font-weight:bold;justify-content:space-between;margin:2em 0 .5em}
.guide{display:grid;gap:.6em 2em;grid-template-columns:1fr 1fr;width:min(86vw,38em);margin:1.5em 0}
.top,.equipment,.preview,.schools{display:flex;align-items:center;gap:1em}
.top{justify-content:space-between;border-bottom:1px solid #fff3;padding-bottom:1em}
body dialog:is(#bagPanel,#runeBook) h2{font:normal 2.3em Georgia;margin:.16em 0 0}
body dialog:is(#bagPanel,#runeBook,#escape) p{font:inherit;line-height:1.5;color:var(--muted);margin:.7em 0 1.3em}
body dialog:is(#bagPanel,#runeBook) button{background:#ffffff0d;border-bottom:1px solid #ffffff1f;margin:.22em .12em .22em 0;padding:.7em .8em;text-align:left}
body dialog:is(#bagPanel,#runeBook) button.sel{background:linear-gradient(110deg,#be8e423f,#bd8a3517);box-shadow:inset 3px 0 var(--gold);color:var(--gold)}
.spread{display:grid;grid-template-columns:1.1fr 1fr;gap:2.5em;margin:1.4em 0}
.slots{display:grid;grid-template-columns:repeat(4,1fr);gap:4px;margin:1em 0}
body dialog#bagPanel .slots>*{height:5.65em;position:relative;background:#080d1159;margin:0;color:#fff5;font-size:1em;padding:.5em}
body dialog#bagPanel .slots button{color:var(--paper);flex-direction:column;justify-content:center;gap:.15em;background-color:#ffffff0d}
body dialog#bagPanel .slots button svg{width:2.35em;height:2.35em;margin:0;color:var(--gold)}
.slots b{position:absolute;right:.5em;top:.3em}
.equipment{color:var(--gold);margin:.85em 0;flex-wrap:wrap;gap:.6em}
.equipment span{display:inline-flex;gap:.45em;align-items:center}
body dialog#bagPanel svg{width:1.5em;height:1.5em;margin:0}
body dialog#bagPanel .preview svg{width:4em;height:4em;color:var(--gold)}
.preview{margin:1.1em 0}.preview h3{font:normal 1.6em Georgia;margin:0}
body dialog#runeBook button[data-do^=r]{width:100%;display:flex}
body dialog#runeBook button small{font-size:.9em;color:#ddd}
.schools{gap:.2em}.schools button{flex:1}
body dialog:is(#bagPanel,#runeBook) footer{font-size:.93em;position:sticky;bottom:-1px;background:#13191e;border-top:1px solid #fff3;color:#e9d9bc;margin:0;padding:.8em 0 0}
body dialog output{display:block;color:var(--gold);margin:.5em 0}
#runeBook svg,#gear svg{color:var(--gem,inherit)}
#runeBook [data-do=r0],#runeBook [data-do=s0]{--gem:#ffa35a}
#runeBook [data-do=r1],#runeBook [data-do=s1]{--gem:#8edcff}
#runeBook [data-do=r2],#runeBook [data-do=s2]{--gem:#c497ff}
#runeBook [data-do=r3]{--gem:#ffd48b}
@media(max-height:560px),(max-width:870px){
#onyx,body dialog:is(#bagPanel,#runeBook,#escape){font-size:12px;--edge:15px}
body dialog:is(#bagPanel,#runeBook){padding:1em 1.4em;width:95vw;max-height:95dvh}
.spread{margin:1em 0;gap:1.3em}.top{padding-bottom:.6em}
body dialog#bagPanel .slots>*{height:4.75em}
body dialog:is(#bagPanel,#runeBook) button{padding:.5em}
body dialog#escape{padding:6vh 7vw}#escape h1{font-size:44px}#escape button[data-do=go]{margin-top:.8em!important}
#alert{top:16%}#call{bottom:22%}
}
@media(pointer:coarse){
#touch{display:flex;bottom:5em;right:1em;gap:4px;flex-wrap:wrap-reverse;max-width:195px;justify-content:flex-end}
#touch button,#onyx nav button{background:#1012169f;padding:.9em}
#pad{bottom:12px;left:18px;width:90px;height:90px}#pad i{margin:23px}
#life,#risk{left:120px}
}
@media(max-width:640px){
.spread{display:block}.inspect,.spread>div+div{margin-top:1.4em}
#onyx header span,#onyx header svg{display:none}#onyx header{max-width:44%;font-size:.83em}
#onyx nav button{padding:.5em}#life,#risk{left:14px;bottom:11em}#risk{bottom:17em}
#gear{bottom:1em}#target{top:54%;font-size:11px}#target button{padding:.6em}
#call{bottom:38%;width:92vw}#alert{top:11%}
#touch{bottom:5.1em}
.guide{grid-template-columns:1fr}
}
#enemy{position:absolute;top:31%;left:50%;transform:translateX(-50%);font-size:.86em;text-align:center;min-width:11em}
#enemy .line{height:3px;margin-top:5px}
#life b{white-space:nowrap}
@media(max-width:1000px){#gear button{font-size:.9em;padding:.45em}#gear{gap:3px}}
@media(pointer:coarse){#gear [data-do=Q]{display:none}#gear{font-size:.86em}}
@media(max-width:640px){#gear{font-size:.8em}}
#onyx.staff #gear [data-do=Q],#onyx:not(.staff) #gear [data-do=Y]{box-shadow:inset 0 2px var(--gold)}
#onyx button:focus-visible{outline-offset:-2px}
#onyx.red #alert{background:#631610ef}
#onyx #life .line:nth-child(6):after{left:70%}
@media(pointer:coarse){
#touch [data-do=Staff]{color:#ffd48b}#touch{max-width:212px}
#onyx #risk{bottom:calc(var(--edge) + 6.7em)}
#pad{z-index:5}
}
@media(pointer:coarse) and (max-width:640px){#onyx #risk{bottom:17em}#touch{max-width:214px}}
</style>`);
(function onyx(){
const el=(s,p=document)=>p.querySelector(s),body=document.body
const paths={
hp:'M3 10h6V4h6v6h6v5h-6v6H9v-6H3z',
mana:'M12 2 5 12l7 10 7-10zM12 7v10',
bag:'M5 21V9l3-4h8l3 4v12zM9 5V2h6v3M5 12h14m-9-2v4h4v-4',
board:'M2 15 15 2l4 4L6 19zM9 20 20 9l2 3-10 10zM7 13l5-5',
cloth:'M19 5C17 2 12 5 12 8v9c0 5-9 5-9 1V8l10-5q7-2 8 4v10l-8 4M4 10l8-3M4 17l8-3',
food:'M8 3h8l-2 5c8 7 8 13-2 13S2 15 10 8zM7 8h10M9 15h6m-3-3v6',
wand:'M3 18 15 6l3 3L6 21zM15 6l6-3-3 6M6 15l3 3',
rod:'M4 22 14 10l-2-5 6-3 4 4-3 6-5-2m0-5 4 3 3-4',
fire:'M12 2C13 10 4 9 5 16q1 6 7 6t7-7l-3-6-1 4Q16 6 12 2ZM12 14l-2 5 2 2 2-2z',
ice:'M12 1v22M3 7l18 10M3 17 21 7M9 4l3 3 3-3m-6 16 3-3 3 3M4 11l4-1-1-4m10 12-1-4 4-1M4 13l4 1-1 4M17 6l-1 4 4 1',
bolt:'M15 1 4 14h7l-2 9L20 9h-7z',
sand:'M12 2 3 6q1 12 9 16 8-4 9-16zM7 10h10m-9 4h8m-6 3h4',
gate:'M2 21h20M5 21V10q0-7 7-8 7 1 7 8v11M9 18v-8q3-6 6 0v8',
quake:'M1 13h5l3-8 4 15 3-11 2 4h5',
sound:'M3 10v4m4-8v12M12 3v18m5-13v8m4-6v4',
dash:'M3 5l7 7-7 7m9-14 7 7-7 7',
cross:'M5 5l14 14M5 19 19 5',
pause:'M2 7h20M2 12h15M2 17h20',
tool:'M3 19 14 8l-2-3 3-2 6 6-3 3-2-2L5 21z',
lock:'M5 10h14v11H5zM8 10V7a4 4 0 1 1 8 0v3m-4 4v3',
sigil:'M12 1 22 16H2zM12 23 3 9h18zM12 7v10',
eye:'M1 12Q12-3 23 12 12 27 1 12ZM9 12a3 3 0 1 0 6 0 3 3 0 1 0-6 0',
map:'M2 4l7 2 6-3 7 2v15l-7-2-6 3-7-2zM9 6v15m6-18v15',
up:'M4 12l8-9 8 9m-8-9v18'
}
const marks=['fire','ice','bolt','sand'],items=['board','cloth','food']
function icon(k){return `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[k]}"/></svg>`}
const btn=(a,s,n='')=>`<button type="button" data-do="${a}" ${n?`title="${n}" aria-label="${n}"`:''}>${s}</button>`
const key=s=>mobile?'':`<kbd>${s}</kbd>`
const action=(k,v)=>btn(k,key(k)+v)
function layer(tag,id,html){const d=document.createElement(tag);d.id=id;d.innerHTML=html;body.append(d);return d}
const ui=layer('main','onyx',`<header>${icon('sigil')}<div><strong></strong><span></span></div></header>
<nav>${btn('T',icon('eye'),'Камера · T')}${btn('P',icon('map'),'План · P')}${btn('I',icon('bag')+'<b></b>','Рюкзак · I')}${btn('menu',icon('pause'),'Меню · Esc')}</nav>
<div id="risk">${icon('sound')}<div>ШУМ <b></b><div class="line"></div></div>${icon('quake')}<div>ЧЕРВЬ <b></b><div class="line"></div></div></div>
<section id="life"><div id="draining" style="position:absolute;bottom:0;left:100%;white-space:nowrap;font-size:.82em;color:#ffdc90"></div>${icon('hp')}<div class="line"></div><b></b>${icon('mana')}<div class="line"></div><b></b></section>
<div id="gear">${btn('Z',icon('dash')+'<span></span>','Рывок · Z')}${btn('Q','','Сменить оружие · Q')}${btn('Y','','Руны · Y')}</div>
<div id="enemy" hidden><span></span><div class="line"></div></div><div id="target"></div><div id="call"></div><div id="alert"></div>
<div id="touch">${action('J','Палочка')+action('Staff','Посох')}${action('K','Удар')}${action('Space','Прыжок')}${action('F','Портал')}</div>`)
const menu=layer('dialog','escape','')
let started=false,paused=true,loaded=false,detail=0,cache='',frameReady=false
const put=(node,s)=>{if(node._s!==s){node.innerHTML=s;node._s=s}}
const get=k=>el(`[data-do="${k}"]`,ui)
function run(k){
 if(k==='menu'){pause();return}
 const fn={T:toggleView,P:switchMap,Q:equip,Y:toggleBook,I:toggleBag,Z:dash,E:interact,F:bindOrRest,G:withdraw,C:craft,V:sew,X:dismantle,J:()=>direct(false),Staff:()=>direct(true),K:staffBash,Space:jump,R:reset,B:toggle,M:muteSound,L:reduceLight,H:()=>qualityMode(!fine)}
 fn[k]?.()
}
ui.onclick=e=>{let b=e.target.closest('button');if(b){b.blur();run(b.dataset.do)}}
function free(){keys.clear();release();paper.hidden=true;if(document.pointerLockElement)document.exitPointerLock()}
function pause(){
 if(menu.open||book.open||bagPanel.open)return
 free();paused=true;drawMenu();menu.showModal();el('[data-do="go"]',menu).focus()
}
function drawMenu(help=false){
 menu.innerHTML=`<div class="crest">${icon('sigil')} <span>ХРЕБЕТ　 /　 ${started?'ПАУЗА':'ДОБЫТЧИК'}</span></div><h1>${help?'Управление':'Пустошь'}</h1>
 ${help?`<div class="guide">${['WASD　 Бег','Shift / Z　 Рывок','Пробел　 Прыжок','U　 Спринт','T　 Камера','O　 Осмотреть гнома','ЛКМ　 Палочка','K　 Удар','ПКМ　 Посох','Q　 Сменить оружие','J　 Активное оружие','Y / 1–4　 Руны','E　 Пелена / предметы','X　 Разобрать','F　 Склад / портал снаружи','G　 Забрать','V　 Сшить рюкзак','C　 Гвоздодёр','P　 План','I　 Рюкзак','R　 Перезагрузить','B　 Проверка тревоги','Esc　 Курсор / пауза','N　 Наследие','Shift + N　 Новая игра'].map(s=>`<div>${s}</div>`).join('')}</div>${btn('back','Назад')}`:
 `<p>${home?'Скальный приют':'Вылазка'}　 /　 ${returns} успешных возвращений</p>
 ${btn('go',(started?'Продолжить':home?'Войти в приют':'Вернуться в пески')+'　 →')}
 ${btn('help','Управление')}
 ${action('H','Графика <b>'+(fine?'Ultra':'Лёгкая')+'</b>')}
 ${action('M','Звук <b>'+(muted?'Выкл':'Вкл')+'</b>')}
 ${action('L','Эффекты <b>'+(reduced?'Мягкие':'Полные')+'</b>')}
 ${mobile&&!home?action('B','Проверить тревогу'):''}`}
 `
}
menu.oncancel=e=>{e.preventDefault();if(started)resume()}
function resume(){
 if(!loaded)return
 menu.close();started=true;paused=false;last=performance.now();free();unlock();sync()
}
menu.onclick=e=>{
 const b=e.target.closest('button');if(!b)return
 let k=b.dataset.do;if(k==='go')return resume()
 run(k);drawMenu(k==='help')
 ;(el(`[data-do="${k}"]`,menu)||el('button',menu)).focus()
}
window.onyxKey=e=>{
 if(lodge.open){if(e.code==='KeyN'||e.code==='Escape'){e.preventDefault();lodge.close()}e.stopImmediatePropagation();return}
 if(!paused&&e.code==='KeyN'&&!e.shiftKey&&!e.repeat&&home&&!bagPanel.open&&!book.open){e.stopImmediatePropagation();showLodge();return}
 if(paused){
 if(e.code==='Escape'&&started){e.preventDefault();resume()}
 else if(!e.repeat&&['KeyH','KeyM','KeyL'].includes(e.code))el(`[data-do="${e.code[3]}"]`,menu)?.click()
 e.stopImmediatePropagation();return
 }
 if(e.code==='Escape'&&!book.open&&!bagPanel.open&&paper.hidden&&!document.pointerLockElement){e.preventDefault();e.stopImmediatePropagation();pause()}
 if((book.open||bagPanel.open)&&!e.repeat&&e.code==='KeyQ'){e.stopImmediatePropagation();equip();if(book.open)showBook();else showBag()}
}
const pct=(d,n)=>d.style.setProperty('--p',Math.max(0,Math.min(100,n*100))+'%')
function sync(){
 ui.hidden=paused
 if(paused)return
 ui.classList.toggle('staff',useStaff);ui.classList.toggle('safe',!!home);ui.classList.toggle('red',warned)
 el('header strong',ui).textContent=home?'Скальный приют':inside?where.textContent:'Пустошь'
 el('header span',ui).textContent=home?'Склад слева   /   Верстак справа':enclosed?retreatGuide()+'   /   F снаружи · 700':channel?'Резерв портала 700':(mana>=700?'Портал F · 700':'Мана '+mana+' / 700')
 get('P').hidden=mapToggle.hidden
 el('#life b:last-child',ui).title='Максимум 1000 · портал 700';el('#draining').textContent=flow()>0?'+'+flow()+'/с':flow()<0?'БУРЯ  −'+(-flow())+'/с':'';
 el('nav b',ui).textContent=weight()+'/'+capacity()
 const bars=ui.querySelectorAll('.line'),values=ui.querySelectorAll('#risk b,#life b')
 ;[loud,activity/capacityTime(),hp/100,mana/manaCap].forEach((v,i)=>pct(bars[i],v))
 ;[Math.round(loud*100)+'%',warned?digital(remaining):Math.min(100,Math.floor(activity/capacityTime()*100))+'%',hp,mana].forEach((v,i)=>values[i].textContent=i===3?v+"/1000":v)
 get('Q').hidden=!hasStaff
 put(get('Q'),icon(marks[selectedRune])+'<span>'+incantations[selectedRune]+'<small>ПКМ　'+staffCost[selectedRune]+' м.　'+(staffWait>0?staffWait.toFixed(1)+' с':'')+'</small></span>')
 put(get('Y'),icon(marks[attune])+'<span>'+schools[attune]+'<small>ЛКМ　10 м.</small></span>'+key('Y'))
 get('Q').style.color='#'+pigments[selectedRune].toString(16)
 get('Y').style.color='#'+pigments[attune].toString(16)
 pct(get('Q'),staffWait/recast[selectedRune]);pct(get('Y'),attackCD/.21)
 pct(get('Z'),dashCD/1.24)
 el('span',get('Z')).textContent=dashCD>0?dashCD.toFixed(1):mobile?'Рывок':'Shift'
 if(mobile)get('Staff').textContent=incantations[selectedRune]+(staffWait>0?' '+staffWait.toFixed(1):'');get('Staff').hidden=!!home||!hasStaff;get('F').hidden=enclosed||!!home||!hp;get('K').hidden=get('J').hidden=!!home
 let txt=''
 if(!hp)txt=btn('R','Возродиться　'+key('R'))
 else if(picking||channel){
 const f=channel?channel.time/2.4:picking.elapsed/3
 txt=`<div>${channel?'Переход':'Вскрытие'}　${((1-f)*(channel?2.4:3)).toFixed(1)} с<div class="line" style="--p:${f*100}%"></div></div>`
 }else if(gateIndex()>=0)txt=action('E',enclosed?'Выйти в бурю · бесплатно':'Войти в разлом · бесплатно')
 else if(vaultRange())txt=action('I','Склад')+action('F','Сдать и отдохнуть')
 else if(nearBench())txt=action('Y','Верстак')
 else if(!home){
 const d=nearDrop()
 if(d||nearest?.visible)txt=action('E',d?itemNames[d.type]+' × '+d.n+(d.type<3&&!fits([boards,cloth,loot][d.type])?' · нет места':''):'Вскрыть　3 с')
 else if(nearWood)txt=action('X',goodsText(nearWood.userData.goods||0))
 }
 put(el('#target'),txt)
 el('#call').textContent=!hp?'Добыча потеряна':!warning.hidden?warning.textContent:noticeTime>0&&(!warned||!note.includes('Червь близко'))?note:wardHP?'Щит　'+wardHP:''
 let foe=!home&&inside&&hp?spellTarget(...local(x,z)):null
 el('#enemy').hidden=!foe
 if(foe){el('#enemy span').textContent=foe.title+'　'+foe.hp+'/'+foe.maxLife;pct(el('#enemy .line'),foe.hp/foe.maxLife);el('#enemy').style.color=t-foe.lastHit<.18?'white':'#ff9d78'}
 el('#alert').textContent=warned?'ЧЕРВЬ　'+digital(remaining)+'　 /　 ШУМ −'+spent.toFixed(1)+' с':state==='feed'?'ПОГЛОЩЕНИЕ':''
 for(let panel of [book,bagPanel])if(panel.open){
 const footnote=el('footer',panel)
 if(footnote)footnote.textContent='Здоровье '+hp+'　 /　 Мана '+mana+(home?'　 /　 Приют':warned?'　 /　 ЧЕРВЬ '+digital(remaining):'　 /　 Время идёт　 •　 '+alarm.textContent)
 panel.classList.toggle('red',warned)
 }
}
window.obsidian={start(){loaded=true;update(0);renderer.render(scene,camera);pause()},sync,get paused(){return paused}}

const head=(title,sub)=>`<div class="top"><div><label>${sub}</label><h2>${title}</h2></div>${btn('close',icon('cross'),'Закрыть · Esc')}</div>`
const totals=()=>items.map((k,i)=>`<span>${icon(k)}${[planksHeld,fabricHeld,stock][i]}</span>`).join('')
const active=(k,label,on=true,off=false)=>`<button data-do="${k}" ${off?'disabled':''} class="${on?'sel':''}">${label}</button>`
function slotView(){
 const cells=[]
 ;[boards,cloth,loot].forEach((n,i)=>{for(;n>0;n-=5)cells.push([i,Math.min(5,n)])})
 if(detail>=cells.length)detail=0
 let [i,n]=cells[detail]||[]
 return `<div class="spread"><div><label>РЕСУРСЫ　 /　 ДО 5 В ЯЧЕЙКЕ</label><div class="slots">${Array.from({length:capacity()},(_,j)=>cells[j]?active('cell'+j,icon(items[cells[j][0]])+`<b>${cells[j][1]}</b><small>${itemNames[cells[j][0]]}</small>`,j===detail):`<div>${String(j+1).padStart(2,'0')}</div>`).join('')}</div>
 <div class="equipment">${icon('wand')} ${schools[attune]} ${hasStaff?icon('rod')+incantations[selectedRune]:''} ${tool?icon('tool')+' Гвоздодёр':''}</div>
 ${action('Y','Книга рун')} ${hasStaff?action('Q',useStaff?'Взять палочку':'Взять посох'):''}</div>
 <div class="inspect"><label>${n?'ЯЧЕЙКА　 /　 '+(detail+1):'ДОБЫЧА'}</label>
 <div class="preview">${icon(n?items[i]:'bag')}<h3>${n?itemNames[i]+' × '+n:'Рюкзак пуст'}</h3></div><p>${n?['Из разобранной мебели. Нужны для инструмента и усиления палочки.','Две единицы ткани нужны для пошива большого рюкзака у склада.','Запасы для города. Вернись через портал и оставь их на складе.'][i]:'Подбирай предметы клавишей E. Мана попадает прямо на шкалу.'}</p>
 ${home?`<label>СКЛАД В СКАЛЕ</label><div class="equipment">${totals()}</div>${vaultRange()?action('F','Сдать всё')+action('G','Забрать')+(!large?action('V','Сшить рюкзак · 2 ткани'):''):'Подойди к складу слева.'}`:'При гибели добыча пропадёт.'}</div></div>`
}
showBag=function(){
 const id=[boards,cloth,loot,large,hasStaff,useStaff,tool,selectedRune,attune,planksHeld,fabricHeld,stock,detail,!!home,vaultRange()].join()
 if(cache===id&&bagPanel.open)return
 cache=id
 bagPanel.innerHTML=head('Рюкзак　'+weight()+' / '+capacity(),vaultRange()?'СКЛАД　 /　 ПРИЮТ':'СНАРЯЖЕНИЕ')+slotView()+'<output></output><footer></footer>'
 el('footer',bagPanel).textContent=home?'Скальный приют':'Время идёт'
}
bagPanel.onclick=e=>{
 const k=e.target.closest('button')?.dataset.do;if(!k)return
 if(k==='close'||k==='Y'){bagPanel.close();if(k==='Y')toggleBook();return}
 if(k.startsWith('cell'))detail=+k.slice(4)
 else run(k)
 cache='';showBag()
 if(!k.startsWith('cell'))el('output',bagPanel).textContent=note
 el(`[data-do="${k}"]`,bagPanel)?.focus()
}
showBook=function(message=''){
 const at=nearBench(),pos=book.scrollTop
 const row=(k,title,info,mark,sel=false,off=false)=>active(k,icon(mark)+`<span>${title}<small>${info}</small></span>`,sel,off)
 book.innerHTML=head(at?'Верстак':'Книга рун',at?'ПРИЮТ　 /　 РЕМЕСЛО':'СНАРЯЖЕНИЕ　 /　 МАГИЯ')+`<div class="spread"><div><label>ПАЛОЧКА　 /　 ${schools[attune]}</label><p>${wandRules[attune]}</p>
 ${at?`<div class="schools">${schools.slice(0,3).map((s,i)=>active('s'+i,icon(marks[i])+s,attune===i)).join('')}</div>
 <div class="equipment">${icon('board')}${boards+planksHeld} ${icon('cloth')}${cloth+fabricHeld}　доступно</div>
 ${tiers.map((v,i)=>{let [a,b]=upgradeCost(i),max=i?2:1;return active('u'+i,['Сила','Темп','Дальность'][i]+'　'+v+'/'+max+'　'+(v===max?'Предел':a+' дос. '+(b?'+ 1 ткань':'')),false,v===max)}).join(' ')}
 ${!tool?action('C','Гвоздодёр　1 доска'):''}`:'<p>Стихия и улучшения доступны у верстака в приюте.</p>'}
 ${hasStaff?action('Q',useStaff?'Взять палочку':'Взять посох'):''}</div>
 <div><label>ПОСОХ　 /　 ${hasStaff?'ОДНА РУНА':'НЕ НАЙДЕН'}</label>
 ${incantations.map((s,i)=>{let known=knownRunes>>i&1;return row('r'+i,(i+1)+'　'+s+'　'+staffCost[i]+' м.',known?spellRules[i]+' · '+recast[i]+' с':'Ищи в сундуках',known?marks[i]:'lock',hasStaff&&i===selectedRune,!known||!hasStaff)}).join('')}
 ${at?active('save','Записать найденные руны',false,libraryRunes===knownRunes):''}</div></div><output></output><footer></footer>`
 el('output',book).textContent=message;el('footer',book).textContent=at?'Записанные руны остаются в приюте':'Время идёт'
 book.scrollTop=pos
}
book.onclick=e=>{
 let k=e.target.closest('button')?.dataset.do;if(!k)return
 if(k==='close')return book.close()
 const n=Number(k[1])
 showBook(k==='save'?workRune('inscribe'):k[0]==='s'?workRune('school',n):k[0]==='u'?workRune('level',n):k[0]==='r'?chooseRune(n):(run(k),note))
 el(`[data-do="${k}"]`,book)?.focus()
}
})();
