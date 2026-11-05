// 网页端：复用 H5 逻辑，仅渠道B(S2.0) 失败、渠道B(S2.5) 成功后无按键
const VENDORS = [
  { id:'chA',   name:'渠道A（S2.0 & S2.5）', color:'#2d6cff', letter:'渠道A', desc:'S2.0 和 S2.5 一次认证即可' },
  { id:'chB20', name:'渠道B（S2.0）',        color:'#ff6b35', letter:'渠道B', desc:'本认证仅对渠道B的 S2.0 生效' },
  { id:'chB25', name:'渠道B（S2.5）',        color:'#ff6b35', letter:'渠道B', desc:'本认证仅对渠道B的 S2.5 生效' },
];

const state = {};
VENDORS.forEach(v=>state[v.id]='pending');
let current = null;

const $ = s=>document.querySelector(s);
const $$ = s=>document.querySelectorAll(s);

function renderGrid(){
  const grid = $('#vendorGrid'); grid.innerHTML='';
  let done=0;
  VENDORS.forEach(v=>{
    const st = state[v.id];
    if(st==='done') done++;
    const card = document.createElement('div');
    card.className='card'+(st==='done'?' done':'');
    const foot = st==='done'
      ? `<div class="card-done">✅ 已认证</div>`
      : `<button class="card-btn">立即认证</button>`;
    card.innerHTML = `
      <div class="card-logo" style="background:${v.color}">${v.letter}</div>
      <h3>${v.name}</h3>
      <div class="card-desc">${v.desc}</div>
      <div class="card-foot">${foot}</div>`;
    if(st!=='done') card.querySelector('.card-btn').onclick=()=>openVendor(v);
    grid.appendChild(card);
  });
  $('#doneCount').textContent = done;
  $('#totalCount').textContent = VENDORS.length;
  $('#ovBar').style.width = (done/VENDORS.length*100)+'%';
}

function mShow(id){
  $$('.m-screen').forEach(s=>s.classList.remove('active'));
  $('#'+id).classList.add('active');
}
function openModal(){ $('#modalMask').classList.add('open'); }
function closeModal(){ $('#modalMask').classList.remove('open'); }

function openVendor(v){
  current = v;
  $('#mVendor').textContent = v.name+' 人脸活体检测';
  $('#mAgree').checked=false;
  $('#mStart').disabled=true;
  mShow('m-intro');
  openModal();
}

$('#mAgree').onchange = e=>{ $('#mStart').disabled = !e.target.checked; };
$('#mStart').onclick = ()=>startLive();
$('#modalClose').onclick = ()=>closeModal();
$('#modalMask').onclick = e=>{ if(e.target===$('#modalMask')) closeModal(); };

function startLive(){
  mShow('m-live');
  $('#mLiveBar').style.width='0%';
  const prompt=$('#mPrompt');
  const ring=$('#camRing');
  const face=document.querySelector('.cam-face');
  prompt.textContent='请点点头';
  ring.className='cam-ring active';
  let y=0,dir=1; const t=setInterval(()=>{
    y+=dir*4; if(y>=14)dir=-1; if(y<=0&&dir===-1)dir=1;
    face.style.transform=`translateY(${y}px) rotateX(${y}deg)`;
  },40);
  $('#mLiveBar').style.width='60%';
  setTimeout(()=>{
    clearInterval(t); face.style.transform='';
    const ok = current.id!=='chB20';
    prompt.textContent = ok?'检测完成':'检测失败';
    ring.className = ok?'cam-ring ok':'cam-ring fail';
    $('#mLiveBar').style.width='100%';
    setTimeout(()=>finishLive(ok), 300);
  },1000);
}

function finishLive(ok){
  if(ok) state[current.id]='done';
  renderGrid();
  const btn = ok
    ? `<button class="r-done" id="rBtn">完成</button>`
    : `<button class="r-exit" id="rBtn">退出</button>`;
  $('#m-result').innerHTML = `
    <div class="r-icon ${ok?'ok':'fail'}">${ok?'✓':'✕'}</div>
    <h2>${ok?'认证成功':'认证失败'}</h2>
    <p>${ok?'人脸活体认证已通过':'未能完成活体检测，请重试'}</p>
    <div class="r-actions">${btn}</div>`;
  mShow('m-result');
  $('#rBtn').onclick = ()=>closeModal();
}

renderGrid();
